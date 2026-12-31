"""Check the profile entity IDs and modes against a local HA integration checkout."""

import ast
import json
from pathlib import Path
import runpy
import sys


def literal(path, name):
    """Read the generated data without importing Home Assistant."""
    for node in ast.parse(path.read_text(encoding="utf-8")).body:
        if isinstance(node, ast.Assign) and any(
            isinstance(target, ast.Name) and target.id == name for target in node.targets
        ):
            return ast.literal_eval(node.value)
    raise ValueError(f"{name} missing from {path}")


def entity_index(capabilities, settings):
    result = {}
    settable_platforms = {"boolean": "switch", "enum": "select", "number": "number"}
    for capability, definition in capabilities.items():
        kind = definition["type"]
        platform = settable_platforms.get(kind) if definition.get("setable") else None
        platform = platform or ("binary_sensor" if kind == "boolean" else "sensor")
        result[f"{platform}.adlar_heatpump_{capability.replace('.', '_')}"] = definition
    for setting, platform in settings.items():
        result[f"{platform}.adlar_heatpump_{setting}"] = {}
    return result


root = Path(__file__).resolve().parents[1]
integration = Path(sys.argv[1]) / "custom_components" / "adlar_heatpump"
profiles = json.loads((root / "profiles.json").read_text(encoding="utf-8"))
shared = profiles.pop("shared")
sources = {
    "modbus": ("homey/capabilities_data.py", "settings_data.py"),
    "tuya": (
        "drivers/intelligent_heat_pump/capabilities_data.py",
        "drivers/intelligent_heat_pump/settings_data.py",
    ),
    "aurora3": (
        "drivers/intelligent_heatpump_aurora3/capabilities_data.py",
        "drivers/intelligent_heatpump_aurora3/settings_data.py",
    ),
}

# Capabilities die niet uit de Homey-app zijn gegenereerd; een oudere integratie heeft dit bestand nog niet
own_file = integration / "homey" / "own_capabilities.py"
own = runpy.run_path(str(own_file)) if own_file.exists() else {}

for driver, (cap_file, settings_file) in sources.items():
    profile = profiles[driver]
    entities = {**shared, **profile["entities"]}
    own_capabilities = {
        **own.get("OWN_CAPABILITIES", {}),
        **(own.get("OWN_MODBUS_CAPABILITIES", {}) if driver != "tuya" else {}),
        **(own.get("OWN_AURORA2_CAPABILITIES", {}) if driver == "modbus" else {}),
    }
    known = entity_index(
        {**literal(integration / cap_file, "CAPABILITIES"), **own_capabilities},
        literal(integration / settings_file, "CONFIG_ENTITIES"),
    )
    unknown = set(entities.values()) - known.keys()
    if unknown:
        raise SystemExit(f"{driver}: onbekende entiteiten {sorted(unknown)}")
    modes = {value["id"] for value in known[entities["mode"]]["values"]}
    if modes != profile["modes"].keys() or not set(profile["cooling"]) <= modes:
        raise SystemExit(f"{driver}: moduskeuzes komen niet overeen met de integratie")
    if "workModes" in profile:
        work_modes = {value["id"] for value in known[entities["work_mode"]]["values"]}
        if work_modes != profile["workModes"].keys():
            raise SystemExit(f"{driver}: werkstandkeuzes komen niet overeen met de integratie")
    print(f"{driver}: {len(entities)} entiteiten en moduskeuzes gecontroleerd")
