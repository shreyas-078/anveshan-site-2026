import requests
from flask import current_app


def _get_headers():
    return {
        'x-client-id': current_app.config['CASHFREE_APP_ID'],
        'x-client-secret': current_app.config['CASHFREE_SECRET_KEY'],
        'x-api-version': current_app.config['CASHFREE_API_VERSION'],
        'Content-Type': 'application/json',
    }


def create_order(
    order_id: str,
    amount: float,
    customer_id: str,
    customer_phone: str,
    customer_name: str,
    customer_email: str,
    return_url: str,
    notify_url: str,
    currency: str = 'INR',
) -> dict:
    """Create a Cashfree payment order and return the full API response."""
    payload = {
        'order_id': order_id,
        'order_amount': round(float(amount), 2),
        'order_currency': currency,
        'customer_details': {
            'customer_id': customer_id,
            'customer_phone': customer_phone,
            'customer_name': customer_name,
            'customer_email': customer_email,
        },
        'order_meta': {
            'return_url': return_url,
            'notify_url': notify_url,
        },
    }
    base_url = current_app.config['CASHFREE_BASE_URL']
    response = requests.post(
        f'{base_url}/orders',
        json=payload,
        headers=_get_headers(),
        timeout=15,
    )
    response.raise_for_status()
    return response.json()


def get_order(order_id: str) -> dict:
    """Fetch order details from Cashfree."""
    base_url = current_app.config['CASHFREE_BASE_URL']
    response = requests.get(
        f'{base_url}/orders/{order_id}',
        headers=_get_headers(),
        timeout=15,
    )
    response.raise_for_status()
    return response.json()
