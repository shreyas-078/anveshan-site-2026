from datetime import datetime, timezone
from ..extensions import db


class Registration(db.Model):
    __tablename__ = 'registration'

    id = db.Column(db.Integer, primary_key=True)
    event_id = db.Column(db.String(50), nullable=False)
    event_name = db.Column(db.String(100), nullable=False)
    team_name = db.Column(db.String(100), nullable=True)
    participant_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    phone = db.Column(db.String(15), nullable=False)
    college = db.Column(db.String(200), nullable=True)
    num_members = db.Column(db.Integer, default=1)
    member_names = db.Column(db.Text, nullable=True)  # JSON string
    amount = db.Column(db.Numeric(10, 2), nullable=False)
    payment_status = db.Column(db.String(20), default='PENDING')  # PENDING | PAID | FAILED | FREE
    cashfree_order_id = db.Column(db.String(100), unique=True, nullable=True)
    cf_payment_id = db.Column(db.String(100), nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    def to_dict(self):
        return {
            'id': self.id,
            'event_id': self.event_id,
            'event_name': self.event_name,
            'team_name': self.team_name,
            'participant_name': self.participant_name,
            'email': self.email,
            'phone': self.phone,
            'college': self.college,
            'num_members': self.num_members,
            'amount': float(self.amount),
            'payment_status': self.payment_status,
            'cashfree_order_id': self.cashfree_order_id,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }
