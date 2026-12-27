"""Pure helpers for the v1 day snapshot."""

from datetime import UTC, datetime, timedelta
from math import isfinite
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

TRAINING_ZONE = ZoneInfo("Europe/Berlin")


def origin(value):
    """Only an HTTPS origin, never user info, path, query or fragment."""
    value = value.strip()
    if not value or any(c.isspace() or c in "\\?#@%" for c in value):
        raise ValueError("Invalid host")
    parsed = urlsplit(value if "://" in value else "https://" + value)
    if (
        parsed.scheme != "https"
        or not parsed.hostname
        or parsed.path not in ("", "/")
        or parsed.port == 0
        or parsed.netloc.endswith(":")
    ):
        raise ValueError("Invalid HTTPS origin")
    host = parsed.hostname.encode("idna").decode("ascii")
    if ":" in host:
        host = f"[{host}]"
    suffix = f":{parsed.port}" if parsed.port not in (443, None) else ""
    return "https://" + host + suffix


def instant(value):
    try:
        dt = datetime.fromisoformat(value)
    except (ValueError, TypeError):
        return None
    return dt.astimezone(UTC) if dt.tzinfo else None


def day(at):
    return at.astimezone(TRAINING_ZONE).date().isoformat()


def parse_snapshot(payload, now):
    if not isinstance(payload, dict) or payload.get("schema_version") != 1:
        raise ValueError("Unsupported snapshot")
    created = instant(payload.get("generated_at"))
    until = instant(payload.get("valid_until"))
    if not created or not until or created > now + timedelta(minutes=1):
        raise ValueError("Invalid timestamps")
    valid_until = min(until, created + timedelta(minutes=15))
    date = day(now)
    if valid_until <= now or payload.get("date") != date or day(created) != date:
        raise ValueError("Expired snapshot")
    result = {
        "schema_version": 1,
        "date": date,
        "generated_at": created,
        "valid_until": valid_until.isoformat(),
    }
    for key in ("readiness", "recovery", "training"):
        part = payload.get(key)
        if not isinstance(part, dict):
            raise ValueError("Invalid snapshot section")
        part = dict(part)
        if key != "training" and part.get("status") == "available" and part.get("date") != date:
            part = {"status": "stale"}
        result[key] = part
    return result


def numeric(value, maximum=float("inf")):
    if type(value) in (float, int) and isfinite(value) and 0 <= value <= maximum:
        return value
    return None


def measurement(data, key):
    if key == "snapshot":
        return data["generated_at"]
    if key in ("readiness", "readiness_label"):
        part = data["readiness"]
        if part.get("status") != "available":
            return None
        return part.get("label") if key == "readiness_label" else numeric(part.get("value"), 100)
    if key in ("training", "start", "duration_min"):
        training = data["training"]
        if training.get("status") != "planned":
            return (
                training.get("label")
                if key == "training" and training.get("status") != "error"
                else None
            )
        session = training.get("next")
        if not isinstance(session, dict):
            return None
        if key == "training":
            return session.get("sport_label")
        if key == "start":
            start = instant(session.get("start"))
            return start if start and day(start) == data["date"] else None
        return numeric(session.get(key)) or None
    part = data["recovery"]
    if part.get("status") != "available":
        return None
    return numeric(part.get(key), {"score": 100, "sleep_hours": 24}.get(key, float("inf")))
