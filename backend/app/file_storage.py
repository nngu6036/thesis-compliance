import hashlib
from pathlib import Path
from uuid import uuid4
from zipfile import BadZipFile, ZipFile

from fastapi import HTTPException, UploadFile, status

from .config import Settings

PDF_TYPE = "application/pdf"
DOCX_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
ALLOWED_TYPES = {".pdf": PDF_TYPE, ".docx": DOCX_TYPE}


async def store_upload(file: UploadFile, settings: Settings) -> tuple[str, int, str, str]:
    original_name = Path(file.filename or "").name
    extension = Path(original_name).suffix.lower()
    if extension not in ALLOWED_TYPES:
        raise HTTPException(status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, "Only PDF and DOCX files are accepted.")

    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    stored_name = f"{uuid4()}{extension}"
    target = settings.upload_dir / stored_name
    digest = hashlib.sha256()
    size = 0

    try:
        with target.open("xb") as output:
            while chunk := await file.read(1024 * 1024):
                size += len(chunk)
                if size > settings.max_upload_bytes:
                    raise HTTPException(status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, "The file exceeds the 20 MB limit.")
                digest.update(chunk)
                output.write(chunk)
        _validate_signature(target, extension)
    except Exception:
        target.unlink(missing_ok=True)
        raise
    finally:
        await file.close()

    return stored_name, size, digest.hexdigest(), ALLOWED_TYPES[extension]


def resolve_stored_file(settings: Settings, stored_name: str) -> Path:
    target = (settings.upload_dir / Path(stored_name).name).resolve()
    if target.parent != settings.upload_dir.resolve() or not target.is_file():
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Stored source file was not found.")
    return target


def _validate_signature(path: Path, extension: str) -> None:
    if path.stat().st_size == 0:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "The uploaded file is empty.")
    if extension == ".pdf":
        with path.open("rb") as source:
            if source.read(5) != b"%PDF-":
                raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "The file is not a valid PDF.")
        return

    try:
        with ZipFile(path) as archive:
            names = set(archive.namelist())
            required = {"[Content_Types].xml", "word/document.xml"}
            if not required.issubset(names):
                raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "The file is not a valid DOCX package.")
    except BadZipFile as exc:
        raise HTTPException(status.HTTP_422_UNPROCESSABLE_CONTENT, "The file is not a valid DOCX package.") from exc
