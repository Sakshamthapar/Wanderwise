import logging
import sys
from logging.config import dictConfig
from typing import Dict, Any

# Structured logs configurations
LOG_FORMAT = "%(asctime)s | %(levelname)-8s | %(name)s:%(funcName)s:%(lineno)d - %(message)s"


def setup_logging(environment: str = "development") -> None:
    """Configures centralized logging settings for WanderWise APIs."""
    
    # Define logging dictionary config mapping
    logging_config: Dict[str, Any] = {
        "version": 1,
        "disable_existing_loggers": False,
        "formatters": {
            "standard": {
                "format": LOG_FORMAT,
                "datefmt": "%Y-%m-%d %H:%M:%S"
            },
            "json": {
                "()": "pythonjsonlogger.jsonlogger.JsonFormatter",
                "format": "%(asctime)s %(levelname)s %(name)s %(message)s"
            }
        },
        "handlers": {
            "console": {
                "class": "logging.StreamHandler",
                "formatter": "standard",
                "stream": sys.stdout,
                "level": "INFO"
            }
        },
        "root": {
            "handlers": ["console"],
            "level": "INFO"
        },
        # Override uvicorn logger outputs to align formats
        "loggers": {
            "uvicorn": {
                "handlers": ["console"],
                "level": "INFO",
                "propagate": False
            },
            "uvicorn.error": {
                "level": "INFO"
            },
            "uvicorn.access": {
                "handlers": ["console"],
                "level": "INFO",
                "propagate": False
            }
        }
    }

    # If JSON formatter is installed, we can utilize it in production
    # Fallback to standard formatter otherwise
    try:
        import pythonjsonlogger  # noqa: F401
        if environment == "production":
            logging_config["handlers"]["console"]["formatter"] = "json"
    except ImportError:
        pass

    dictConfig(logging_config)
    logging.getLogger("WanderWise").info(
        f"Logging system initialized in [{environment}] configuration."
    )
