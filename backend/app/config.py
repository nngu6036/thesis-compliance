import os
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path


@dataclass(frozen=True)
class Settings:
    app_name: str
    database_url: str
    upload_dir: Path
    max_upload_bytes: int
    cors_origins: tuple[str, ...]


@lru_cache
def get_settings() -> Settings:
    data_dir = Path(os.getenv("DATA_DIR", "backend/data")).resolve()
    database_url = os.getenv("DATABASE_URL", f"sqlite:///{data_dir / 'guidelines.db'}")
    origins = tuple(
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:4200,http://localhost:8080").split(",")
        if origin.strip()
    )
    return Settings(
        app_name="Thesis Guideline Administration API",
        database_url=database_url,
        upload_dir=Path(os.getenv("UPLOAD_DIR", str(data_dir / "uploads"))).resolve(),
        max_upload_bytes=int(os.getenv("MAX_UPLOAD_BYTES", str(20 * 1024 * 1024))),
        cors_origins=origins,
    )
