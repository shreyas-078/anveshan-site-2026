import json
import uuid
from flask import request, jsonify, current_app
from . import bp
from ...extensions import db
from ...models.merch_order import MerchOrder
from ...utils import cashfree


def _generate_merch_order_id() -> str:
    suffix = uuid.uuid4().hex[:8].upper()
    return f'ANVESHAN-MERCH-{suffix}'


@bp.route('/create-order', methods=['POST'])
def create_order():
    data = request.get_json(force=True)

    required = ['buyer_name', 'email', 'phone', 'shipping_address', 'items', 'total_amount']
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({'error': f'Missing fields: {", ".join(missing)}'}), 400

    total_amount = float(data['total_amount'])
    order_id = _generate_merch_order_id()

    order = MerchOrder(
        buyer_name=data['buyer_name'],
        email=data['email'],
        phone=data['phone'],
        shipping_address=data['shipping_address'],
        items=json.dumps(data['items']),
        subtotal=float(data.get('subtotal', total_amount)),
        shipping_fee=float(data.get('shipping_fee', 99)),
        total_amount=total_amount,
        payment_status='PENDING',
    )

    try:
        frontend_url = current_app.config['FRONTEND_URL']
        notify_url = request.host_url.rstrip('/') + '/api/webhooks/cashfree'

        cf_response = cashfree.create_order(
            order_id=order_id,
            amount=total_amount,
            customer_id=data['email'],
            customer_phone=data['phone'],
            customer_name=data['buyer_name'],
            customer_email=data['email'],
            return_url=f"{frontend_url}/payment/return?order_id={order_id}",
            notify_url=notify_url,
        )
    except Exception as exc:
        current_app.logger.error('Cashfree merch create_order failed: %s', exc)
        return jsonify({'error': 'Payment gateway error. Please try again.'}), 502

    order.cashfree_order_id = cf_response.get('cf_order_id') or order_id
    db.session.add(order)
    db.session.commit()

    return jsonify({
        'payment_session_id': cf_response['payment_session_id'],
        'order_id': order_id,
        'cf_order_id': cf_response.get('cf_order_id'),
        'amount': total_amount,
    })


@bp.route('/payment-status/<order_id>', methods=['GET'])
def payment_status(order_id: str):
    order = MerchOrder.query.filter(
        MerchOrder.cashfree_order_id == order_id
    ).first()

    if not order:
        return jsonify({'error': 'Order not found'}), 404

    return jsonify({
        'status': order.payment_status,
        'buyer_name': order.buyer_name,
        'order_type': 'merch',
    })
