package com.maiecouture.store.notification;

import com.maiecouture.store.config.NotificationsProperties;
import com.maiecouture.store.order.Order;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class OrderNotificationService {

    private final NotificationsProperties settings;
    private final JdbcTemplate database;

    public OrderNotificationService(NotificationsProperties settings, JdbcTemplate database) {
        this.settings = settings;
        this.database = database;
    }

    public void sendOrderReceived(Order order) {
        enqueue(order, "received", order.getEmail(),
                "Maie Couture order received • " + order.getOrderNumber(),
                """
                        Thank you for your order with Maie Couture.

                        Order number: %s
                        Payment status: %s
                        Order status: %s
                        Subtotal: %s %s
                        Shipping: %s %s
                        Total: %s %s

                        We’ll email you when your payment is confirmed.
                        """.formatted(
                        order.getOrderNumber(),
                        order.getPaymentStatus(),
                        order.getOrderStatus(),
                        order.getSubtotalAmount(), order.getCurrency(),
                        order.getShippingFee(), order.getCurrency(),
                        order.getTotalAmount(), order.getCurrency()
                )
        );
        notifyTeam(order, "team-received", "New order received", "Payment is pending.");
    }

    public void sendPaymentConfirmed(Order order) {
        enqueue(order, "paid", order.getEmail(),
                "Payment confirmed • " + order.getOrderNumber(),
                """
                        Your payment has been confirmed.

                        Order number: %s
                        Payment reference: %s
                        Total paid: %s %s

                        We are now preparing your pieces.
                        """.formatted(
                        order.getOrderNumber(),
                        order.getPaymentReference(),
                        order.getTotalAmount(),
                        order.getCurrency()
                )
        );
        notifyTeam(order, "team-paid", "Payment confirmed", "This order is ready for fulfillment.");
    }

    public void sendShipped(Order order) {
        enqueue(order, "shipped", order.getEmail(),
                "Your order is on the way • " + order.getOrderNumber(),
                """
                        Your Maie Couture order has been shipped.

                        Order number: %s
                        Shipping destination: %s

                        Thank you for shopping with us.
                        """.formatted(
                        order.getOrderNumber(),
                        order.getShippingAddress()
                )
        );
    }

    private void notifyTeam(Order order, String event, String subject, String detail) {
        enqueue(order, event, settings.teamEmail(), subject + " • " + order.getOrderNumber(),
                """
                        %s

                        Order number: %s
                        Total: %s %s

                        Open the orders dashboard: %s
                        """.formatted(detail, order.getOrderNumber(), order.getTotalAmount(),
                        order.getCurrency(), settings.dashboardUrl()));
    }

    private void enqueue(Order order, String event, String to, String subject, String body) {
        if (!settings.enabled() || !StringUtils.hasText(to)) return;

        database.update("""
                INSERT INTO order_email_outbox (order_id, event, recipient, subject, body)
                VALUES (?, ?, ?, ?, ?)
                ON CONFLICT (order_id, event) DO NOTHING
                """, order.getId(), event, to, subject, body);
    }
}
