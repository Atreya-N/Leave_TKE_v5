import os


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-only-change-later")

    SQLALCHEMY_DATABASE_URI = "sqlite:///leaveflow_v5.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    DEBUG = os.environ.get("FLASK_DEBUG") == "1"