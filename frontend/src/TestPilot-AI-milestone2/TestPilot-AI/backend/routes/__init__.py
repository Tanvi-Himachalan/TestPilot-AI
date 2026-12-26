from .dashboard_routes import bp as dashboard_bp
from .log_routes import bp as log_bp
from .sensor_routes import bp as sensor_bp
from .test_routes import bp as test_bp

blueprints = [test_bp, sensor_bp, log_bp, dashboard_bp]
