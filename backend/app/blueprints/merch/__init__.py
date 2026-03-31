from flask import Blueprint

bp = Blueprint('merch', __name__)

from . import routes  # noqa: F401, E402
