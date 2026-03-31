import json
import uuid
from flask import request, jsonify, current_app
from . import bp
from ...extensions import db
from ...models.registration import Registration
from ...utils import cashfree


def _generate_order_id(event_id: str) -> str:
    prefix = event_id[:6].upper().replace('-', '')
    suffix = uuid.uuid4().hex[:8].upper()
    return f'ANVESHAN-{prefix}-{suffix}'


@bp.route('/create-order', methods=['POST'])
def create_order():
    data = request.get_json(force=True)

    required = ['event_id', 'event_name', 'participant_name', 'email', 'phone', 'amount']
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({'error': f'Missing fields: {", ".join(missing)}'}), 400

    amount = float(data['amount'])
    order_id = _generate_order_id(data['event_id'])

    # Persist registration first (PENDING)
    reg = Registration(
        event_id=data['event_id'],
        event_name=data['event_name'],
        team_name=data.get('team_name'),
        participant_name=data['participant_name'],
        email=data['email'],
        phone=data['phone'],
        college=data.get('college', ''),
        num_members=int(data.get('num_members', 1)),
        member_names=json.dumps(data.get('member_names', [])),
        amount=amount,
        payment_status='FREE' if amount == 0 else 'PENDING',
    )

    # For free events, skip Cashfree entirely
    if amount == 0:
        db.session.add(reg)
        db.session.commit()
        return jsonify({
            'payment_session_id': None,
            'order_id': order_id,
            'cf_order_id': None,
            'amount': 0,
            'free': True,
        })

    try:
        frontend_url = current_app.config['FRONTEND_URL']
        notify_url = request.host_url.rstrip('/') + '/api/webhooks/cashfree'

        cf_response = cashfree.create_order(
            order_id=order_id,
            amount=amount,
            customer_id=data['email'],
            customer_phone=data['phone'],
            customer_name=data['participant_name'],
            customer_email=data['email'],
            return_url=f"{frontend_url}/payment/return?order_id={order_id}",
            notify_url=notify_url,
        )
    except Exception as exc:
        current_app.logger.error('Cashfree create_order failed: %s', exc)
        return jsonify({'error': 'Payment gateway error. Please try again.'}), 502

    reg.cashfree_order_id = cf_response.get('cf_order_id') or order_id
    db.session.add(reg)
    db.session.commit()

    return jsonify({
        'payment_session_id': cf_response['payment_session_id'],
        'order_id': order_id,
        'cf_order_id': cf_response.get('cf_order_id'),
        'amount': amount,
    })


@bp.route('/payment-status/<order_id>', methods=['GET'])
def payment_status(order_id: str):
    reg = Registration.query.filter(
        (Registration.cashfree_order_id == order_id)
    ).first()

    if not reg:
        return jsonify({'error': 'Order not found'}), 404

    return jsonify({
        'status': reg.payment_status,
        'event_name': reg.event_name,
        'participant_name': reg.participant_name,
        'order_type': 'registration',
    })
