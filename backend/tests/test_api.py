from io import BytesIO
from zipfile import ZIP_DEFLATED, ZipFile


def guideline_form() -> dict[str, str]:
    return {
        "title": "HMU Thesis Formatting Regulation 2026",
        "programme": "Ophthalmology",
        "thesisType": "Postgraduate thesis",
        "language": "Vietnamese",
        "regulationYear": "2026",
        "effectiveFrom": "2026-01-01",
        "owner": "Academic Affairs Office",
        "reviewer": "Dr. Lan Pham",
        "description": "Authoritative formatting requirements.",
        "versionLabel": "v1.0",
        "notes": "Initial approved source.",
        "uploadedBy": "Quang Nguyen",
    }


def docx_bytes() -> bytes:
    buffer = BytesIO()
    with ZipFile(buffer, "w", ZIP_DEFLATED) as archive:
        archive.writestr("[Content_Types].xml", "<Types xmlns='http://schemas.openxmlformats.org/package/2006/content-types'/>")
        archive.writestr("word/document.xml", "<w:document xmlns:w='http://schemas.openxmlformats.org/wordprocessingml/2006/main'/>")
    return buffer.getvalue()


def create_pdf(client):
    return client.post(
        "/api/v1/guidelines",
        data=guideline_form(),
        files={"file": ("regulation.pdf", b"%PDF-1.7\nmock guideline", "application/pdf")},
    )


def test_health(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_create_list_and_download_pdf(client):
    created = create_pdf(client)
    assert created.status_code == 201, created.text
    guideline = created.json()
    assert guideline["currentStatus"] == "draft"
    assert guideline["versions"][0]["sha256"]

    listed = client.get("/api/v1/guidelines", params={"search": "HMU"})
    assert listed.status_code == 200
    assert listed.json()["total"] == 1

    version_id = guideline["versions"][0]["id"]
    downloaded = client.get(f"/api/v1/versions/{version_id}/download")
    assert downloaded.status_code == 200
    assert downloaded.content.startswith(b"%PDF-")


def test_accepts_valid_docx_package(client):
    response = client.post(
        "/api/v1/guidelines",
        data=guideline_form(),
        files={"file": ("regulation.docx", docx_bytes(), "application/vnd.openxmlformats-officedocument.wordprocessingml.document")},
    )
    assert response.status_code == 201, response.text
    assert response.json()["versions"][0]["contentType"].endswith("wordprocessingml.document")


def test_rejects_spoofed_pdf(client):
    response = client.post(
        "/api/v1/guidelines",
        data=guideline_form(),
        files={"file": ("malware.pdf", b"not a pdf", "application/pdf")},
    )
    assert response.status_code == 422


def test_review_publish_and_audit(client):
    guideline = create_pdf(client).json()
    version_id = guideline["versions"][0]["id"]

    submitted = client.patch(f"/api/v1/versions/{version_id}/status", json={"status": "in_review", "actor": "Quang Nguyen"})
    assert submitted.status_code == 200
    published = client.patch(f"/api/v1/versions/{version_id}/status", json={"status": "published", "actor": "Dr. Lan Pham"})
    assert published.status_code == 200
    assert published.json()["currentStatus"] == "published"

    audit = client.get("/api/v1/audit-events").json()["items"]
    assert [item["action"] for item in audit[:2]] == ["guideline.published", "guideline.in_review"]


def test_rejects_invalid_status_transition(client):
    guideline = create_pdf(client).json()
    version_id = guideline["versions"][0]["id"]
    response = client.patch(f"/api/v1/versions/{version_id}/status", json={"status": "published"})
    assert response.status_code == 409

