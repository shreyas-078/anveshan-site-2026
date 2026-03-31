import os


class Config:
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = os.environ.get('SECRET_KEY', 'change-me-in-production')
    CASHFREE_APP_ID = os.environ.get('CASHFREE_APP_ID', '')
    CASHFREE_SECRET_KEY = os.environ.get('CASHFREE_SECRET_KEY', '')
    CASHFREE_ENV = os.environ.get('CASHFREE_ENV', 'sandbox')
    CASHFREE_API_VERSION = '2025-01-01'
    CASHFREE_WEBHOOK_SECRET = os.environ.get('CASHFREE_WEBHOOK_SECRET', '')
    FRONTEND_URL = os.environ.get('FRONTEND_URL', 'http://localhost:5173')

    @property
    def CASHFREE_BASE_URL(self):
        if self.CASHFREE_ENV == 'production':
            return 'https://api.cashfree.com/pg'
        return 'https://sandbox.cashfree.com/pg'


class DevelopmentConfig(Config):
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        'DATABASE_URL', 'sqlite:///anveshan_dev.db'
    )


class ProductionConfig(Config):
    DEBUG = False
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL', 'sqlite:///anveshan_prod.db')


config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig,
}
