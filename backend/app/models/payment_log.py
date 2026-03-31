from datetime import datetime, timezone
from ..extensions import db


class PaymentLog(db.Model):
    __tablename__ = 'payment_log'

    id = db.Column(db.Integer, primary_key=True)
    cashfree_order_id = db.Column(db.String(100), nullable=True)
    event_type = db.Column(db.String(50), nullable=True)
    raw_payload = db.Column(db.Text, nullable=False)
    signature_valid = db.Column(db.Boolean, default=False)
    processed = db.Column(db.Boolean, default=False)
    received_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
