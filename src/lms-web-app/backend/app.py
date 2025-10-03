from flask import Flask
from routes import init_routes

app = Flask(__name__)

# Configuration settings can be added here
app.config['SECRET_KEY'] = 'your_secret_key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///site.db'

# Initialize routes
init_routes(app)

if __name__ == '__main__':
    app.run(debug=True)