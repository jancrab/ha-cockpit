"""Check the day contract independently of Home Assistant and the network."""

import json
import runpy
from datetime import datetime, timedelta
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
model = runpy.run_path(str(ROOT / "custom_components/cockpit/model.py"))
raw = json.loads((ROOT / "examples/fixture.json").read_text(encoding="utf-8"))
now = datetime.fromisoformat(raw["generated_at"])
parse = model["parse_snapshot"]
value = model["measurement"]


@pytest.mark.parametrize(
    "bad",
    [
        "http://example.org",
        "https://one:pass@example.org",
        "example.org/path",
        "example.org?token=fake",
        "example.org#fragment",
        "evil.example\\@example.org",
        "",
        "example.org:76543",
    ],
)
def test_bad_address(bad):
    with pytest.raises(ValueError):
        model["origin"](bad)


def test_normalized_origins():
    assert model["origin"]("Cockpit.Example:443/") == "https://cockpit.example"
    assert model["origin"]("[::1]:9443") == "https://[::1]:9443"


def test_v1_contract():
    data = parse(raw, now)
    assert value(data, "readiness") == 82
    assert value(data, "score") == 81
    assert value(data, "training") == "Radfahren"
    assert value(data, "duration_min") == 75
    assert value(data, "start").hour == 16
    assert value(data, "hrv_ms") == 60
    assert value(data, "sleep_hours") == 7.5


def test_stale_data_zero_and_rest_are_distinct():
    data = parse(
        {
            **raw,
            "readiness": {**raw["readiness"], "value": 0},
            "recovery": {**raw["recovery"], "date": "2026-12-13"},
            "training": {"status": "rest", "label": "Ruhetag"},
        },
        now,
    )
    assert value(data, "readiness") == 0
    assert value(data, "score") is None
    assert value(data, "training") == "Ruhetag"
    assert value(data, "duration_min") is None


def test_snapshot_expiry_and_schema():
    for changes in (
        {"schema_version": 2},
        {"date": "2026-12-13"},
        {"generated_at": "bad"},
        {"valid_until": "2026-12-14T09:30:00"},
        {"training": None},
    ):
        with pytest.raises(ValueError):
            parse({**raw, **changes}, now)
    with pytest.raises(ValueError):
        parse(raw, now + timedelta(minutes=15))
