from flask import Blueprint, request, jsonify

from app.services.auth_service import (
    register_employee,
    login_employee
)
auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix = "/api/auth"
)

@auth_bp.route("/register", methods = ["POST"])
def register():
    data = request.get_json()
    
    username = data.get("username")
    password = data.get("password")
    
    if not username or not password:
        return jsonify({
            "success": False,
            "message": "Username and password are required"
        }), 400
        
    employee = register_employee(username, password)
    
    if not employee:
        return jsonify({
            "success": False,
            "message": "Username already exists"
        }), 409

    return jsonify({
        "success": True,
        "message": "Employee registered successfully",
        "employee": {
            "id": employee.id,
            "username": employee.username,
            "role": employee.role
        }
    }), 201


@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({
            "success": False,
            "message": "Username and password are required"
        }), 400

    employee = login_employee(username, password)

    if not employee:
        return jsonify({
            "success": False,
            "message": "Invalid username or password"
        }), 401

    return jsonify({
        "success": True,
        "message": "Login successful",
        "employee": {
            "id": employee.id,
            "username": employee.username,
            "role": employee.role
        }
    }), 200

    
