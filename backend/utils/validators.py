"""Input validation. Each function returns clean data or raises ValidationError."""


class ValidationError(ValueError):
    pass


def validate_requirement(body):
    text = body.get("requirement") if isinstance(body, dict) else None
    if not isinstance(text, str):
        raise ValidationError("'requirement' must be a text value.")
    text = text.strip()
    if not 10 <= len(text) <= 2000:
        raise ValidationError("Requirement must be 10 to 2000 characters.")
    return text


def validate_ids(body):
    ids = body.get("ids") if isinstance(body, dict) else None
    if not isinstance(ids, list) or not 1 <= len(ids) <= 100:
        raise ValidationError("'ids' must be a list of 1 to 100 test IDs.")
    # type() is used because True would pass isinstance(x, int)
    if any(type(i) is not int or i < 1 for i in ids):
        raise ValidationError("Test IDs must be positive whole numbers.")
    return list(dict.fromkeys(ids))


def validate_log_file(file):
    if file is None or not file.filename:
        raise ValidationError("Choose a log file to upload.")
    if not file.filename.lower().endswith((".txt", ".log")):
        raise ValidationError("Only .txt and .log files are allowed.")
    content = file.read()
    if not content.strip():
        raise ValidationError("The log file is empty.")
    return content.decode("utf-8", errors="replace")
