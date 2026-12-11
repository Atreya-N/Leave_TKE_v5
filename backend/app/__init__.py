from flask import Flask
from app.database import db
from config import Config
from app import models


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    db.init_app(app)
    return app

