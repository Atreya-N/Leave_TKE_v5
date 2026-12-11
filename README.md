# LeaveFlow V5

### Modern Employee Leave Management System

<p align="center">

**A modular, full-stack leave management platform built with React and Flask.**

Designed to simplify employee leave applications, streamline approval workflows, and provide better visibility into workforce availability.

</p>

---

## Overview

**LeaveFlow V5** is a modern leave management application designed to digitize and streamline the employee leave application and approval process.

The project uses a decoupled frontend and backend architecture, combining React for an interactive user experience with Flask for backend business logic and REST API development.

The goal is to create a maintainable, modular and scalable application that supports multiple user roles and can evolve as organizational requirements grow.

### Project Highlights

- Component-based React frontend.
- Modular Flask backend architecture.
- REST API-based frontend/backend communication.
- SQLAlchemy-powered database layer.
- Role-based application architecture.
- Reusable dashboard components.
- Centralized business logic and validation.
- Designed for future expansion.

---

## Technology Stack

| Layer                  | Technology                   |
| ---------------------- | ---------------------------- |
| Frontend               | React                        |
| Frontend tooling       | Vite                         |
| UI development         | JSX, CSS                     |
| Backend                | Python, Flask                |
| ORM                    | Flask-SQLAlchemy             |
| Database               | SQLite (initial development) |
| Environment management | Conda                        |
| API communication      | REST / JSON                  |

---

## System Architecture

LeaveFlow V5 follows a decoupled architecture in which the frontend and backend operate independently and communicate through APIs.

```mermaid
flowchart TD
    A[Employee / Manager / Admin] --> B[React Frontend]
    B --> C[REST API - JSON]
    C --> D[Flask Backend]

    D --> E[Routes]
    E --> F[Services]
    F --> G[Models]
    G --> H[SQLAlchemy]
    H --> I[(SQLite Database)]

    F --> J[Validation & Business Logic]
```

### Frontend — React

Responsible for:

- Rendering the user interface.
- Managing application state.
- Handling user interactions.
- Reusable UI components.
- Form validation and feedback.
- Communicating with backend APIs.

### Backend — Flask

Responsible for:

- Authentication and authorization.
- API endpoint management.
- Business logic.
- Leave application processing.
- Input validation.
- Database operations.
- Role-based access control.

### Database — SQLAlchemy

Responsible for:

- Employee records.
- Leave application records.
- Data relationships.
- Database queries and persistence.

---

## Project Structure

```text
Leave_TKE_v5/
│
├── backend/
│   │
│   ├── app/
│   │   ├── models/
│   │   │
│   │   ├── routes/
│   │   │
│   │   ├── services/
│   │   │
│   │   ├── utils/
│   │   │
│   │   ├── __init__.py
│   │   └── database.py
│   │
│   ├── instance/
│   │
│   ├── config.py
│   ├── requirements.txt
│   └── run.py
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── .vscode/
│   └── settings.json
│
└── README.md
```

### Backend Architecture

The backend follows a modular structure to keep responsibilities separate.

| Module        | Responsibility                         |
| ------------- | -------------------------------------- |
| `models/`     | Database models and relationships      |
| `routes/`     | API endpoints and request handling     |
| `services/`   | Business logic and database operations |
| `utils/`      | Shared utilities and validation        |
| `database.py` | SQLAlchemy initialization              |
| `__init__.py` | Flask application factory              |
| `config.py`   | Application configuration              |
| `run.py`      | Application entry point                |

This separation makes individual modules easier to maintain, test and extend.

---

## User Roles

The application is designed around three primary user roles.

### 1. Employee

Employees will be able to:

- Access their personal dashboard.
- Submit leave applications.
- View leave application history.
- Track application status.
- Edit pending applications.
- Delete eligible pending applications.
- View leave-related statistics.

### 2. Manager

Managers will be able to:

- Access a team dashboard.
- View team leave applications.
- Review pending requests.
- Approve or reject leave applications.
- Monitor team availability.
- View team-level statistics.

### 3. Administrator

Administrators will be able to:

- Manage employee accounts.
- Manage organizational users.
- Monitor leave activity.
- Access administrative dashboards.
- Oversee leave management operations.

_Note: These are planned application capabilities. They will be implemented progressively._

---

## Frontend Development

The frontend uses React's component-based architecture.

Instead of building every dashboard independently, reusable components can be shared across different user interfaces.

For example:

```text
components/
│
├── Sidebar.jsx
├── TopNavbar.jsx
├── Statistics.jsx
├── RecentLeaveTable.jsx
├── LeaveApplicationsTable.jsx
├── DashboardFooter.jsx
└── FlashMessage.jsx
```

These components can be reused and configured with different data depending on the logged-in user's role.

This reduces duplicated UI code and makes the application easier to maintain.

---

## Backend Development

The backend uses Flask's application factory pattern.

The application is initialized through:

```python
from flask import Flask
from app.database import db
from config import Config


def create_app(config_class=Config):
    app = Flask(__name__)

    app.config.from_object(config_class)

    db.init_app(app)

    return app
```

Database initialization is centralized in:

```python
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()
```

This allows models, services and routes to share a common database instance.

---

## Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

- Python
- Conda
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd Leave_TKE_v5
```

### 2. Set up the Python environment

Create a Conda environment if you do not already have one:

```bash
conda create -n leave_app python=3.12
```

Activate it:

```bash
conda activate leave_app
```

_If you already have a compatible Conda environment, you can use that instead._

### 3. Install backend dependencies

Navigate into the backend directory:

```bash
cd backend
```

Install the required packages:

```bash
pip install -r requirements.txt
```

### 4. Run the Flask backend

```bash
python run.py
```

The development server should be available at:

```text
http://127.0.0.1:5000
```

### 5. Start the React frontend

Open a separate terminal and navigate to the frontend:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend development server will display its local URL in the terminal, typically:

```text
http://localhost:5173
```

---

## Development Roadmap

LeaveFlow V5 is being developed incrementally.

| Phase | Development Area                     | Status      |
| ----- | ------------------------------------ | ----------- |
| 1     | React project setup and dashboard UI | Completed   |
| 2     | Flask backend foundation             | In Progress |
| 3     | Database models and relationships    | Planned     |
| 4     | Employee authentication              | Planned     |
| 5     | Employee leave management APIs       | Planned     |
| 6     | React and Flask integration          | Planned     |
| 7     | Manager dashboard and approvals      | Planned     |
| 8     | Administrator functionality          | Planned     |
| 9     | Testing and security improvements    | Planned     |
| 10    | Production deployment                | Planned     |

---

## Design Principles

The project follows several core engineering principles:

**1. Separation of Concerns**

Frontend presentation, backend business logic and database operations are maintained independently.

**2. Modularity**

Each backend module has a clearly defined responsibility.

**3. Reusability**

React components and backend services are designed to be reused wherever possible.

**4. Maintainability**

Code is organized to make future modifications easier and reduce unnecessary duplication.

**5. Scalability**

The architecture is designed to accommodate additional roles, features and integrations as the application evolves.

---

## Project Status

**Current Development Stage:** Backend Foundation

The React Employee Dashboard interface has been migrated into the V5 frontend.

The Flask backend foundation is being established using a modular application factory architecture.

Database models, authentication, employee APIs and frontend integration are upcoming development milestones.

---

## Vision

LeaveFlow V5 aims to provide a clean, intuitive and reliable leave management experience while maintaining a backend architecture that is easy to understand, extend and maintain.

The long-term objective is to build a unified leave management platform that connects employees, managers and administrators through a single application.

---

<p align="center">

**LeaveFlow V5**

_Simplifying Leave Management. Streamlining Workflows._

</p>
