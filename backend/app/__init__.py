import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

from .extensions import db, migrate
from .config import config

load_dotenv()


def create_app(config_name: str | None = None) -> Flask:
    if config_name is None:
        config_name = os.environ.get('FLASK_ENV', 'default')

    app = Flask(__name__)
    app.config.from_object(config[config_name])

    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)

    CORS(
        app,
        origins=[
            'http://localhost:5173',
            'http://127.0.0.1:5173',
            os.environ.get('FRONTEND_URL', 'http://localhost:5173'),
        ],
    )

    # Register blueprints
    from .blueprints.registrations import bp as reg_bp
    from .blueprints.merch import bp as merch_bp
    from .blueprints.webhooks import bp as webhook_bp

    app.register_blueprint(reg_bp, url_prefix='/api/registrations')
    app.register_blueprint(merch_bp, url_prefix='/api/merch')
    app.register_blueprint(webhook_bp, url_prefix='/api/webhooks')

    # Import models so Flask-Migrate can detect them
    from .models import Registration, MerchOrder, PaymentLog  # noqa: F401

    return app
