package com.maiecouture.store.notification;

import com.maiecouture.store.config.NotificationsProperties;
import java.time.Duration;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestClient;

@Component
class OrderEmailDelivery {

    private static final Logger log = LoggerFactory.getLogger(OrderEmailDelivery.class);

    private final NotificationsProperties settings;
    private final JdbcTemplate database;
    private final TransactionTemplate transaction;
    private final Optional<JavaMailSender> mailSender;
    private final RestClient resend;

    OrderEmailDelivery(NotificationsProperties settings, JdbcTemplate database,
                       TransactionTemplate transaction, Optional<JavaMailSender> mailSender) {
        this.settings = settings;
        this.database = database;
        this.transaction = transaction;
        this.mailSender = mailSender;
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofSeconds(5));
        factory.setReadTimeout(Duration.ofSeconds(5));
        this.resend = RestClient.builder().baseUrl("https://api.resend.com").requestFactory(factory).build();
    }

    @Scheduled(fixedDelay = 15_000)
    void deliverPending() {
        if (!settings.enabled() || !StringUtils.hasText(settings.resendApiKey()) && mailSender.isEmpty()) return;

        // Bound each pass and release the row lock after each delivery.
        for (int index = 0; index < 20; index++) {
            if (!Boolean.TRUE.equals(transaction.execute(status -> deliverNext()))) return;
        }
    }

    private boolean deliverNext() {
        var emails = database.query("""
                SELECT order_id, event, recipient, subject, body, attempts
                FROM order_email_outbox
                WHERE sent_at IS NULL AND attempts < 8 AND next_attempt_at <= now()
                ORDER BY next_attempt_at, order_id, event
                LIMIT 1 FOR UPDATE SKIP LOCKED
                """, (row, index) -> new PendingEmail(row.getLong("order_id"), row.getString("event"),
                row.getString("recipient"), row.getString("subject"), row.getString("body"), row.getInt("attempts")));
        if (emails.isEmpty()) return false;
        PendingEmail email = emails.getFirst();

        try {
            send(email);
        } catch (RuntimeException ex) {
            int attempt = email.attempts() + 1;
            log.warn("Order email delivery failed for order {} and event {} (attempt {}): {}",
                    email.orderId(), email.event(), attempt,
                    ex instanceof org.springframework.web.client.RestClientResponseException response
                            ? response.getStatusCode() : ex.getClass().getSimpleName());
            database.update("""
                    UPDATE order_email_outbox
                    SET attempts = ?, next_attempt_at = now() + (? * interval '1 minute')
                    WHERE order_id = ? AND event = ?
                    """, attempt, 1 << (attempt - 1), email.orderId(), email.event());
            return true;
        }

        database.update("""
                UPDATE order_email_outbox SET sent_at = now(), recipient = '', body = ''
                WHERE order_id = ? AND event = ?
                """, email.orderId(), email.event());
        return true;
    }

    private void send(PendingEmail email) {
        String from = StringUtils.hasText(settings.fromName())
                ? settings.fromName() + " <" + settings.fromEmail() + ">" : settings.fromEmail();
        if (StringUtils.hasText(settings.resendApiKey())) {
            Map<String, String> payload = new HashMap<>(Map.of(
                    "from", from, "to", email.recipient(), "subject", email.subject(), "text", email.body()));
            if (StringUtils.hasText(settings.replyTo())) payload.put("reply_to", settings.replyTo());
            resend.post().uri("/emails")
                    .headers(headers -> headers.setBearerAuth(settings.resendApiKey()))
                    .header("Idempotency-Key", "maie-order-" + email.orderId() + "-" + email.event())
                    .body(payload)
                    .retrieve().toBodilessEntity();
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email.recipient());
        message.setFrom(from);
        message.setSubject(email.subject());
        message.setText(email.body());
        if (StringUtils.hasText(settings.replyTo())) message.setReplyTo(settings.replyTo());
        mailSender.orElseThrow().send(message);
    }

    private record PendingEmail(long orderId, String event, String recipient, String subject,
                                String body, int attempts) {}
}
