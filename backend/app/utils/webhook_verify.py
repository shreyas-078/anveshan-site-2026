import base64
import hashlib
import hmac


def verify_cashfree_webhook(
    raw_body: bytes,
    timestamp: str,
    signature: str,
    secret: str,
) -> bool:
    """
    Verify a Cashfree webhook signature.

    Cashfree computes: base64( HMAC-SHA256( timestamp_string + raw_body_string, secret ) )
    The timestamp comes from the 'x-webhook-timestamp' header.
    The signature comes from the 'x-webhook-signature' header.

    IMPORTANT: raw_body must be the exact bytes from request.get_data() — before
    any JSON parsing — to preserve decimal precision and field order.
    """
    if not secret or not timestamp or not signature:
        return False

    message = (timestamp + raw_body.decode('utf-8')).encode('utf-8')
    expected = base64.b64encode(
        hmac.new(secret.encode('utf-8'), message, hashlib.sha256).digest()
    ).decode('utf-8')

    return hmac.compare_digest(expected, signature)
