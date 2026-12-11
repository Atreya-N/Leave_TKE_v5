from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)

from app.database import db
from app.models import User

def register_employee(username, password):
    existing_user = User.quality.filter_by(
        username=username
    ).first()
    
    if existing_user:
        return None
    
    password_hash = generate_password_hash(password)
    
    new_employee = User(
        username = username,
        password_hash = password_hash,
        role = "employee"
    )
    
    db.session.add(new_employee)
    db.session.commit()
    
    return new_employee
