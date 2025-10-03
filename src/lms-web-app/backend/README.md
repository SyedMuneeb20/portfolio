# Learning Management System Backend

This is the backend for the Learning Management System (LMS) web application built using Python and Flask. The backend is responsible for handling API requests, managing the database, and serving data to the frontend.

## Project Structure

- **app.py**: The main entry point for the Flask application. Initializes the app, sets up configurations, and registers the routes.
- **requirements.txt**: Lists the dependencies required for the backend, including Flask and SQLAlchemy.
- **models/**: Contains the database models for the application, defining the structure of the database tables.
- **routes/**: Defines the routes for the application, organizing them into separate modules for better readability and modularity.

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd lms-web-app/backend
   ```

2. **Create a virtual environment** (optional but recommended):
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. **Install the required packages**:
   ```
   pip install -r requirements.txt
   ```

4. **Run the application**:
   ```
   python app.py
   ```

## API Endpoints

- **GET /api/courses**: Retrieve a list of all courses.
- **POST /api/register**: Register a new user.
- **POST /api/login**: Authenticate a user and return a token.
- **GET /api/dashboard**: Retrieve user-specific data for the dashboard.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.