CREATE TABLE order_email_outbox (
    order_id bigint NOT NULL,
    event varchar(30) NOT NULL,
    recipient text NOT NULL,
    subject text NOT NULL,
    body text NOT NULL,
    attempts integer NOT NULL DEFAULT 0,
    next_attempt_at timestamptz NOT NULL DEFAULT now(),
    sent_at timestamptz,
    PRIMARY KEY (order_id, event)
);

CREATE INDEX order_email_outbox_pending_idx ON order_email_outbox (next_attempt_at)
    WHERE sent_at IS NULL AND attempts < 8;
