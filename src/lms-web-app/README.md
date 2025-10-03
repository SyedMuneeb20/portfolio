# Learning Management System Web Application

This project is a Learning Management System (LMS) web application built with a Flask backend and a frontend using HTML, CSS (with Tailwind), and JavaScript. The application allows users to register, log in, and access various courses.

## Project Structure

```
lms-web-app
├── backend
│   ├── app.py                # Main entry point for the Flask application
│   ├── requirements.txt      # Backend dependencies
│   ├── models                # Database models
│   │   └── __init__.py
│   ├── routes                # Application routes
│   │   └── __init__.py
│   └── README.md             # Backend documentation
├── frontend
│   ├── src
│   │   ├── index.html        # Main HTML file for the frontend
│   │   ├── styles            # CSS files
│   │   │   ├── main.css
│   │   │   └── tailwind.css
│   │   ├── scripts           # JavaScript files
│   │   │   └── main.js
│   │   ├── components        # HTML components for the frontend
│   │   │   ├── dashboard.html
│   │   │   ├── courses.html
│   │   │   ├── login.html
│   │   │   └── register.html
│   │   └── assets            # Assets used in the frontend
│   │       └── README.md
│   └── README.md             # Frontend documentation
└── README.md                 # Overall project documentation
```

## Setup Instructions

### Backend

1. Navigate to the `backend` directory.
2. Install the required dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Run the Flask application:
   ```
   python app.py
   ```

### Frontend

1. Navigate to the `frontend/src` directory.
2. Open `index.html` in a web browser to view the application.

## Features

- User registration and login
- Course management
- Dashboard for user progress and course overview

## Contributing

Feel free to fork the repository and submit pull requests for any improvements or features you would like to add.