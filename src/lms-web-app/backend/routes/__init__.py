from flask import Blueprint

# Create a blueprint for the routes
main_routes = Blueprint('main', __name__)

# Import the route modules
from . import course_routes
from . import auth_routes

# Register the blueprint with the Flask app in app.py
def register_routes(app):
    app.register_blueprint(main_routes)