from datetime import datetime, timezone
from ..extensions import db


class MerchOrder(db.Model):
    __tablename__ = 'merch_order'

    id = db.Column(db.Integer, primary_key=True)
    buyer_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    phone = db.Column(db.String(15), nullable=False)
    shipping_address = db.Column(db.Text, nullable=False)
    items = db.Column(db.Text, nullable=False)  # JSON string
    subtotal = db.Column(db.Numeric(10, 2), nullable=False)
    shipping_fee = db.Column(db.Numeric(10, 2), default=99)
    total_amount = db.Column(db.Numeric(10, 2), nullable=False)
    payment_status = db.Column(db.String(20), default='PENDING')  # PENDING | PAID | FAILED
    cashfree_order_id = db.Column(db.String(100), unique=True, nullable=True)
    cf_payment_id = db.Column(db.String(100), nullable=True)
    fulfillment_status = db.Column(db.String(20), default='UNFULFILLED')
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    def to_dict(self):
        return {
            'id': self.id,
            'buyer_name': self.buyer_name,
            'email': self.email,
            'shipping_address': self.shipping_address,
            'total_amount': float(self.total_amount),
            'payment_status': self.payment_status,
            'fulfillment_status': self.fulfillment_status,
            'cashfree_order_id': self.cashfree_order_id,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }
