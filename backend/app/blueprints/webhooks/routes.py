import json
from flask import request, jsonify, current_app
from . import bp
from ...extensions import db
from ...models.registration import Registration
from ...models.merch_order import MerchOrder
from ...models.payment_log import PaymentLog
from ...utils.webhook_verify import verify_cashfree_webhook


@bp.route('/cashfree', methods=['POST'])
def cashfree_webhook():
    # 1. Capture raw body BEFORE any parsing
    raw_body = request.get_data()

    # 2. Extract signature headers
    timestamp = request.headers.get('x-webhook-timestamp', '')
    signature = request.headers.get('x-webhook-signature', '')
    secret = current_app.config['CASHFREE_WEBHOOK_SECRET']

    # 3. Verify HMAC signature
    sig_valid = verify_cashfree_webhook(raw_body, timestamp, signature, secret)

    # 4. Parse payload
    try:
        payload = json.loads(raw_body)
    except json.JSONDecodeError:
        return jsonify({'error': 'Invalid JSON'}), 400

    event_type = payload.get('type', '')
    cf_order_id = (
        payload.get('data', {}).get('order', {}).get('cf_order_id')
        or payload.get('data', {}).get('order', {}).get('order_id')
    )

    # 5. Always log raw payload
    log = PaymentLog(
        cashfree_order_id=cf_order_id,
        event_type=event_type,
        raw_payload=raw_body.decode('utf-8'),
        signature_valid=sig_valid,
        processed=False,
    )
    db.session.add(log)
    db.session.flush()

    if not sig_valid:
        current_app.logger.warning(
            'Invalid Cashfree webhook signature for order %s', cf_order_id
        )
        db.session.commit()
        return jsonify({'status': 'signature_invalid'}), 400

    if not cf_order_id:
        db.session.commit()
        return jsonify({'status': 'no_order_id'}), 200

    # 6. Map event_type to payment_status
    if event_type in ('PAYMENT_SUCCESS',):
        new_status = 'PAID'
        cf_payment_id = (
            payload.get('data', {}).get('payment', {}).get('cf_payment_id', '')
        )
    elif event_type in ('PAYMENT_FAILED', 'PAYMENT_USER_DROPPED'):
        new_status = 'FAILED'
        cf_payment_id = None
    else:
        # Unknown event — log but don't change status
        db.session.commit()
        return jsonify({'status': 'unhandled_event'}), 200

    # 7. Update Registration if found
    updated = False
    reg = Registration.query.filter(
        Registration.cashfree_order_id == cf_order_id,
        Registration.payment_status == 'PENDING',
    ).first()
    if reg:
        reg.payment_status = new_status
        if cf_payment_id:
            reg.cf_payment_id = str(cf_payment_id)
        updated = True

    # 8. Otherwise try MerchOrder
    if not updated:
        order = MerchOrder.query.filter(
            MerchOrder.cashfree_order_id == cf_order_id,
            MerchOrder.payment_status == 'PENDING',
        ).first()
        if order:
            order.payment_status = new_status
            if cf_payment_id:
                order.cf_payment_id = str(cf_payment_id)
            updated = True

    log.processed = updated
    db.session.commit()

    # Always return 200 so Cashfree doesn't retry
    return jsonify({'status': 'ok'}), 200
