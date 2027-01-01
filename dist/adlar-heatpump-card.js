// Gegenereerd met npm run build. Zie src/ en profiles.json.

const ADLAR_PROFILES = {
  "modbus": {
    "title": "Aurora I/II Modbus",
    "entities": {
      "flow": "sensor.adlar_heatpump_measure_water",
      "compressor": "binary_sensor.adlar_heatpump_adlar_state_compressor_state",
      "online": "binary_sensor.adlar_heatpump_adlar_connection_active",
      "fault": "sensor.adlar_heatpump_adlar_fault",
      "power_switch": "switch.adlar_heatpump_onoff",
      "setpoint": "number.adlar_heatpump_target_temperature",
      "power": "sensor.adlar_heatpump_measure_power",
      "cop": "sensor.adlar_heatpump_adlar_cop",
      "cop_24h": "sensor.adlar_heatpump_adlar_cop_daily",
      "scop": "sensor.adlar_heatpump_adlar_scop",
      "connection": "sensor.adlar_heatpump_adlar_connection_status",
      "score": "sensor.adlar_heatpump_adlar_performance_score",
      "report": "sensor.adlar_heatpump_adlar_performance_report",
      "cost_today": "sensor.adlar_heatpump_adlar_energy_cost_daily",
      "insulation": "sensor.adlar_heatpump_building_insight_insulation",
      "preheating": "sensor.adlar_heatpump_building_insight_preheating",
      "thermal_storage": "sensor.adlar_heatpump_building_insight_thermal_storage",
      "adaptive": "switch.adlar_heatpump_adaptive_control_enabled",
      "adaptive_mode": "select.adlar_heatpump_adaptive_control_mode",
      "indoor_target": "number.adlar_heatpump_target_temperature_indoor",
      "indoor_temperature": "sensor.adlar_heatpump_measure_temperature_indoor",
      "external_flow": "sensor.adlar_heatpump_adlar_external_flow",
      "power_fallback": "sensor.adlar_heatpump_adlar_external_power",
      "energy_total_fallback": "sensor.adlar_heatpump_adlar_external_energy_total",
      "cop_method": "sensor.adlar_heatpump_adlar_cop_method",
      "cop_weekly": "sensor.adlar_heatpump_adlar_cop_weekly",
      "cop_monthly": "sensor.adlar_heatpump_adlar_cop_monthly",
      "cop_trend": "sensor.adlar_heatpump_adlar_cop_trend",
      "scop_quality": "sensor.adlar_heatpump_adlar_scop_quality",
      "building_c": "sensor.adlar_heatpump_adlar_building_c",
      "building_ua": "sensor.adlar_heatpump_adlar_building_ua",
      "building_tau": "sensor.adlar_heatpump_adlar_building_tau",
      "building_g": "sensor.adlar_heatpump_adlar_building_g",
      "building_pint": "sensor.adlar_heatpump_adlar_building_pint",
      "emitter_delay": "sensor.adlar_heatpump_adlar_building_emitter_delay",
      "building_model": "sensor.adlar_heatpump_building_model_diagnostics",
      "building_profile": "sensor.adlar_heatpump_building_insight_profile",
      "simulated_target": "sensor.adlar_heatpump_adlar_simulated_target",
      "price_now": "sensor.adlar_heatpump_adlar_energy_price_current",
      "price_next": "sensor.adlar_heatpump_adlar_energy_price_next",
      "price_category": "sensor.adlar_heatpump_adlar_energy_price_category",
      "price_forecast": "sensor.adlar_heatpump_adlar_price_forecast_24h",
      "cheapest_block": "sensor.adlar_heatpump_adlar_cheapest_block_start",
      "price_savings": "sensor.adlar_heatpump_adlar_price_savings_potential",
      "cost_hour": "sensor.adlar_heatpump_adlar_energy_cost_hourly",
      "forecast_advice": "sensor.adlar_heatpump_adlar_forecast_advice",
      "forecast_cop": "sensor.adlar_heatpump_adlar_forecast_cop_correction",
      "optimal_delay": "sensor.adlar_heatpump_adlar_optimal_delay",
      "wind": "sensor.adlar_heatpump_adlar_external_wind_speed",
      "solar_radiation": "sensor.adlar_heatpump_adlar_external_solar_radiation",
      "defrost_count": "sensor.adlar_heatpump_adlar_defrost_count_24h",
      "defrost_minutes": "sensor.adlar_heatpump_adlar_defrost_minutes_24h",
      "defrost_power": "sensor.adlar_heatpump_defrost_active_power",
      "comp_starts": "sensor.adlar_heatpump_adlar_compressor_starts_total",
      "comp_starts_24h": "sensor.adlar_heatpump_adlar_compressor_starts_24h",
      "comp_hours": "sensor.adlar_heatpump_adlar_compressor_hours_total",
      "comp_run_24h": "sensor.adlar_heatpump_adlar_compressor_average_run_24h",
      "heat": "sensor.adlar_heatpump_adlar_thermal_power",
      "dt": "sensor.adlar_heatpump_adlar_water_delta_t",
      "heat_total": "sensor.adlar_heatpump_adlar_heat_total",
      "disconnects": "sensor.adlar_heatpump_adlar_daily_disconnect_count",
      "supply": "sensor.adlar_heatpump_measure_temperature_outlet",
      "return": "sensor.adlar_heatpump_measure_temperature_inlet",
      "ambient": "sensor.adlar_heatpump_measure_temperature_ambient",
      "coil": "sensor.adlar_heatpump_measure_temperature_outer_coil",
      "exhaust": "sensor.adlar_heatpump_measure_temperature_exhaust",
      "suction": "sensor.adlar_heatpump_measure_temperature_suction",
      "hp_sat": "sensor.adlar_heatpump_measure_temperature_hp_sat",
      "eev": "sensor.adlar_heatpump_adlar_eev_step",
      "fan_hz": "sensor.adlar_heatpump_adlar_fan_speed",
      "comp_hz": "sensor.adlar_heatpump_measure_frequency_compressor_freq",
      "defrost": "binary_sensor.adlar_heatpump_adlar_defrosting",
      "oil_return": "binary_sensor.adlar_heatpump_adlar_state_oil_return",
      "mode": "select.adlar_heatpump_adlar_mode",
      "work_mode": "select.adlar_heatpump_adlar_enum_work_mode_modbus",
      "curve": "select.adlar_heatpump_adlar_enum_countdown_set",
      "energy_total": "sensor.adlar_heatpump_meter_power",
      "setpoint_dhw": "number.adlar_heatpump_target_temperature_dhw",
      "fault_text": "sensor.adlar_heatpump_adlar_fault_active",
      "comp_target": "sensor.adlar_heatpump_measure_frequency_comp_target_freq",
      "pump_pwm": "sensor.adlar_heatpump_adlar_pump_pwm",
      "dhw_temp": "sensor.adlar_heatpump_measure_temperature_dhw",
      "buffer_temp": "sensor.adlar_heatpump_measure_temperature_buffer_tank",
      "total_outlet": "sensor.adlar_heatpump_measure_temperature_total_outlet",
      "voltage": "sensor.adlar_heatpump_measure_voltage",
      "current": "sensor.adlar_heatpump_measure_current",
      "comp_amps": "sensor.adlar_heatpump_measure_current_comp_phase",
      "antifreeze": "binary_sensor.adlar_heatpump_adlar_antifreeze",
      "sterilization": "binary_sensor.adlar_heatpump_adlar_sterilization",
      "running": "binary_sensor.adlar_heatpump_adlar_running",
      "fault_shutdown": "binary_sensor.adlar_heatpump_adlar_fault_shutdown",
      "setpoint_cooling": "number.adlar_heatpump_target_temperature_cooling",
      "setpoint_floor": "number.adlar_heatpump_target_temperature_floor",
      "lp_sat": "sensor.adlar_heatpump_measure_temperature_lp_sat",
      "inner_coil": "sensor.adlar_heatpump_measure_temperature_inner_coil",
      "econ_in": "sensor.adlar_heatpump_measure_temperature_econ_in",
      "econ_out": "sensor.adlar_heatpump_measure_temperature_econ_out",
      "evi": "sensor.adlar_heatpump_adlar_evi_step",
      "ipm": "sensor.adlar_heatpump_measure_temperature_ipm",
      "plate_hx": "sensor.adlar_heatpump_measure_temperature_plate_hx",
      "dhw_return": "sensor.adlar_heatpump_measure_temperature_dhw_return",
      "curve_formula": "sensor.adlar_heatpump_heating_curve_formula",
      "dhw_curve": "select.adlar_heatpump_adlar_enum_capacity_set_modbus",
      "backwater": "sensor.adlar_heatpump_adlar_state_backwater_modbus",
      "water_control": "select.adlar_heatpump_adlar_water_control",
      "firmware": "sensor.adlar_heatpump_adlar_firmware_mcu",
      "protocol": "sensor.adlar_heatpump_adlar_protocol_version",
      "alarm": "binary_sensor.adlar_heatpump_alarm_generic",
      "fault_1": "binary_sensor.adlar_heatpump_adlar_fault_1",
      "fault_2": "binary_sensor.adlar_heatpump_adlar_fault_2",
      "fault_3": "binary_sensor.adlar_heatpump_adlar_fault_3",
      "current_b": "sensor.adlar_heatpump_measure_current_b_phase",
      "current_c": "sensor.adlar_heatpump_measure_current_c_phase",
      "zone1_mix": "sensor.adlar_heatpump_measure_temperature_zone1_mix",
      "zone2": "sensor.adlar_heatpump_measure_temperature_zone2"
    },
    "modes": {
      "0": "Koelen",
      "1": "Verwarmen",
      "2": "Warm water",
      "3": "Vloerverwarming",
      "4": "Koelen + warm water",
      "5": "Verwarmen + warm water",
      "7": "Vloerverwarming + warm water"
    },
    "cooling": [
      "0",
      "4"
    ],
    "hotWater": [
      "2"
    ],
    "hotWaterCombined": [
      "4",
      "5",
      "7"
    ]
  },
  "tuya": {
    "title": "Aurora I/II Tuya",
    "entities": {
      "flow": "sensor.adlar_heatpump_measure_water",
      "compressor": "binary_sensor.adlar_heatpump_adlar_state_compressor_state",
      "online": "binary_sensor.adlar_heatpump_adlar_connection_active",
      "fault": "sensor.adlar_heatpump_adlar_fault",
      "power_switch": "switch.adlar_heatpump_onoff",
      "setpoint": "number.adlar_heatpump_target_temperature",
      "power": "sensor.adlar_heatpump_adlar_external_power",
      "cop": "sensor.adlar_heatpump_adlar_cop",
      "cop_24h": "sensor.adlar_heatpump_adlar_cop_daily",
      "scop": "sensor.adlar_heatpump_adlar_scop",
      "connection": "sensor.adlar_heatpump_adlar_connection_status",
      "score": "sensor.adlar_heatpump_adlar_performance_score",
      "report": "sensor.adlar_heatpump_adlar_performance_report",
      "cost_today": "sensor.adlar_heatpump_adlar_energy_cost_daily",
      "insulation": "sensor.adlar_heatpump_building_insight_insulation",
      "preheating": "sensor.adlar_heatpump_building_insight_preheating",
      "thermal_storage": "sensor.adlar_heatpump_building_insight_thermal_storage",
      "adaptive": "switch.adlar_heatpump_adaptive_control_enabled",
      "adaptive_mode": "select.adlar_heatpump_adaptive_control_mode",
      "indoor_target": "number.adlar_heatpump_target_temperature_indoor",
      "indoor_temperature": "sensor.adlar_heatpump_measure_temperature_indoor",
      "external_flow": "sensor.adlar_heatpump_adlar_external_flow",
      "power_fallback": "sensor.adlar_heatpump_measure_power",
      "energy_total_fallback": "sensor.adlar_heatpump_adlar_external_energy_total",
      "cop_method": "sensor.adlar_heatpump_adlar_cop_method",
      "cop_weekly": "sensor.adlar_heatpump_adlar_cop_weekly",
      "cop_monthly": "sensor.adlar_heatpump_adlar_cop_monthly",
      "cop_trend": "sensor.adlar_heatpump_adlar_cop_trend",
      "scop_quality": "sensor.adlar_heatpump_adlar_scop_quality",
      "building_c": "sensor.adlar_heatpump_adlar_building_c",
      "building_ua": "sensor.adlar_heatpump_adlar_building_ua",
      "building_tau": "sensor.adlar_heatpump_adlar_building_tau",
      "building_g": "sensor.adlar_heatpump_adlar_building_g",
      "building_pint": "sensor.adlar_heatpump_adlar_building_pint",
      "emitter_delay": "sensor.adlar_heatpump_adlar_building_emitter_delay",
      "building_model": "sensor.adlar_heatpump_building_model_diagnostics",
      "building_profile": "sensor.adlar_heatpump_building_insight_profile",
      "simulated_target": "sensor.adlar_heatpump_adlar_simulated_target",
      "price_now": "sensor.adlar_heatpump_adlar_energy_price_current",
      "price_next": "sensor.adlar_heatpump_adlar_energy_price_next",
      "price_category": "sensor.adlar_heatpump_adlar_energy_price_category",
      "price_forecast": "sensor.adlar_heatpump_adlar_price_forecast_24h",
      "cheapest_block": "sensor.adlar_heatpump_adlar_cheapest_block_start",
      "price_savings": "sensor.adlar_heatpump_adlar_price_savings_potential",
      "cost_hour": "sensor.adlar_heatpump_adlar_energy_cost_hourly",
      "forecast_advice": "sensor.adlar_heatpump_adlar_forecast_advice",
      "forecast_cop": "sensor.adlar_heatpump_adlar_forecast_cop_correction",
      "optimal_delay": "sensor.adlar_heatpump_adlar_optimal_delay",
      "wind": "sensor.adlar_heatpump_adlar_external_wind_speed",
      "solar_radiation": "sensor.adlar_heatpump_adlar_external_solar_radiation",
      "defrost_count": "sensor.adlar_heatpump_adlar_defrost_count_24h",
      "defrost_minutes": "sensor.adlar_heatpump_adlar_defrost_minutes_24h",
      "defrost_power": "sensor.adlar_heatpump_defrost_active_power",
      "comp_starts": "sensor.adlar_heatpump_adlar_compressor_starts_total",
      "comp_starts_24h": "sensor.adlar_heatpump_adlar_compressor_starts_24h",
      "comp_hours": "sensor.adlar_heatpump_adlar_compressor_hours_total",
      "comp_run_24h": "sensor.adlar_heatpump_adlar_compressor_average_run_24h",
      "heat": "sensor.adlar_heatpump_adlar_thermal_power",
      "dt": "sensor.adlar_heatpump_adlar_water_delta_t",
      "heat_total": "sensor.adlar_heatpump_adlar_heat_total",
      "disconnects": "sensor.adlar_heatpump_adlar_daily_disconnect_count",
      "supply": "sensor.adlar_heatpump_measure_temperature_temp_bottom",
      "return": "sensor.adlar_heatpump_measure_temperature_temp_top",
      "ambient": "sensor.adlar_heatpump_measure_temperature_around_temp",
      "coil": "sensor.adlar_heatpump_measure_temperature_coiler_temp",
      "exhaust": "sensor.adlar_heatpump_measure_temperature_venting_temp",
      "suction": "sensor.adlar_heatpump_measure_temperature_coiler_temp_f",
      "hp_sat": "sensor.adlar_heatpump_measure_temperature_temp_current_f",
      "eev": "sensor.adlar_heatpump_adlar_measure_pulse_steps_temp_current",
      "fan_hz": "sensor.adlar_heatpump_measure_frequency_fan_motor_frequency",
      "comp_hz": "sensor.adlar_heatpump_measure_frequency_compressor_strength",
      "defrost": "binary_sensor.adlar_heatpump_adlar_state_defrost_state",
      "mode": "select.adlar_heatpump_adlar_enum_mode",
      "work_mode": "select.adlar_heatpump_adlar_enum_work_mode",
      "curve": "select.adlar_heatpump_adlar_enum_countdown_set",
      "energy_today": "sensor.adlar_heatpump_adlar_external_energy_daily",
      "energy_today_fallback": "sensor.adlar_heatpump_meter_power_power_consumption",
      "energy_total": "sensor.adlar_heatpump_meter_power_electric_total",
      "connection_diagnostics": "sensor.adlar_heatpump_adlar_connection_diagnostics",
      "lp_sat": "sensor.adlar_heatpump_measure_temperature_top_temp_f",
      "plate_hx": "sensor.adlar_heatpump_measure_temperature_bottom_temp_f",
      "dhw_temp": "sensor.adlar_heatpump_measure_temperature_around_temp_f",
      "econ_in": "sensor.adlar_heatpump_measure_temperature_evlin",
      "econ_out": "sensor.adlar_heatpump_measure_temperature_eviout",
      "evi": "sensor.adlar_heatpump_adlar_measure_pulse_steps_effluent_temp",
      "voltage": "sensor.adlar_heatpump_measure_voltage_voltage_current",
      "current": "sensor.adlar_heatpump_measure_current_cur_current",
      "setpoint_dhw": "number.adlar_heatpump_adlar_hotwater",
      "dhw_curve": "select.adlar_heatpump_adlar_enum_capacity_set",
      "water_mode": "number.adlar_heatpump_adlar_enum_water_mode",
      "backwater": "binary_sensor.adlar_heatpump_adlar_state_backwater",
      "firmware": "sensor.adlar_heatpump_adlar_firmware_mcu",
      "zombies": "sensor.adlar_heatpump_adlar_zombie_detections_daily",
      "current_b": "sensor.adlar_heatpump_measure_current_b_cur",
      "current_c": "sensor.adlar_heatpump_measure_current_c_cur",
      "voltage_b": "sensor.adlar_heatpump_measure_voltage_bv",
      "voltage_c": "sensor.adlar_heatpump_measure_voltage_cv"
    },
    "modes": {
      "cold": "Koelen",
      "heating": "Verwarmen",
      "floor_heating": "Vloerverwarming",
      "hot_water": "Warm water",
      "cold_and_hotwater": "Koelen + warm water",
      "heating_and_hot_water": "Verwarmen + warm water",
      "floor_heatign_and_hot_water": "Vloerverwarming + warm water"
    },
    "cooling": [
      "cold",
      "cold_and_hotwater"
    ],
    "hotWater": [
      "hot_water"
    ],
    "hotWaterCombined": [
      "cold_and_hotwater",
      "heating_and_hot_water",
      "floor_heatign_and_hot_water"
    ]
  },
  "aurora3": {
    "title": "Aurora III Modbus",
    "entities": {
      "flow": "sensor.adlar_heatpump_measure_water",
      "compressor": "binary_sensor.adlar_heatpump_adlar_state_compressor_state",
      "online": "binary_sensor.adlar_heatpump_adlar_connection_active",
      "fault": "sensor.adlar_heatpump_adlar_fault",
      "power_switch": "switch.adlar_heatpump_onoff",
      "setpoint": "number.adlar_heatpump_target_temperature",
      "power": "sensor.adlar_heatpump_measure_power",
      "cop": "sensor.adlar_heatpump_adlar_cop",
      "cop_24h": "sensor.adlar_heatpump_adlar_cop_daily",
      "scop": "sensor.adlar_heatpump_adlar_scop",
      "connection": "sensor.adlar_heatpump_adlar_connection_status",
      "score": "sensor.adlar_heatpump_adlar_performance_score",
      "report": "sensor.adlar_heatpump_adlar_performance_report",
      "cost_today": "sensor.adlar_heatpump_adlar_energy_cost_daily",
      "insulation": "sensor.adlar_heatpump_building_insight_insulation",
      "preheating": "sensor.adlar_heatpump_building_insight_preheating",
      "thermal_storage": "sensor.adlar_heatpump_building_insight_thermal_storage",
      "adaptive": "switch.adlar_heatpump_adaptive_control_enabled",
      "adaptive_mode": "select.adlar_heatpump_adaptive_control_mode",
      "indoor_target": "number.adlar_heatpump_target_temperature_indoor",
      "indoor_temperature": "sensor.adlar_heatpump_measure_temperature_indoor",
      "external_flow": "sensor.adlar_heatpump_adlar_external_flow",
      "power_fallback": "sensor.adlar_heatpump_adlar_external_power",
      "energy_total_fallback": "sensor.adlar_heatpump_adlar_external_energy_total",
      "cop_method": "sensor.adlar_heatpump_adlar_cop_method",
      "cop_weekly": "sensor.adlar_heatpump_adlar_cop_weekly",
      "cop_monthly": "sensor.adlar_heatpump_adlar_cop_monthly",
      "cop_trend": "sensor.adlar_heatpump_adlar_cop_trend",
      "scop_quality": "sensor.adlar_heatpump_adlar_scop_quality",
      "building_c": "sensor.adlar_heatpump_adlar_building_c",
      "building_ua": "sensor.adlar_heatpump_adlar_building_ua",
      "building_tau": "sensor.adlar_heatpump_adlar_building_tau",
      "building_g": "sensor.adlar_heatpump_adlar_building_g",
      "building_pint": "sensor.adlar_heatpump_adlar_building_pint",
      "emitter_delay": "sensor.adlar_heatpump_adlar_building_emitter_delay",
      "building_model": "sensor.adlar_heatpump_building_model_diagnostics",
      "building_profile": "sensor.adlar_heatpump_building_insight_profile",
      "simulated_target": "sensor.adlar_heatpump_adlar_simulated_target",
      "price_now": "sensor.adlar_heatpump_adlar_energy_price_current",
      "price_next": "sensor.adlar_heatpump_adlar_energy_price_next",
      "price_category": "sensor.adlar_heatpump_adlar_energy_price_category",
      "price_forecast": "sensor.adlar_heatpump_adlar_price_forecast_24h",
      "cheapest_block": "sensor.adlar_heatpump_adlar_cheapest_block_start",
      "price_savings": "sensor.adlar_heatpump_adlar_price_savings_potential",
      "cost_hour": "sensor.adlar_heatpump_adlar_energy_cost_hourly",
      "forecast_advice": "sensor.adlar_heatpump_adlar_forecast_advice",
      "forecast_cop": "sensor.adlar_heatpump_adlar_forecast_cop_correction",
      "optimal_delay": "sensor.adlar_heatpump_adlar_optimal_delay",
      "wind": "sensor.adlar_heatpump_adlar_external_wind_speed",
      "solar_radiation": "sensor.adlar_heatpump_adlar_external_solar_radiation",
      "defrost_count": "sensor.adlar_heatpump_adlar_defrost_count_24h",
      "defrost_minutes": "sensor.adlar_heatpump_adlar_defrost_minutes_24h",
      "defrost_power": "sensor.adlar_heatpump_defrost_active_power",
      "comp_starts": "sensor.adlar_heatpump_adlar_compressor_starts_total",
      "comp_starts_24h": "sensor.adlar_heatpump_adlar_compressor_starts_24h",
      "comp_hours": "sensor.adlar_heatpump_adlar_compressor_hours_total",
      "comp_run_24h": "sensor.adlar_heatpump_adlar_compressor_average_run_24h",
      "heat": "sensor.adlar_heatpump_adlar_thermal_power",
      "dt": "sensor.adlar_heatpump_adlar_water_delta_t",
      "heat_total": "sensor.adlar_heatpump_adlar_heat_total",
      "disconnects": "sensor.adlar_heatpump_adlar_daily_disconnect_count",
      "supply": "sensor.adlar_heatpump_measure_temperature_outlet",
      "return": "sensor.adlar_heatpump_measure_temperature_inlet",
      "ambient": "sensor.adlar_heatpump_measure_temperature_ambient",
      "coil": "sensor.adlar_heatpump_measure_temperature_outer_coil",
      "exhaust": "sensor.adlar_heatpump_measure_temperature_exhaust",
      "suction": "sensor.adlar_heatpump_measure_temperature_suction",
      "eev": "sensor.adlar_heatpump_adlar_eev_step",
      "fan_hz": "sensor.adlar_heatpump_adlar_fan_speed",
      "comp_hz": "sensor.adlar_heatpump_measure_frequency_compressor_freq",
      "defrost": "binary_sensor.adlar_heatpump_adlar_defrosting",
      "oil_return": "binary_sensor.adlar_heatpump_adlar_state_oil_return",
      "mode": "select.adlar_heatpump_adlar_mode_aurora3",
      "work_mode": "select.adlar_heatpump_adlar_silent_mode",
      "energy_total": "sensor.adlar_heatpump_meter_power",
      "setpoint_dhw": "number.adlar_heatpump_target_temperature_dhw",
      "dhw": "switch.adlar_heatpump_adlar_dhw_enabled",
      "fault_text": "sensor.adlar_heatpump_adlar_fault_active",
      "comp_target": "sensor.adlar_heatpump_measure_frequency_comp_target_freq",
      "pump_pwm": "sensor.adlar_heatpump_adlar_pump_pwm",
      "dhw_temp": "sensor.adlar_heatpump_measure_temperature_dhw",
      "buffer_temp": "sensor.adlar_heatpump_measure_temperature_buffer_tank",
      "total_outlet": "sensor.adlar_heatpump_measure_temperature_total_outlet",
      "voltage": "sensor.adlar_heatpump_measure_voltage",
      "current": "sensor.adlar_heatpump_measure_current",
      "comp_amps": "sensor.adlar_heatpump_measure_current_comp_phase",
      "antifreeze": "binary_sensor.adlar_heatpump_adlar_antifreeze",
      "sterilization": "binary_sensor.adlar_heatpump_adlar_sterilization",
      "running": "binary_sensor.adlar_heatpump_adlar_running",
      "fault_shutdown": "binary_sensor.adlar_heatpump_adlar_fault_shutdown",
      "setpoint_cooling": "number.adlar_heatpump_target_temperature_cooling",
      "setpoint_floor": "number.adlar_heatpump_target_temperature_floor",
      "high_pressure": "sensor.adlar_heatpump_adlar_high_pressure",
      "low_pressure": "sensor.adlar_heatpump_adlar_low_pressure",
      "dhw_active": "binary_sensor.adlar_heatpump_adlar_dhw_active",
      "backup_heater": "switch.adlar_heatpump_adlar_backup_heater_forced",
      "disinfection": "binary_sensor.adlar_heatpump_adlar_disinfection_enabled",
      "alarm": "binary_sensor.adlar_heatpump_alarm_generic",
      "current_b": "sensor.adlar_heatpump_measure_current_b_phase",
      "current_c": "sensor.adlar_heatpump_measure_current_c_phase",
      "zone2": "sensor.adlar_heatpump_measure_temperature_zone2",
      "evi": "sensor.adlar_heatpump_adlar_evi_step"
    },
    "modes": {
      "0": "Uit",
      "1": "Koelen",
      "2": "Verwarmen",
      "4": "Auto"
    },
    "workModes": {
      "0": "Stille modus uit",
      "1": "Stil niveau 1",
      "2": "Stil niveau 2"
    },
    "cooling": [
      "1"
    ],
    "hotWater": [],
    "hotWaterCombined": []
  }
};

/* Gedeelde basis van de twee kaarten: configuratie, koppeling met de entiteiten en de afgeleide meetwaarden. */
const ADLAR_WORK_MODES = { eco: "Eco", normal: "Normaal", "standard mode": "Normaal", boost: "Boost" };

class AdlarBaseCard extends HTMLElement {
  static configDefaults = {};
  static getStubConfig() { return { driver: "modbus" }; }
  setConfig(config) {
    const driver = config.driver ?? "modbus";
    if (!Object.hasOwn(ADLAR_PROFILES, driver)) throw new Error("Kies driver modbus, tuya of aurora3.");
    this._profile = ADLAR_PROFILES[driver];
    this._config = { title: this._profile.title, ...this.constructor.configDefaults, ...config };
    const defaults = Object.fromEntries(Object.entries(this._profile.entities).map(
      ([role, entityId]) => [role, entityId.replace(".adlar_heatpump_", `.adlar_heatpump_${driver}_`)],
    ));
    this._defaults = defaults;
    this._e = { ...defaults, ...(config.entities || {}) };
    this._pumpKey = null;
    this._entityLookup = null;
    if (this._root) {
      this._render();
      this._update();
    }
  }
  _entityId(role) {
    const id = this._e[role];
    // Een externe debietmeter gaat voor, zoals bij de COP-berekening van de integratie.
    if (role === "flow" && !Object.hasOwn(this._config.entities || {}, "flow") && this._num("external_flow") > 0) return this._e.external_flow;
    // Bij een eigen bron voor de waterkring horen de sensoren van de integratie niet meer bij de getoonde waarden.
    if (["heat", "dt"].includes(role) && !Object.hasOwn(this._config.entities || {}, role)
      && ["supply", "return", "flow"].some((key) => Object.hasOwn(this._config.entities || {}, key))) return undefined;
    const fallbackRole = `${role}_fallback`;
    const fallback = this._e[fallbackRole];
    const overrides = this._config.entities || {};
    // Een expliciete bron blijft leidend, tenzij ook een fallback is opgegeven.
    if (!fallback || (Object.hasOwn(overrides, role) && !Object.hasOwn(overrides, fallbackRole))) return id;
    return Number.isFinite(parseFloat(this._hass?.states[id]?.state)) ? id : fallback;
  }
  _infoEntityId(role) {
    return this._entityId(role === "thermostat" && !this._e.thermostat ? "indoor_temperature" : role);
  }
  _st(k) { return this._hass?.states[this._entityId(k)]; }
  _num(k) { const s = this._st(k); if (!s) return NaN; const v = parseFloat(s.state); return Number.isFinite(v) ? v : NaN; }
  _on(k) { const s = this._st(k); if (!s) return false; return !["off", "0", "0.0", "false", "unavailable", "unknown", "none", ""].includes(String(s.state).toLowerCase()); }
  _esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  _fmt(v, d = 0) { return Number.isFinite(v) ? v.toFixed(d).replace(".", ",") : "–"; }
  _unit(k, fb = "") { const s = this._st(k); return (s && s.attributes.unit_of_measurement) || fb; }
  // Naam van de entiteit zonder de apparaatnaam ervoor: de naam van de pomp staat al boven de kaart
  _entityName(k, fb) {
    const s = this._hass.states[this._infoEntityId(k)];
    if (!s) return fb;
    return (this._hass.formatEntityName ? this._hass.formatEntityName(s, { type: "entity" }) : s.attributes.friendly_name) || fb;
  }
  // Aurora I/II (Modbus en Tuya) meldt de ventilator als frequentie in Hz, Aurora III als toerental in RPM.
  // De kaart toont de gemeten eenheid. Toerental uit de beschrijving van parameter P66: RPM = Hz × 15.
  _fanSpeed(withRpm = false) {
    const v = this._num("fan_hz"), unit = this._unit("fan_hz", "RPM");
    if (!Number.isFinite(v)) return "–";
    const rpm = withRpm && v > 0 && /^hz$/i.test(unit) ? ` (${this._fmt(v * 15, 0)} RPM)` : "";
    return `${this._fmt(v, 0)} ${unit}${rpm}`;
  }
  // Tuya noemt de eenheid "Pulse-steps", de andere drivers "steps". Het is dezelfde waarde.
  _steps(k) {
    const v = this._num(k), unit = this._unit(k, "steps");
    return Number.isFinite(v) ? `${this._fmt(v, 0)} ${/steps/i.test(unit) ? "steps" : unit}` : "–";
  }
  _resolveEntities() {
    const hass = this._hass;
    const overrides = this._config.entities || {};
    if (!hass.callWS || Object.keys(this._defaults).every((role) => Object.hasOwn(overrides, role))) return;
    const previousLookup = this._entityLookup;
    if (previousLookup && previousLookup.entities === hass.entities && previousLookup.devices === hass.devices) return;

    const lookup = { entities: hass.entities, devices: hass.devices };
    this._entityLookup = lookup;
    lookup.promise = hass.callWS({ type: "config/entity_registry/list" }).then((registry) => {
      if (this._entityLookup !== lookup) return;
      const driver = this._config.driver ?? "modbus";
      const pumps = adlarPumps(registry, hass.devices || {}).filter((pump) => pump.driver === driver);
      if (!pumps.length && !this._pumpKey) return;

      const pump = this._pumpKey ? pumps.find(({ key }) => key === this._pumpKey) : this._matchPump(pumps, overrides);
      if (pump) this._pumpKey = pump.key;
      const entities = Object.fromEntries(Object.keys(this._defaults).map(
        (role) => [role, pump?.entities[role] ?? null],
      ));
      Object.assign(entities, overrides);
      if (Object.entries(entities).every(([role, id]) => id === this._e[role])) return;
      this._e = entities;
      if (this._root) {
        this._render();
        this._update();
      }
    }).catch(() => { /* Gebruik de huidige koppelingen als het register onbereikbaar is. */ });
  }
  _matchPump(pumps, overrides) {
    // De aanvoer, retour en apparaatbediening identificeren de bedoelde pomp, ook bij meerdere van hetzelfde type.
    const identityRoles = ["supply", "return", "mode", "power_switch", "online"];
    const matching = (ids) => pumps.filter((pump) => identityRoles.some(
      (role) => ids[role] && pump.entities[role] === ids[role],
    ));
    const explicitlyMatched = matching(overrides);
    if (explicitlyMatched.length) return explicitlyMatched.length === 1 ? explicitlyMatched[0] : null;
    if (pumps.length === 1) return pumps[0];
    const defaultMatched = matching(this._defaults);
    return defaultMatched.length === 1 ? defaultMatched[0] : null;
  }
  _indoorTemperature() {
    return this._e.thermostat
      ? parseFloat(this._st("thermostat")?.attributes.current_temperature)
      : this._num("indoor_temperature");
  }
  _more(k) {
    const entityId = this._infoEntityId(k); if (!this._hass?.states[entityId]) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  // Zonder entiteit (zoals ΔT bij een oudere integratie) is er niets om te openen
  _markLinks() {
    this._root.querySelectorAll("[data-k]").forEach((el) => el.classList.toggle("nolink", !this._hass.states[this._infoEntityId(el.dataset.k)]));
  }
  _modeText(mode) { return this._profile.modes[mode] ?? (["", "unavailable", "unknown"].includes(mode) ? "–" : mode); }
  _workMode() {
    const state = this._st("work_mode")?.state;
    if (state === undefined) return null;
    return this._profile.workModes?.[state] ?? ADLAR_WORK_MODES[state.toLowerCase()] ?? this._text("work_mode", null);
  }
  // Weergave zoals Home Assistant die geeft (vertaalde keuzes), of `empty` zonder bruikbare waarde
  _text(k, empty = "–") {
    const s = this._st(k);
    if (!s || ["unavailable", "unknown", ""].includes(String(s.state))) return empty;
    return this._hass.formatEntityState ? this._hass.formatEntityState(s) : String(s.state);
  }
  // P116: bij regeling op de inlaat geldt het doel voor de retour. Zonder deze keuze (Tuya, Aurora III, oudere
  // integratie) weet de kaart niet voor welke van de twee het doel geldt.
  _setpointLabel() {
    return { inlet: "Doel retour", outlet: "Doel aanvoer" }[this._st("water_control")?.state] ?? "Doel water";
  }
  // Lange tekst staat in het attribuut `value`, omdat een toestand hooguit 255 tekens mag zijn
  _json(k) {
    const s = this._st(k);
    try { return JSON.parse(s.attributes.value ?? s.state); } catch { return null; }
  }
  // Meetwaarden en afgeleiden, voor beide kaarten hetzelfde
  _live() {
    const sup = this._num("supply"), ret = this._num("return"), flow = this._num("flow"), dt = sup - ret;
    const compHz = this._num("comp_hz"), fanHz = this._num("fan_hz");
    const pw = this._num("power") * (/^kw$/i.test(this._unit("power")) ? 1000 : 1);
    const comp = Number.isFinite(compHz) ? compHz > 0 : this._on("compressor");
    const fan = Number.isFinite(fanHz) ? fanHz > 0 : comp;
    const flowing = Number.isFinite(flow) ? flow > 0.5 : comp;
    const defrost = this._on("defrost"), online = this._on("online");
    const faultVal = this._num("fault"), fault = Number.isFinite(faultVal) ? faultVal !== 0 : this._on("fault");
    const mode = this._st("mode")?.state ?? "";
    const cooling = this._profile.cooling.includes(mode);
    const night = this._e.night ? this._on("night") : false;
    // Zonder sensor: warmte = debiet (L/min) / 60 × 4,186 kJ/kgK × ΔT  → kW. Bij stilstand en ontdooien geeft de
    // warmtepomp niets af, ook als er nog water stroomt.
    const idle = defrost || compHz === 0 || (!Number.isFinite(compHz) && this._st("compressor")?.state === "off");
    const heatCalc = Number.isFinite(flow) && Number.isFinite(dt) && flowing ? (flow / 60) * 4.186 * Math.abs(dt) : NaN;
    // Boven 40 kW is een meting fout gelezen; de integratie laat haar sensor dan ook leeg
    const heatOwn = idle ? 0 : heatCalc <= 40 ? heatCalc : NaN;
    const heatExt = this._num("heat") * (/^w$/i.test(this._unit("heat")) ? 0.001 : 1);
    const heat = Number.isFinite(heatExt) ? heatExt : heatOwn;
    const cop = this._e.cop ? this._num("cop") : comp && Number.isFinite(heat) && pw > 150 ? heat / (pw / 1000) : NaN;

    const status = { txt: "Stand-by", cls: "" };
    if (this._e.online && !online) status.txt = this._st("online") ? "Geen verbinding" : "Geen gegevens";
    else if (!this._on("power_switch") && this._st("power_switch")) status.txt = "Uit";
    else if (fault) Object.assign(status, { txt: `Storing (${this._fmt(faultVal, 0)})`, cls: "fault" });
    else if (defrost) Object.assign(status, { txt: "Ontdooien", cls: "defrost" });
    else if (comp && cooling) Object.assign(status, { txt: `Koelen · ${this._fmt(compHz, 0)} Hz`, cls: "cool" });
    else if (comp) Object.assign(status, { txt: `Verwarmen · ${this._fmt(compHz, 0)} Hz${night ? " · nacht" : ""}`, cls: "heat" });
    else if (flowing) status.txt = "Circulatie (compressor uit)";
    return { sup, ret, dt, flow, compHz, fanHz, pw, comp, fan, flowing, defrost, online, faultVal, fault, mode, cooling, night, heat, cop, status };
  }
}

/* Adlar Heatpump-kaart (MIT). Gebaseerd op B0bWa/warmtepomp-cards en
 * AMensink/warmtepomp-cards. Zie LICENSE.
 */
class AdlarHeatpumpCard extends AdlarBaseCard {
  static configDefaults = { buffer_liters: 0, buffer_type: "auto", emitters: "radiator", thermostat_label: "Thermostaat", pump_label: "CV-pomp" };
  getCardSize() { return 10; }
  getGridOptions() { return { columns: "full", rows: "auto", min_columns: 6 }; }
  set hass(hass) {
    this._hass = hass;
    this._resolveEntities();
    // buffervat en afgiftesysteem kunnen uit de integratie komen: bij een andere waarde opnieuw tekenen
    if (!this._root || this._layout() !== this._drawn) this._render();
    this._update();
  }
  // inhoud buffervat: entiteit van de integratie, anders buffer_liters uit de YAML
  _liters() {
    const v = this._num("buffer_volume");
    return Number.isFinite(v) ? v : Number(this._config.buffer_liters) || 0;
  }
  // afgiftesysteem: entiteit van de integratie (bij Automatisch het type dat de regeling gebruikt), anders emitters
  _isFloor() {
    const s = this._st("emitter_system"), v = s ? String(s.state) : "";
    if (v === "Vloerverwarming") return true;
    if (v === "Radiatoren") return false;
    const adv = this._st("advice"), t = adv ? adv.attributes.emitter_type : undefined;
    if (v && (t === "floor" || t === "radiator")) return t === "floor";
    return this._config.emitters === "floor";
  }
  _layout() { return `${this._liters()}|${this._isFloor()}`; }

  _room() {
    const temperature = this._indoorTemperature();
    return Number.isFinite(temperature) ? temperature : 20;
  }
  // blauw alleen onder de gemeten kamertemperatuur (thermostaat), daarboven warm oplopend naar rood
  _col(t) { const c = this._rgb(t); return c ? `rgb(${c.join(",")})` : "rgb(130,135,140)"; }
  _rgb(t) {
    if (!Number.isFinite(t)) return null;
    const R = this._room();
    const S = t < R
      ? [[R - 10, [59, 130, 246]], [R, [110, 175, 245]]]
      : [[R, [245, 200, 90]], [Math.max(R + 6, 33), [245, 165, 60]], [Math.max(R + 12, 42), [245, 110, 40]], [Math.max(R + 20, 55), [215, 40, 40]]];
    if (t <= S[0][0]) return S[0][1];
    for (let i = 1; i < S.length; i++) if (t <= S[i][0]) {
      const [a, c0] = S[i - 1], [b, c1] = S[i];
      return this._mix(c0, c1, (t - a) / (b - a));
    }
    return S[S.length - 1][1];
  }
  _mix(a, b, f) { return a.map((c, j) => Math.round(c + (b[j] - c) * f)); }
  // aanvoer en retour: absolute kleur, bij verwarmen uit elkaar getrokken naar ΔT (6 K = vol contrast),
  // zodat het verschil zichtbaar is; bij ΔT ≈ 0 blijven ze gelijk
  _pair(sup, ret) {
    const cs = this._rgb(sup), cr = this._rgb(ret), grey = "rgb(130,135,140)";
    if (!cs || !cr) return { s: cs ? `rgb(${cs})` : grey, r: cr ? `rgb(${cr})` : grey, m: cs ? `rgb(${cs})` : grey };
    const f = Math.min(1, Math.abs(sup - ret) / 6);
    const heating = sup >= this._room() && sup >= ret;
    const s2 = heating ? this._mix(cs, [215, 55, 40], 0.55 * f) : cs;
    const r2 = heating ? this._mix(cr, [240, 195, 70], 0.65 * f) : cr;
    return { s: `rgb(${s2})`, r: `rgb(${r2})`, m: `rgb(${this._mix(s2, r2, 0.5)})` };
  }
  // circulatiepomp in Wilo-stijl: motorkop met led, ronde pompbehuizing met draaiende waaier
  _pump(id, cx, cy, r, k) {
    const blades = [0, 120, 240].map((a) => `<ellipse cx="${cx}" cy="${cy - r * 0.5}" rx="${r * 0.22}" ry="${r * 0.46}" transform="rotate(${a} ${cx} ${cy})"/>`).join("");
    return `<g class="click" data-k="${k}">
      <rect class="pumphead" x="${cx - r * 0.75}" y="${cy + r * 0.85}" width="${r * 1.5}" height="${r * 1.45}" rx="3"/>
      <rect class="pumpled" id="${id}-led" x="${cx - r * 0.35}" y="${cy + r * 1.1}" width="${r * 0.7}" height="${r * 0.32}" rx="1"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" class="pumpbody" id="${id}-body"/>
      <g id="${id}" class="impeller" style="transform-origin:${cx}px ${cy}px;transform-box:view-box">${blades}</g>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.2}" class="pumphub"/>
    </g>`;
  }

  _render() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    // buffer_liters 0 = geen buffervat (zoals de Homey-instelling "Buffervat"); > 0 = staand buffervat.
    // buffer_type "open" tekent in plaats daarvan een open verdeler.
    const liters = this._liters();
    this._drawn = this._layout();
    const open = this._config.buffer_type === "open";
    const tank = !open && liters > 0;
    this._sep = open || tank;   // hydraulisch gescheiden: eigen cv-pomp aan de afgiftekant
    const vessel = tank ? 'x="440" y="70" width="52" height="330" rx="26" ry="13"' : 'x="440" y="70" width="52" height="330" rx="12"';
    const floor = this._isFloor();
    const emitterLabel = this._esc(this._config.emitter_label || (floor ? "Vloerverwarming" : "Radiatoren"));
    const L = (k, x, y, lbl, id, anchor = "start") =>
      `<g class="click" data-k="${k}"><title data-entity-label="${k}">${lbl}</title><text class="lbl" id="${id}-l" x="${x}" y="${y}" text-anchor="${anchor}">${lbl}</text><text class="val" x="${x}" y="${y + 17}" id="${id}" text-anchor="${anchor}">–</text></g>`;
    this._root.innerHTML = `
<style>
  :host{display:block}
  ha-card{padding:12px 12px 14px;overflow:hidden}
  .head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px 6px}
  .title{font-size:1.15rem;font-weight:600;color:var(--primary-text-color)}
  .status{font-size:.85rem;padding:4px 10px;border-radius:999px;background:var(--secondary-background-color,rgba(127,127,127,.15));color:var(--primary-text-color);white-space:nowrap}
  .status.heat{background:rgba(245,110,40,.18);color:rgb(230,100,30)}
  .status.cool{background:rgba(59,130,246,.16);color:rgb(59,130,246)}
  .status.defrost{background:rgba(59,130,246,.16);color:rgb(59,130,246)}
  .status.fault{background:rgba(220,40,40,.2);color:rgb(210,45,45)}
  svg{width:100%;height:auto;display:block}
  .outside{fill:rgba(90,165,240,.07)}
  .wall{fill:var(--secondary-background-color,#eee);stroke:var(--divider-color,#ccc)}
  .hatch{stroke:var(--divider-color,#bbb);stroke-width:1.5}
  .housing{fill:var(--card-background-color,#fff);stroke:var(--secondary-text-color,#999);stroke-width:2.5;transition:stroke .6s}
  .ref{stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:.35}
  .refflow{stroke-dasharray:3 10;opacity:0}
  .comp-on .ref{opacity:.6}
  .comp-on .refflow{opacity:1;animation:dash 1.6s linear infinite}
  .eevmark{stroke:var(--secondary-text-color,#888);stroke-width:2;stroke-linecap:round}
  .st-heat .housing{stroke:rgb(240,130,50);stroke-width:3.5}
  .st-cool .housing,.st-defrost .housing{stroke:rgb(70,140,240);stroke-width:3.5}
  .st-fault .housing{stroke:rgb(215,45,45);stroke-width:3.5}
  .grille{fill:none;stroke:var(--divider-color,#ccc);stroke-width:1.5}
  .blade{fill:var(--secondary-text-color,#888)}
  .hub{fill:var(--primary-text-color,#444)}
  .comp{fill:var(--secondary-text-color,#888)}
  .led{fill:#777}
  .phe{fill:var(--secondary-background-color,#eee);stroke:var(--secondary-text-color,#999);stroke-width:1.5}
  .lbl{fill:var(--secondary-text-color,#777);font-size:11px;font-family:var(--paper-font-body1_-_font-family,sans-serif)}
  .val{fill:var(--primary-text-color,#222);font-size:15px;font-weight:600;font-family:var(--paper-font-body1_-_font-family,sans-serif)}
  .zone{fill:var(--secondary-text-color,#999);font-size:10px;letter-spacing:.12em;font-family:var(--paper-font-body1_-_font-family,sans-serif)}
  .click{cursor:pointer}
  .nolink{cursor:default!important}
  .click:hover .val{text-decoration:underline}
  .pipe{fill:none;stroke-width:8;stroke-linecap:round;stroke-linejoin:round;opacity:.45}
  .flow{fill:none;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:2 12;opacity:0}
  .shell{fill:none;stroke:var(--secondary-text-color,#888);stroke-width:2.5}
  .big{font-size:18px;font-weight:700;fill:#fff;paint-order:stroke;stroke:rgba(0,0,0,.25);stroke-width:2px}
  .sub{font-size:10px;fill:rgba(255,255,255,.95);paint-order:stroke;stroke:rgba(0,0,0,.25);stroke-width:1px}
  .rad{stroke:var(--card-background-color,#fff);stroke-width:2}
  .air{fill:none;stroke:rgba(80,150,250,.8);stroke-width:2.5;stroke-dasharray:6 8;stroke-linecap:round;opacity:0}
  .snow{opacity:0}
  .manifold{fill:var(--secondary-background-color,#eee);stroke:var(--secondary-text-color,#888);stroke-width:2}
  .mstub{stroke:var(--secondary-text-color,#888);stroke-width:2;stroke-linecap:round}
  .jacket{fill:none;stroke:var(--divider-color,#bbb);stroke-width:1.5;stroke-dasharray:3 3}
  .floorbox{fill:var(--secondary-background-color,#eee);stroke:var(--divider-color,#ccc);stroke-width:1.5}
  .tankleg{fill:none;stroke:var(--secondary-text-color,#888);stroke-width:3;stroke-linecap:round}
  #fan{transform-origin:120px 203px;transform-box:view-box}
  .floorpipe{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
  .fan-on #fan{animation:spin 4s linear infinite}
  .fan-on .air{opacity:1;animation:dash 1s linear infinite}
  .flow-on .flow.pri{opacity:1;animation:dash var(--flow-s,1.2s) linear infinite}
  .sec-on .flow.sec{opacity:1;animation:dash 1.3s linear infinite}
  .comp-on #comp{animation:hum .18s ease-in-out infinite alternate}
  .comp-on .led{fill:rgb(60,200,90)}
  .defrost .snow{opacity:1;animation:pulse 2s ease-in-out infinite}
  .buf{transition:fill 1.2s ease}
  .pumpbody{fill:var(--card-background-color,#fff);stroke:var(--secondary-text-color,#888);stroke-width:2.5;transition:stroke .4s}
  .sec-on #cvpump-body{stroke:rgb(60,200,90)}
  .pumphead{fill:var(--secondary-background-color,#e5e5e5);stroke:var(--secondary-text-color,#888);stroke-width:1.5}
  .pumpled{fill:#777}
  .sec-on #cvpump-led{fill:rgb(60,200,90)}
  .impeller{fill:var(--primary-color,#03a9f4);opacity:.85}
  .pumphub{fill:var(--secondary-text-color,#888)}
  .sec-on #cvpump{animation:spin .8s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes dash{to{stroke-dashoffset:-28}}
  @keyframes hum{from{transform:translate(0,0)}to{transform:translate(.8px,-.6px)}}
  @keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}
  @keyframes wave{0%{transform:translateY(0);opacity:0}30%{opacity:.8}100%{transform:translateY(-16px);opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}
  .chips{display:flex;flex-wrap:wrap;gap:6px;padding:6px 4px 0}
  .chip{display:flex;align-items:center;gap:6px;font-size:.8rem;padding:4px 10px;border-radius:999px;background:var(--secondary-background-color,rgba(127,127,127,.12));color:var(--secondary-text-color);cursor:pointer;user-select:none}
  .chip .dot{width:8px;height:8px;border-radius:50%;background:rgba(127,127,127,.5)}
  .chip.on{color:var(--primary-text-color)}
  .chip.on .dot{background:rgb(60,200,90);box-shadow:0 0 6px rgb(60,200,90)}
  .chip.warn.on .dot{background:rgb(220,40,40);box-shadow:0 0 6px rgb(220,40,40)}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin:10px 4px 0;padding-top:10px;border-top:1px solid var(--divider-color,rgba(127,127,127,.25))}
  .stat{background:var(--secondary-background-color,rgba(127,127,127,.1));border-radius:12px;padding:8px 10px;cursor:pointer}
  .stat .k{font-size:.75rem;color:var(--secondary-text-color);overflow-wrap:anywhere}
  .stat .v{font-size:1.05rem;font-weight:600;color:var(--primary-text-color);margin-top:2px}
  .chip.warm.on .dot{background:rgb(245,130,40);box-shadow:0 0 6px rgb(245,130,40)}
  .chip.night.on .dot{background:rgb(120,110,230);box-shadow:0 0 6px rgb(120,110,230)}
  .cvflame{opacity:0}
  .boiler-on .cvflame{opacity:1;animation:pulse 1.4s ease-in-out infinite}
  .cvlbl{opacity:.55}
  .boiler-on .cvlbl{opacity:1}
</style>
<ha-card>
  <div class="head"><div class="title">${this._config.title}</div><div class="status" id="status">–</div></div>
  <svg id="svg" viewBox="0 0 640 440" role="img" aria-label="Warmtepomp">
    <defs>
      <clipPath id="hpm-buf"><rect ${vessel}/></clipPath>
      <linearGradient id="hpm-bufg" x1="0" y1="0" x2="0" y2="1"><stop id="b-top" offset="0"/><stop id="b-bot" offset="1"/></linearGradient>
      <linearGradient id="hpm-shine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff" stop-opacity=".25"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>
    <rect class="outside" x="0" y="0" width="392" height="440" rx="10"/>
    <text class="zone" x="12" y="18">BUITEN</text>
    <rect class="wall" x="392" y="0" width="20" height="440"/>
    ${Array.from({ length: 23 }, (_, i) => `<line class="hatch" x1="392" y1="${i * 20}" x2="412" y2="${i * 20 + 13}"/>`).join("")}

    <!-- monoblock (buitenunit), het hoofddeel van de kaart -->
    <rect class="housing" x="20" y="78" width="340" height="250" rx="14"/>
    <rect x="40" y="328" width="20" height="14" class="comp"/><rect x="320" y="328" width="20" height="14" class="comp"/>
    <circle class="grille" cx="120" cy="203" r="70"/><circle class="grille" cx="120" cy="203" r="52"/><circle class="grille" cx="120" cy="203" r="32"/>
    <line class="grille" x1="50" y1="203" x2="190" y2="203"/><line class="grille" x1="120" y1="133" x2="120" y2="273"/>
    <g id="fan">${[0, 120, 240].map((a) => `<path class="blade" transform="rotate(${a} 120 203)" d="M120 203 C 125 166, 155 153, 167 168 C 157 187, 138 198, 120 203 Z"/>`).join("")}<circle class="hub" cx="120" cy="203" r="9"/></g>
    <path class="air" d="M19 140 C 10 140, 10 126, 3 119"/><path class="air" d="M19 266 C 10 266, 10 280, 3 287"/>
    <g id="comp"><rect class="comp" x="250" y="112" width="56" height="108" rx="24"/><rect class="comp" x="261" y="99" width="34" height="16" rx="6"/><circle class="led" cx="278" cy="202" r="6"/></g>
    <!-- koudemiddelkring: persgas (heet) compressor → warmtewisselaar, vloeistof via expansieventiel
         naar de verdamper, zuiggas (koud) terug naar de compressor -->
    <path class="ref" d="M250 140 H 232 V 262 H 252" fill="none" stroke="rgb(215,55,45)"/>
    <path class="ref refflow" d="M250 140 H 232 V 262 H 252" fill="none" stroke="rgb(215,55,45)"/>
    <path class="ref" d="M278 308 V 316 H 120 V 273" fill="none" stroke="rgb(240,165,60)"/>
    <path class="ref refflow" d="M278 308 V 316 H 120 V 273" fill="none" stroke="rgb(240,165,60)"/>
    <path class="ref" d="M120 133 V 90 H 278 V 99" fill="none" stroke="rgb(70,140,240)"/>
    <path class="ref refflow" d="M120 133 V 90 H 278 V 99" fill="none" stroke="rgb(70,140,240)"/>
    <path class="eevmark" d="M192 309 L 204 323 M192 323 L 204 309" fill="none"/>
    <rect class="phe" x="252" y="236" width="52" height="72" rx="5"/>
    ${[0, 1, 2, 3, 4].map((i) => `<line class="grille" x1="258" y1="${247 + i * 13}" x2="298" y2="${247 + i * 13}"/>`).join("")}
    <g class="snow" transform="translate(120 203)"><path d="M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7" fill="none" stroke="rgb(80,150,250)" stroke-width="3" stroke-linecap="round"/></g>
    ${L("ambient", 20, 40, "Buitenlucht", "v-amb")}
    ${L("coil", 135, 40, "Verdamper", "v-coil")}
    ${L("exhaust", 250, 40, "Persgas", "v-exh")}
    ${L("suction", 20, 362, "Zuiggas", "v-suc")}
    ${L("hp_sat", 115, 362, "Condensatie", "v-hps")}
    ${L("eev", 210, 362, "Exp.ventiel", "v-eev")}
    ${L("comp_hz", 305, 362, "Compressor", "v-comp")}
    ${L("flow", 20, 402, "Debiet", "v-flow")}
    ${L("setpoint", 115, 402, "Doel water", "v-set")}
    ${L("fan_hz", 210, 402, "Ventilator", "v-fan")}

    <!-- primair: buitenunit naar buffervat/open verdeler, of zonder vat rechtstreeks naar de afgifte -->
    <path class="pipe" id="p-sup" d="M304 250 H 422 V 96 H ${this._sep ? 440 : 466}"/>
    <path class="flow pri" id="f-sup" d="M304 250 H 422 V 96 H ${this._sep ? 440 : 466}"/>
    <path class="pipe" id="p-ret" d="M${this._sep ? 440 : 466} 384 H 432 V 290 H 304"/>
    <path class="flow pri" id="f-ret" d="M${this._sep ? 440 : 466} 384 H 432 V 290 H 304"/>

    ${this._sep ? `<g class="click" data-k="supply">
      <g clip-path="url(#hpm-buf)"><rect class="buf" x="440" y="70" width="52" height="330" fill="url(#hpm-bufg)" stroke="none"/><rect x="440" y="70" width="52" height="330" fill="url(#hpm-shine)" stroke="none"/></g>
      <rect class="shell" ${vessel}/>
      ${tank ? `<rect class="jacket" x="435" y="65" width="62" height="340" rx="31" ry="16"/>
      <line class="tankleg" x1="450" y1="404" x2="450" y2="410"/><line class="tankleg" x1="482" y1="404" x2="482" y2="410"/>` : ""}
      <text class="big" x="466" y="224" text-anchor="middle" id="v-buf">–</text>
      <text class="sub" x="466" y="240" text-anchor="middle">${this._esc(tank ? liters : this._config.buffer_liters || "")}${tank || this._config.buffer_liters ? " L" : ""}</text>
      ${tank
        ? `<text class="sub" x="466" y="253" text-anchor="middle">buffervat</text>`
        : `<text class="sub" x="466" y="253" text-anchor="middle">open</text>
      <text class="sub" x="466" y="266" text-anchor="middle">verdeler</text>`}
    </g>
    ${this._e.boiler ? `<g class="click" data-k="boiler" transform="translate(116 34)">
      <path class="cvflame" d="M350 296 C 360 306, 362 316, 356 324 C 352 330, 344 330, 342 322 C 340 314, 346 310, 345 302 C 349 306, 349 310, 352 312 C 353 306, 352 300, 350 296 Z" fill="rgb(245,130,40)" stroke="rgba(0,0,0,.25)" stroke-width="1"/>
      <text class="sub cvlbl" x="350" y="342" text-anchor="middle">CV-ketel</text>
    </g>` : ""}` : ""}
    ${L("supply", 430, 14, "Aanvoer", "v-sup")}
    ${L("return", 500, 14, "Retour", "v-ret")}
    ${L("dt", 570, 14, "ΔT", "v-dt")}

    <!-- secundair: één kolom afgifte (radiatoren of vloerverwarming) -->
    <path class="pipe" id="p-a" d="M${this._sep ? 492 : 466} 96 H 602 V 130"/>
    <path class="flow sec" id="f-a" d="M${this._sep ? 492 : 466} 96 H 602 V 130"/>
    <path class="pipe" id="p-b" d="M602 130 V 350"/>
    <path class="flow sec" id="f-b" d="M602 130 V 350"/>
    <path class="pipe" id="p-c" d="M602 350 V 384 H ${this._sep ? 492 : 466}"/>
    <path class="flow sec" id="f-c" d="M602 350 V 384 H ${this._sep ? 492 : 466}"/>
    ${this._sep ? `${this._pump("cvpump", 525, 96, 13, "thermostat")}
    <text class="lbl" x="508" y="74" text-anchor="start">${this._esc(this._config.pump_label)}</text>` : ""}
    <g>
      ${floor
        ? `<rect class="floorbox" x="570" y="136" width="64" height="216" rx="6"/>
      <path class="floorpipe radcol" d="M578 146 ${Array.from({ length: 10 }, (_, r) => `H ${r % 2 ? 578 : 626} v 20`).join(" ")} H 578"/>`
        : Array.from({ length: 4 }, (_, f) => `<rect class="rad radcol" x="${579 + f * 13}" y="140" width="9" height="200" rx="4"/>`).join("")}
      <text class="lbl" x="634" y="74" text-anchor="end">${emitterLabel}</text>
    </g>
    ${L("thermostat", 520, 412, this._esc(this._config.thermostat_label), "v-emos")}
  </svg>
  <div class="chips">
    <div class="chip" data-k="comp_hz" id="c-comp"><span class="dot"></span>Compressor</div>
    <div class="chip" data-k="fan_hz" id="c-fan"><span class="dot"></span>Ventilator</div>
    <div class="chip" data-k="flow" id="c-flow"><span class="dot"></span>Circulatie WP</div>
    ${this._sep ? `<div class="chip" data-k="thermostat" id="c-cv"><span class="dot"></span>Circulatiepomp</div>` : ""}
    <div class="chip" data-k="defrost" id="c-def"><span class="dot"></span>Ontdooien</div>
    ${this._e.oil_return ? `<div class="chip" data-k="oil_return" id="c-oil"><span class="dot"></span>Olieretour</div>` : ""}
    <div class="chip" data-k="online" id="c-on"><span class="dot"></span>Online</div>
    <div class="chip warn" data-k="fault" id="c-fault"><span class="dot"></span>Storing</div>
    ${this._e.night ? `<div class="chip night" data-k="night" id="c-night"><span class="dot"></span>Nachtstand</div>` : ""}
    ${this._e.boiler ? `<div class="chip warm" data-k="boiler" id="c-boiler"><span class="dot"></span>CV-ketel</div>` : ""}
    ${this._e.health ? `<div class="chip warn" data-k="health" id="c-health"><span class="dot"></span>Gezondheid</div>` : ""}
  </div>
  <div class="grid">
    <div class="stat" data-k="power"><div class="k" data-entity-label="power">Elektrisch</div><div class="v" id="s-pw">–</div></div>
    <div class="stat" data-k="heat"><div class="k" data-entity-label="heat">Warmte-afgifte</div><div class="v" id="s-heat">–</div></div>
    <div class="stat" data-k="${this._e.cop ? "cop" : "power"}"><div class="k" data-entity-label="cop">COP (actueel)</div><div class="v" id="s-cop">–</div></div>
    ${this._entityId("energy_today") ? `<div class="stat" data-k="energy_today"><div class="k" data-entity-label="energy_today">Vandaag</div><div class="v" id="s-today">–</div></div>` : ""}
    <div class="stat" data-k="mode"><div class="k" data-entity-label="mode">Modus</div><div class="v" id="s-mode">–</div></div>
    <div class="stat" data-k="curve"><div class="k">Werkstand · stooklijn</div><div class="v" id="s-curve">–</div></div>
    ${this._e.water_control ? `<div class="stat" data-k="water_control"><div class="k" data-entity-label="water_control">Waterregeling</div><div class="v" id="s-water">–</div></div>` : ""}
    ${this._e.cop_today ? `<div class="stat" data-k="cop_today"><div class="k" data-entity-label="cop_today">COP vandaag</div><div class="v" id="s-copday">–</div></div>` : ""}
    ${this._e.cop_24h ? `<div class="stat" data-k="cop_24h"><div class="k" data-entity-label="cop_24h">Gemiddelde COP (dag)</div><div class="v" id="s-cop24">–</div></div>` : ""}
    ${this._e.advice ? `<div class="stat" data-k="advice"><div class="k" data-entity-label="advice">Advies aanvoer</div><div class="v" id="s-adv">–</div></div>` : ""}
  </div>
</ha-card>`;
    this._root.querySelectorAll("[data-k]").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation(); this._more(el.dataset.k);
    }));
    this._entityLabels = Array.from(this._root.querySelectorAll("[data-entity-label]"), (element) => ({
      element, key: element.dataset.entityLabel, fallback: element.textContent,
    }));
    this._$ = (id) => this._root.getElementById(id);
  }

  _update() {
    if (!this._hass || !this._root) return;
    for (const { element, key, fallback } of this._entityLabels) {
      const name = this._entityName(key, fallback);
      if (element.textContent !== name) element.textContent = name;
    }
    this._markLinks();
    const $ = this._$, svg = $("svg");
    const set = (id, t) => { const el = $(id); if (el && el.textContent !== t) el.textContent = t; };
    const live = this._live();
    const { sup, ret, dt, flow, compHz, fanHz, pw, comp, fan, flowing, defrost, online, fault, mode, cooling, heat, cop, night } = live;

    // cv-pomp: aan zolang de thermostaat vraagt (hvac_action heating/cooling)
    const th = this._st("thermostat");
    const act = th ? String(th.attributes.hvac_action || "").toLowerCase() : "";
    // zonder hvac_action (niet elke thermostaat levert die) afleiden uit stand en temperaturen
    let cvOn = flowing;
    if (th && this._sep) {
      if (act) cvOn = act === "heating" || act === "cooling";
      else {
        const cur = parseFloat(th.attributes.current_temperature), tgt = parseFloat(th.attributes.temperature);
        const stateOn = !["off", "unavailable", "unknown"].includes(String(th.state).toLowerCase());
        cvOn = stateOn && (Number.isFinite(cur) && Number.isFinite(tgt) ? cur < tgt : flowing);
      }
    }

    svg.classList.toggle("comp-on", comp);
    svg.classList.toggle("fan-on", fan);
    svg.classList.toggle("flow-on", flowing);
    svg.classList.toggle("sec-on", cvOn);
    svg.classList.toggle("defrost", defrost);
    svg.classList.toggle("warm", cvOn && !cooling && Number.isFinite(sup) && sup >= 24);
    // rustig draaien: één omwenteling per 4 s, los van de werkelijke snelheid (die staat als waarde erbij)
    if (flowing) svg.style.setProperty("--flow-s", `${Math.max(0.5, Math.min(3, 14 / Math.max(flow || 10, 1))).toFixed(2)}s`);

    const pair = this._pair(sup, ret), cs = pair.s, cr = pair.r, mid = pair.m;
    for (const id of ["p-sup", "f-sup", "p-a", "f-a"]) $(id).style.stroke = cs;
    for (const id of ["p-b", "f-b"]) $(id).style.stroke = mid;
    for (const id of ["p-ret", "f-ret", "p-c", "f-c"]) $(id).style.stroke = cr;
    $("b-top").setAttribute("stop-color", cs); $("b-bot").setAttribute("stop-color", cr);
    this._root.querySelectorAll(".radcol").forEach((r) => { if (r.classList.contains("floorpipe")) r.style.stroke = mid; else r.style.fill = mid; });

    const T = (v) => (Number.isFinite(v) ? `${this._fmt(v, 0)} °C` : "–");
    set("v-buf", T(sup)); set("v-sup", T(sup)); set("v-ret", T(ret));
    set("v-flow", Number.isFinite(flow) ? `${this._fmt(flow, 1)} L/min` : "–");
    set("v-amb", T(this._num("ambient"))); set("v-coil", T(this._num("coil")));
    set("v-exh", T(this._num("exhaust"))); set("v-suc", T(this._num("suction")));
    set("v-hps", T(this._num("hp_sat")));
    set("v-eev", this._steps("eev"));
    set("v-comp", Number.isFinite(compHz) ? `${this._fmt(compHz, 0)} ${this._unit("comp_hz", "Hz")}` : comp ? "aan" : "uit");
    set("v-fan", Number.isFinite(fanHz) ? this._fanSpeed() : fan ? "aan" : "uit");
    const roomTemperature = this._indoorTemperature();
    const thermostatTarget = parseFloat(th?.attributes.temperature);
    let roomText = "–";
    if (Number.isFinite(roomTemperature)) {
      const current = this._fmt(roomTemperature, 1);
      roomText = Number.isFinite(thermostatTarget) ? `${current}° → ${this._fmt(thermostatTarget, 1)}°` : `${current} °C`;
    }
    set("v-emos", roomText);
    set("v-set", T(this._num("setpoint"))); set("v-set-l", this._setpointLabel());
    set("s-water", this._text("water_control"));
    set("v-dt", Number.isFinite(dt) ? `${this._fmt(dt, 1)} K` : "–");

    set("s-pw", Number.isFinite(pw) ? (pw >= 1000 ? `${this._fmt(pw / 1000, 2)} kW` : `${this._fmt(pw, 0)} W`) : "–");
    set("s-heat", Number.isFinite(heat) ? `${this._fmt(heat, 2)} kW` : "–");
    set("s-cop", Number.isFinite(cop) && cop < 12 ? this._fmt(cop, 1) : "–");
    set("s-today", `${this._fmt(this._num("energy_today"), 2)} kWh`);
    set("s-mode", this._modeText(mode));
    set("s-curve", [this._workMode(), this._text("curve", null)].filter(Boolean).join(" · ") || "–");
    set("s-copday", this._fmt(this._num("cop_today"), 2));
    set("s-cop24", this._fmt(this._num("cop_24h"), 2));
    set("s-adv", T(this._num("advice")));
    const boiler = this._e.boiler ? this._on("boiler") : false;
    const health = this._e.health ? this._on("health") : false;
    svg.classList.toggle("boiler-on", boiler);

    const chip = (id, on) => $(id) && $(id).classList.toggle("on", on);
    chip("c-comp", comp); chip("c-fan", fan); chip("c-flow", flowing); chip("c-cv", cvOn);
    chip("c-def", defrost); chip("c-oil", this._on("oil_return")); chip("c-on", online); chip("c-fault", fault);
    chip("c-night", night); chip("c-boiler", boiler); chip("c-health", health);

    const { txt, cls } = live.status;
    set("status", txt); $("status").className = `status ${cls}`;
    for (const c of ["heat", "cool", "defrost", "fault"]) svg.classList.toggle(`st-${c}`, cls === c);
  }
}
const ADLAR_CARD_TYPE = "adlar-heatpump-card";
if (!customElements.get(ADLAR_CARD_TYPE)) customElements.define(ADLAR_CARD_TYPE, AdlarHeatpumpCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === ADLAR_CARD_TYPE)) {
  window.customCards.push({
    type: ADLAR_CARD_TYPE,
    name: "Adlar Castra Heatpump",
    description: "Geanimeerde kaart voor Aurora I/II Modbus, Aurora I/II Tuya en Aurora III Modbus",
    documentationURL: "https://github.com/hhi/org.hhi.ha-adlar-heatpump-card",
  });
}

/* Processchema: kernwaarden, energiebalans en het schema van koudemiddel- en waterkring.
 * Overgezet uit het processchema van de Homey-app Adlar Castra Warmtepomp, van dezelfde maker.
 */
class AdlarHeatpumpSchemaCard extends AdlarBaseCard {
  getCardSize() { return 16; }
  getGridOptions() { return { columns: "full", rows: "auto", min_columns: 6 }; }
  set hass(hass) {
    this._hass = hass;
    this._resolveEntities();
    if (!this._root) this._render();
    this._update();
  }

  // ── Bouwstenen ──────────────────────────────────────────────────────────────
  // eerste regel: naam met toelichting; tweede regel: de waarde
  _tile(role, color, label, id, sub, extra = "") {
    return `<div class="tile click" data-k="${role}" style="--c:var(--${color})"><div class="line"><span class="k">${label}</span>${sub}</div><div class="line"><span class="big" id="${id}">–</span>${extra}</div></div>`;
  }
  _sub(role, id) { return `<span class="sub" data-k="${role}" id="${id}"></span>`; }
  _box(x, y, w, h, color, rx = 10) {
    return `<rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="stroke:var(--${color})"/>`;
  }
  _title(x, y, text, anchor = "middle") { return `<text class="ttl" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`; }
  _value(role, id, x, y, cls = "val", anchor = "middle") {
    return `<text class="${cls} click" data-k="${role}" id="${id}" x="${x}" y="${y}" text-anchor="${anchor}">–</text>`;
  }
  // meetpunt op een leiding: naam met waarde
  _tag(role, id, x, y, w, color, label) {
    return `<g class="click" data-k="${role}">${this._box(x, y, w, 40, color, 6)}<text class="lbl" x="${x + w / 2}" y="${y + 15}" text-anchor="middle">${label}</text><text class="val" id="${id}" x="${x + w / 2}" y="${y + 32}" text-anchor="middle">–</text></g>`;
  }
  _row(role, id, x1, x2, y, label) {
    return `<g class="click" data-k="${role}"><text class="row" id="${id}-l" x="${x1}" y="${y}">${label}</text><text class="row strong" id="${id}" x="${x2}" y="${y}" text-anchor="end">–</text></g>`;
  }
  _pipe(id, color, d, width = 5) { return `<path class="pipe" id="${id}" d="${d}" style="stroke:var(--${color});stroke-width:${width}"/>`; }
  _arrow(x, y, angle, color) {
    return `<path class="arrow" d="M-6 -6 L6 0 L-6 6 Z" transform="translate(${x} ${y}) rotate(${angle})" style="fill:var(--${color})"/>`;
  }

  _statusRows() {
    // De integratie kent deze sensor vanaf 0.4.0
    const oilReturn = this._e.oil_return ? [["oil_return", "Olieretour"]] : [];
    const rows = {
      modbus: [["backwater", "Circulatie"], ["antifreeze", "Vorstbeveiliging"], ["sterilization", "Sterilisatie"], ...oilReturn],
      tuya: [["backwater", "Retourwater"], ["work_mode", "Werkstand"], ["defrost_count", "Ontdooicycli (24 uur)"]],
      aurora3: [["backup_heater", "Bijverwarming geforceerd"], ["antifreeze", "Vorstbeveiliging"], ["sterilization", "Sterilisatie"], ...oilReturn],
    };
    return rows[this._config.driver ?? "modbus"];
  }

  _controlRows() {
    // De integratie kent de waterregeling vanaf 0.4.0, en alleen bij Aurora I/II via Modbus
    const waterControl = this._e.water_control ? [["water_control", "s-water", "Geregeld op"]] : [];
    return [
      ["thermostat", "s-room", "Binnen"], ["indoor_target", "s-roomt", "Gewenst binnen"], ...waterControl,
      ["setpoint", "s-set", "Doel water"], ["simulated_target", "s-sim", "Berekend doel"],
      ["building_c", "s-c", "Thermische massa"], ["building_ua", "s-ua", "Warmteverlies"],
      ["building_tau", "s-tau", "Tijdconstante"], ["building_model", "s-conf", "Zekerheid model"],
    ];
  }

  _render() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    const has = (role) => Object.hasOwn(this._profile.entities, role);
    const evi = has("econ_in"), pressures = has("high_pressure");
    const statusRows = this._statusRows(), rowHeight = statusRows.length > 3 ? 20 : 22;
    const controlRows = this._controlRows();
    this._root.innerHTML = `
<style>
  :host{display:block;
    --hot:#ef4444;--liquid:#f59e0b;--evi:#a855f7;--twophase:#14b8a6;--suction:#38bdf8;--supply:#f97316;--return:#3b82f6;
    --power:#eab308;--ok:#22c55e;--air:#0ea5e9;--room:#a855f7;--line:var(--divider-color,#cbd5e1);
    --fg:var(--primary-text-color,#1e293b);--muted:var(--secondary-text-color,#64748b);
    --surface:var(--card-background-color,#fff);--soft:var(--secondary-background-color,#f1f5f9)}
  ha-card{padding:12px;overflow:hidden;color:var(--fg)}
  .click{cursor:pointer}
  .nolink{cursor:default!important}
  .head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
  .title{font-size:1.2rem;font-weight:600}
  .pills{display:flex;flex-wrap:wrap;gap:6px}
  .pill{font-size:.82rem;padding:4px 10px;border-radius:999px;background:var(--soft);white-space:nowrap}
  .pill.heat{background:rgba(249,115,22,.2)}
  .pill.cool,.pill.defrost{background:rgba(59,130,246,.2)}
  .pill.fault{background:rgba(239,68,68,.25)}
  .top{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:8px;margin-bottom:8px}
  .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(max(130px,30%),1fr));gap:8px}
  .tile{position:relative;display:flex;flex-direction:column;justify-content:center;background:var(--soft);border-left:4px solid var(--c);border-radius:10px;padding:6px 10px 8px;min-width:0;overflow:hidden}
  .line{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:0 8px}
  .tile .k,.tile .sub{font-size:.75rem;color:var(--muted)}
  .tile .big{font-size:1.25rem;font-weight:700;overflow-wrap:anywhere}
  .bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--line)}
  .bar div{height:100%;width:0;background:var(--c);transition:width .6s}
  .balance{background:var(--soft);border-radius:10px;padding:6px 10px}
  .balance .k{font-size:.75rem;color:var(--muted);display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 12px;margin-bottom:4px}
  svg{display:block;width:100%;height:auto;font-family:var(--ha-font-family-body,var(--paper-font-body1_-_font-family,sans-serif))}
  .balance svg{max-height:100px}
  .scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;container-type:inline-size}
  /* Past in het venster: 345px is de kop van Home Assistant, de knoppenrij en alles in de kaart rond het schema */
  .scroll svg{max-height:max(420px,calc(100vh - 345px));max-height:max(420px,calc(100dvh - 345px))}
  /* Op een telefoon zou de tekst onleesbaar worden; daar schuif je het schema opzij */
  @container (max-width:699px){.scroll svg{min-width:900px}}
  text{fill:var(--fg)}
  .zone{fill:var(--soft);stroke:var(--line);stroke-width:1.2}
  .zonelbl{font-size:12px;font-weight:600;letter-spacing:.08em;fill:var(--muted)}
  .box{fill:var(--surface);stroke-width:1.8}
  .ttl{font-size:13px;font-weight:700}
  .lbl{font-size:11px;fill:var(--muted)}
  .val{font-size:14px;font-weight:700}
  .huge{font-size:24px;font-weight:700}
  .large{font-size:20px;font-weight:700}
  .row{font-size:12.5px;fill:var(--muted)}
  .row.strong{font-weight:700;fill:var(--fg)}
  .click:hover .val,.val.click:hover,.huge.click:hover,.click:hover .strong{text-decoration:underline}
  .pipe{fill:none;stroke-linecap:butt;stroke-linejoin:round;stroke-dasharray:14 8;opacity:.3}
  .arrow{stroke:none;opacity:.45}
  .ref-on .refrigerant .pipe,.water-on .water .pipe.used,.dhw-on .dhw .pipe{opacity:1;animation:dash 1.2s linear infinite}
  .ref-on .refrigerant .arrow,.water-on .water .arrow{opacity:1}
  .fan{transform-origin:120px 668px;transform-box:view-box}
  .fan-on .fan{animation:spin 3s linear infinite}
  .pumpwheel{transform-origin:898px 595px;transform-box:view-box}
  .water-on .pumpwheel{animation:spin 2s linear infinite}
  .legend{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:6px;font-size:.75rem;color:var(--muted)}
  .legend span::before{content:"";display:inline-block;width:16px;height:4px;border-radius:2px;background:var(--c);margin-right:5px;vertical-align:middle}
  .flowband{opacity:.65;transition:d .6s}
  .idle .flowband{opacity:.18}
  @keyframes dash{to{stroke-dashoffset:-22}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<ha-card>
  <div class="head"><div class="title">${this._esc(this._config.title)}</div>
    <div class="pills"><span class="pill" id="p-status">–</span><span class="pill click" data-k="mode" id="p-mode">–</span><span class="pill click" data-k="${has("curve") ? "curve" : "work_mode"}" id="p-work">–</span></div>
  </div>
  <div class="top">
    <div class="tiles">
      ${this._tile("cop", "ok", "COP nu", "k-cop", this._sub("cop_24h", "k-cop24"), this._sub("scop", "k-scop"))}
      ${this._tile("comp_hz", "air", "Compressor", "k-comp", has("comp_target") ? this._sub("comp_target", "k-compt") : this._sub("current", "k-compt"), '<div class="bar"><div id="k-compbar"></div></div>')}
      ${this._tile("flow", "twophase", "Debiet", "k-flow", this._sub("dt", "k-dt"), '<div class="bar"><div id="k-flowbar"></div></div>')}
      ${this._tile("supply", "supply", "Aanvoer / retour", "k-water", this._sub("setpoint", "k-set"))}
      ${this._tile("ambient", "suction", "Buiten", "k-amb", this._sub("fan_hz", "k-fan"))}
      ${this._tile("thermostat", "room", "Binnen", "k-room", this._sub("indoor_target", "k-roomt"))}
    </div>
    <div class="balance"><div class="k"><span>Energiebalans</span><span id="b-note"></span><span id="b-price"></span><span class="click" data-k="cost_hour" id="b-cost"></span></div>
      <svg id="balance" viewBox="0 0 640 104" role="img" aria-label="Energiebalans">
        <path class="flowband" id="b-env" style="fill:var(--air)"/><path class="flowband" id="b-el" style="fill:var(--power)"/>
        <path class="flowband" id="b-out" style="fill:var(--supply)"/>
        <g class="click" data-k="ambient">${this._box(4, 4, 220, 44, "air", 8)}${this._title(16, 31, "Uit de buitenlucht", "start")}<text class="large" id="b-envv" x="212" y="33" text-anchor="end">–</text></g>
        <g class="click" data-k="power">${this._box(4, 56, 220, 44, "power", 8)}${this._title(16, 83, "Elektrisch", "start")}<text class="large" id="b-elv" x="212" y="85" text-anchor="end">–</text></g>
        <g class="click" data-k="cop">${this._box(308, 20, 64, 64, "ok", 8)}${this._title(340, 44, "COP")}<text class="val" id="b-cop" x="340" y="68" text-anchor="middle" style="font-size:18px">–</text></g>
        <g class="click" data-k="heat">${this._box(456, 12, 180, 80, "supply", 8)}<text class="ttl" id="b-outl" x="468" y="33">Warmte-afgifte</text><text class="large" id="b-outv" x="468" y="58">–</text><text class="lbl" id="b-outs" x="468" y="80"></text></g>
      </svg>
    </div>
  </div>
  <div class="scroll"><svg id="svg" viewBox="40 414 1400 608" role="img" aria-label="Processchema van de warmtepomp">
    <rect class="zone" x="44" y="418" width="600" height="600" rx="12"/><text class="zonelbl" x="62" y="444">KOUDEMIDDELKRING</text>
    <rect class="zone" x="756" y="418" width="680" height="600" rx="12"/><text class="zonelbl" x="774" y="444">WATERKRING EN WONING</text>

    <g class="refrigerant">
      ${this._pipe("r-suc", "suction", "M155 595 V515 H270")}${this._arrow(155, 550, -90, "suction")}
      ${this._pipe("r-dis", "hot", "M450 515 H700 V545")}${this._arrow(625, 515, 0, "hot")}
      ${this._pipe("r-liq", "liquid", evi ? "M700 815 V835 H460 V925 H430" : "M700 815 V925 H430")}${this._arrow(570, evi ? 835 : 925, 180, "liquid")}
      ${this._pipe("r-two", "twophase", "M305 925 H155 V795")}${this._arrow(225, 925, 180, "twophase")}${this._arrow(155, 850, -90, "twophase")}
      ${evi ? `${this._pipe("r-evi1", "liquid", "M530 835 V725 H495", 3)}${this._pipe("r-evi2", "evi", "M375 665 V564", 3)}${this._arrow(375, 640, -90, "evi")}` : ""}
    </g>
    ${this._tag("suction", "s-suc", 164, 464, 96, "suction", "Zuiggas")}
    ${this._tag("exhaust", "s-exh", 486, 464, 110, "hot", "Persgas")}

    ${this._box(270, 464, 180, 100, "air", 12)}
    <circle cx="308" cy="514" r="24" class="box" style="stroke:var(--air)"/><path d="M294 526 L302 498 H314 L322 526 Z" fill="none" style="stroke:var(--air)" stroke-width="2"/>
    ${this._title(390, 486, "Compressor")}
    ${this._value("comp_hz", "s-comp", 390, 514, "huge")}
    ${has("comp_target") ? this._value("comp_target", "s-compt", 390, 533, "lbl") : ""}
    ${has("ipm") ? this._value("ipm", "s-ipm", 390, 551, "lbl") : this._value(has("comp_amps") ? "comp_amps" : "current", "s-amp", 390, 551, "lbl")}

    ${this._box(70, 595, 170, 200, "suction")}
    ${this._title(155, 618, "Verdamper")}
    <circle cx="120" cy="668" r="30" class="box" style="stroke:var(--line)"/>
    <g class="fan">${[0, 120, 240].map((a) => `<ellipse cx="120" cy="652" rx="6" ry="12" style="fill:var(--suction)" transform="rotate(${a} 120 668)"/>`).join("")}<circle cx="120" cy="668" r="5" style="fill:var(--fg)"/></g>
    <rect x="164" y="638" width="56" height="60" rx="4" class="box" style="stroke:var(--suction)"/>${[176, 188, 200, 212].map((x) => `<line x1="${x}" y1="644" x2="${x}" y2="692" style="stroke:var(--suction)" stroke-width="2"/>`).join("")}
    ${this._value("fan_hz", "s-fan", 155, 722)}
    ${this._row("ambient", "s-amb", 82, 228, 742, "Buitenlucht")}
    ${this._row("coil", "s-coil", 82, 228, 761, "Buitenspoel")}
    ${this._row("defrost", "s-def", 82, 228, 780, "Ontdooien")}

    ${evi ? `${this._box(272, 665, 223, 120, "evi")}
    ${this._title(383, 687, "EVI-economizer")}
    ${this._row("econ_in", "s-ein", 286, 481, 710, "Inlaat")}
    ${this._row("econ_out", "s-eout", 286, 481, 730, "Uitlaat")}
    ${this._row("evi", "s-evi", 286, 481, 750, "EVI-klep")}
    <text class="lbl" x="383" y="772" text-anchor="middle">dampinjectie naar de compressor</text>
    ${this._box(252, 578, 112, 62, "line", 6)}<text class="lbl" x="308" y="593" text-anchor="middle">Verzadiging</text>
    ${this._row("hp_sat", "s-hps", 260, 356, 611, "Hoog")}${this._row("lp_sat", "s-lps", 260, 356, 630, "Laag")}` : ""}
    ${pressures ? `${this._box(290, 665, 200, 88, "line")}${this._title(390, 687, "Druk")}
    ${this._row("high_pressure", "s-hp", 304, 476, 712, "Hogedruk")}${this._row("low_pressure", "s-lp", 304, 476, 734, "Lagedruk")}` : ""}

    <text class="lbl" id="s-reverse" x="344" y="1002" text-anchor="middle"></text>
    ${this._box(305, 880, 125, 90, "twophase")}
    <path d="M347 895 L367 907 L347 919 Z M387 895 L367 907 L387 919 Z" style="fill:var(--twophase)"/>
    <text class="lbl" x="367" y="937" text-anchor="middle">Expansieventiel</text>
    ${this._value("eev", "s-eev", 367, 957)}

    ${this._box(640, 545, 120, 270, "line", 12)}
    ${this._title(700, 568, "Condensor")}
    ${[["668", "hot"], ["684", "liquid"], ["716", "supply"], ["732", "return"]].map(([x, c]) => `<line x1="${x}" y1="586" x2="${x}" y2="735" style="stroke:var(--${c})" stroke-width="3" opacity=".7"/>`).join("")}
    <line x1="700" y1="586" x2="700" y2="735" style="stroke:var(--line)" stroke-width="2" stroke-dasharray="4 4"/>
    ${has("plate_hx") ? this._value("plate_hx", "s-hx", 700, 763) : ""}
    <text class="lbl" id="s-heatl" x="700" y="783" text-anchor="middle">afgifte</text>${this._value("heat", "s-heat", 700, 801)}

    <g class="water">
      ${this._pipe("w-sup", "supply", "M760 595 H985").replace('class="pipe"', 'class="pipe used"')}${this._arrow(842, 595, 0, "supply")}${this._arrow(948, 595, 0, "supply")}
      ${this._pipe("w-cv", "supply", "M1029 595 H1080 V705 H1128")}${this._arrow(1080, 655, 90, "supply")}
      ${this._pipe("w-ret", "return", "M1128 765 H760").replace('class="pipe"', 'class="pipe used"')}${this._arrow(1080, 765, 180, "return")}${this._arrow(830, 765, 180, "return")}
      <g class="dhw">${this._pipe("w-dhw1", "supply", "M1007 573 V520 H1128", 3)}${this._pipe("w-dhw2", "return", "M1128 565 H1055 V765", 3)}</g>
    </g>
    ${this._tag("supply", "s-sup", 768, 540, 100, "supply", "Aanvoer")}
    ${this._tag("return", "s-ret", 768, 780, 100, "return", "Retour")}
    <g class="click" data-k="${has("pump_pwm") ? "pump_pwm" : "flow"}"><circle cx="898" cy="595" r="22" class="box" style="stroke:var(--ok)"/>
      <g class="pumpwheel"><path d="M888 583 L912 595 L888 607 Z" style="fill:var(--ok)"/></g>
      <text class="lbl" x="898" y="634" text-anchor="middle">Pomp</text><text class="val" id="s-pump" x="898" y="651" text-anchor="middle"></text></g>
    <g class="click" data-k="${has("dhw_active") ? "dhw_active" : "mode"}">${this._box(985, 573, 44, 44, "liquid", 7)}<text class="ttl" x="1007" y="600" text-anchor="middle">3-weg</text>
      <text class="lbl" x="1007" y="634" text-anchor="middle">Bedrijf</text><text class="val" id="s-valve" x="1007" y="651" text-anchor="middle">–</text></g>
    <g class="click" data-k="flow">${this._box(900, 742, 110, 46, "twophase", 8)}<text class="lbl" x="955" y="759" text-anchor="middle">Debiet</text><text class="val" id="s-flow" x="955" y="778" text-anchor="middle">–</text></g>

    ${this._box(772, 855, 336, 139, "line")}
    ${this._title(790, 879, "Bedrijf en beveiliging", "start")}
    ${statusRows.map(([role, label], i) => this._row(role, `s-row${i}`, 790, 1092, 904 + i * rowHeight, label)).join("")}
    ${this._row("fault", "s-fault", 790, 1092, 904 + statusRows.length * rowHeight, "Storingen")}

    ${this._box(1128, 470, 292, 150, "liquid")}
    <linearGradient id="tank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ea580c" stop-opacity=".85"/><stop offset=".65" stop-color="#d97706" stop-opacity=".5"/><stop offset="1" stop-color="#0284c7" stop-opacity=".55"/></linearGradient>
    <rect x="1146" y="488" width="54" height="112" rx="14" fill="url(#tank)" style="stroke:var(--liquid)" stroke-width="1.8"/>
    <path d="M1155 518 H1188 A6 6 0 0 1 1188 530 H1160 A6 6 0 0 0 1160 542 H1188 A6 6 0 0 1 1188 554 H1155" fill="none" stroke="#fff" stroke-width="2"/>
    ${this._title(1216, 492, pressures ? "Tapwater en buffer" : "Tapwater", "start")}
    ${this._value("dhw_temp", "s-dhw", 1216, 521, "huge", "start")}
    ${this._row("setpoint_dhw", "s-dhws", 1216, 1406, 545, "Doel")}
    ${has("dhw_return") ? this._row("dhw_return", "s-dhwr", 1216, 1406, 565, "Retour") : ""}
    ${has("dhw_curve") ? this._row("dhw_curve", "s-dhwc", 1216, 1406, has("dhw_return") ? 585 : 565, "Tapwatercurve") : ""}
    ${pressures ? this._row("buffer_temp", "s-buf", 1216, 1406, 565, "Buffervat") + this._row("total_outlet", "s-tot", 1216, 1406, 585, "Totale aanvoer") : ""}

    ${this._box(1128, 645, 292, 349, "room")}
    ${this._title(1146, 669, "Woning", "start")}
    ${this._box(1146, 682, 256, 86, "supply", 8)}
    <text class="lbl" x="1160" y="700">Afgifte</text>
    ${this._row("supply", "s-emits", 1160, 1388, 719, "Aanvoer")}${this._row("return", "s-emitr", 1160, 1388, 737, "Retour")}
    <path d="M1160 750 H1384 A4 4 0 0 1 1384 758 H1160" fill="none" style="stroke:var(--supply)" stroke-width="2" opacity=".75"/>
    ${this._title(1146, 794, "Regeling en gebouwmodel", "start")}
    ${controlRows.map(([role, id, label], i) => this._row(role, id, 1146, 1402, 816 + (i * 147) / (controlRows.length - 1), label)).join("")}
    <rect x="1146" y="973" width="256" height="6" rx="3" style="fill:var(--line)"/><rect id="s-confbar" x="1146" y="973" width="0" height="6" rx="3" style="fill:var(--room)"/>
  </svg></div>
  <div class="legend">
    <span style="--c:var(--hot)">Persgas</span><span style="--c:var(--liquid)">Vloeistof</span>${evi ? '<span style="--c:var(--evi)">Dampinjectie</span>' : ""}
    <span style="--c:var(--twophase)">Na het expansieventiel</span><span style="--c:var(--suction)">Zuiggas</span><span style="--c:var(--supply)">Aanvoer</span><span style="--c:var(--return)">Retour</span>
  </div>
</ha-card>`;
    this._root.querySelectorAll("[data-k]").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation(); this._more(el.dataset.k);
    }));
    this._$ = (id) => this._root.getElementById(id);
  }

  // Getal met de eenheid van Home Assistant
  _quantity(role, digits = 1, unit = "") {
    const v = this._num(role);
    return Number.isFinite(v) ? `${this._fmt(v, digits)} ${this._unit(role, unit)}`.trim() : "–";
  }
  // "tapwater", "cv" of bij een gecombineerde modus "beide": dan is niet bekend welke van de twee nu loopt
  _operation(mode) {
    if (this._e.dhw_active) return this._text("dhw_active", null) === null ? null : this._on("dhw_active") ? "tapwater" : "cv";
    if (!Object.hasOwn(this._profile.modes, mode)) return null;
    if (this._profile.hotWater.includes(mode)) return "tapwater";
    return this._profile.hotWaterCombined.includes(mode) ? "beide" : "cv";
  }
  _faultText(live) {
    if (!Number.isFinite(live.faultVal)) return "–";
    if (!live.fault) return "Geen";
    const text = this._text("fault_text", "") || `Code ${this._fmt(live.faultVal, 0)}`;
    return text.length > 28 ? `${text.slice(0, 27)}…` : text;
  }

  _update() {
    if (!this._hass || !this._root) return;
    this._markLinks();
    const $ = this._$, live = this._live();
    const { sup, ret, dt, flow, compHz, pw, comp, fan, flowing, defrost, mode, cooling, heat, cop, status } = live;
    const set = (id, text) => { const el = $(id); if (el && el.textContent !== text) el.textContent = text; };
    const T = (role) => { const v = this._num(role); return Number.isFinite(v) ? `${this._fmt(v, 1)} °C` : "–"; };
    const labelled = (label, text) => (text === "–" ? "" : `${label} ${text}`);

    set("p-status", status.txt); $("p-status").className = `pill ${status.cls}`;
    set("p-mode", this._modeText(mode));
    set("p-work", [this._workMode(), this._text("curve", null)].filter(Boolean).join(" · ") || "–");

    // kernwaarden
    const room = this._indoorTemperature(), roomText = Number.isFinite(room) ? `${this._fmt(room, 1)} °C` : "–";
    const compText = Number.isFinite(compHz) ? `${this._fmt(compHz, 0)} ${this._unit("comp_hz", "Hz")}` : "–";
    set("k-cop", this._fmt(cop, 2));
    set("k-cop24", labelled("24 uur", this._fmt(this._num("cop_24h"), 2)));
    set("k-scop", labelled("SCOP", this._fmt(this._num("scop"), 2)));
    set("k-comp", compText);
    set("k-compt", this._profile.entities.comp_target ? labelled("doel", this._quantity("comp_target", 0, "Hz")) : labelled("stroom", this._quantity("current", 1, "A")));
    $("k-compbar").style.width = `${Math.max(0, Math.min(100, ((compHz || 0) / 90) * 100))}%`;
    set("k-flow", this._quantity("flow", 1, "L/min"));
    set("k-dt", Number.isFinite(dt) ? `ΔT ${this._fmt(dt, 1)} K` : "");
    $("k-flowbar").style.width = `${Math.max(0, Math.min(100, ((flow || 0) / 30) * 100))}%`;
    set("k-water", Number.isFinite(sup) || Number.isFinite(ret) ? `${this._fmt(sup, 1)}° / ${this._fmt(ret, 1)}°` : "–");
    const setpointLabel = this._setpointLabel();
    set("k-set", labelled(setpointLabel.toLowerCase(), T("setpoint")));
    set("k-amb", T("ambient"));
    set("k-fan", labelled("ventilator", this._fanSpeed()));
    set("k-room", roomText);
    set("k-roomt", labelled("gewenst", T("indoor_target")));

    this._updateBalance(set, { comp, compHz, cooling, defrost, dt, heat, pw, cop, flow });

    // koudemiddelkring
    set("s-suc", T("suction")); set("s-exh", T("exhaust")); set("s-comp", compText);
    set("s-compt", labelled("doel", this._quantity("comp_target", 0, "Hz")));
    set("s-ipm", labelled("elektronica", T("ipm")));
    set("s-amp", labelled("stroom", this._quantity(this._profile.entities.comp_amps ? "comp_amps" : "current", 1, "A")));
    set("s-fan", this._fanSpeed(true)); set("s-amb", T("ambient")); set("s-coil", T("coil"));
    set("s-def", this._text("defrost", null) === null ? "–" : defrost ? "Actief" : "Nee");
    set("s-ein", T("econ_in")); set("s-eout", T("econ_out")); set("s-hps", T("hp_sat")); set("s-lps", T("lp_sat"));
    set("s-evi", this._steps("evi")); set("s-eev", this._steps("eev"));
    set("s-hp", this._quantity("high_pressure", 0, "kPa")); set("s-lp", this._quantity("low_pressure", 0, "kPa"));
    set("s-hx", T("plate_hx"));
    set("s-heat", Number.isFinite(heat) ? `${this._fmt(heat, 2)} kW` : "–");

    set("s-heatl", cooling ? "koelvermogen" : "afgifte");
    set("s-reverse", comp && (cooling || defrost) ? "Getekend in verwarmingsstand; bij koelen en ontdooien loopt deze kring andersom" : "");

    // waterkring
    const operation = this._operation(mode);
    set("s-sup", T("supply")); set("s-ret", T("return")); set("s-flow", this._quantity("flow", 1, "L/min"));
    const pwm = this._num("pump_pwm");
    set("s-pump", Number.isFinite(pwm) ? `${this._fmt(pwm, 0)} %` : Number.isFinite(flow) || Number.isFinite(compHz) ? (flowing ? "aan" : "uit") : "–");
    set("s-valve", { tapwater: "Tapwater", cv: cooling ? "Koelen" : "Cv", beide: "Cv + tapwater" }[operation] ?? "–");
    this._statusRows().forEach(([role], i) => set(`s-row${i}`, role === "work_mode" ? this._workMode() ?? "–" : this._text(role)));
    set("s-fault", this._faultText(live));
    set("s-dhw", T("dhw_temp")); set("s-dhws", T("setpoint_dhw")); set("s-dhwr", T("dhw_return")); set("s-dhwc", this._text("dhw_curve"));
    set("s-buf", T("buffer_temp")); set("s-tot", T("total_outlet"));

    // woning
    set("s-emits", T("supply")); set("s-emitr", T("return"));
    set("s-room", roomText); set("s-roomt", T("indoor_target")); set("s-set", T("setpoint")); set("s-set-l", setpointLabel); set("s-water", this._text("water_control")); set("s-sim", T("simulated_target"));
    set("s-c", this._quantity("building_c", 1)); set("s-ua", this._quantity("building_ua", 2));
    const tau = this._num("building_tau"); set("s-tau", Number.isFinite(tau) ? `${this._fmt(tau, 1)} uur` : "–");
    const confidence = Number(this._json("building_model")?.learning?.confidence ?? NaN);
    set("s-conf", Number.isFinite(confidence) ? `${this._fmt(confidence, 0)} %` : "–");
    $("s-confbar").setAttribute("width", String(Math.max(0, Math.min(256, (confidence || 0) * 2.56))));

    const svg = $("svg");
    svg.classList.toggle("ref-on", comp);
    svg.classList.toggle("fan-on", fan);
    svg.classList.toggle("water-on", flowing);
    svg.classList.toggle("dhw-on", flowing && operation === "tapwater");
    $("w-cv").classList.toggle("used", operation !== "tapwater");
  }

  _updateBalance(set, { comp, compHz, cooling, defrost, dt, heat, pw, cop, flow }) {
    const kw = (v) => (Number.isFinite(v) ? `${this._fmt(v, 2)} kW` : "–");
    const electric = pw / 1000;
    // De som bron + stroom = warmte klopt alleen als de pomp het water verwarmt.
    const heating = comp && !cooling && !defrost && dt > 0 && heat > 0 && Number.isFinite(electric);
    const source = heating ? Math.max(0, heat - electric) : NaN;
    const share = heating ? source / Math.max(heat, electric) : 0.5;
    const height = 52, top = 52 - height / 2, split = top + height * share;
    const band = (x0, y0, x1, y1, h) => {
      const m = (x0 + x1) / 2;
      return `M${x0} ${y0} C${m} ${y0} ${m} ${y1} ${x1} ${y1} V${y1 + h} C${m} ${y1 + h} ${m} ${y0 + h} ${x0} ${y0 + h} Z`;
    };
    const envH = height * share, elH = height - envH;
    this._$("b-env").setAttribute("d", band(224, 26 - envH / 2, 308, top, envH));
    this._$("b-el").setAttribute("d", band(224, 78 - elH / 2, 308, split, elH));
    this._$("b-out").setAttribute("d", band(372, top, 456, top, height));
    this._$("balance").classList.toggle("idle", !heating);

    set("b-envv", kw(source)); set("b-elv", kw(electric)); set("b-outv", kw(heat));
    set("b-cop", Number.isFinite(cop) ? `×${this._fmt(cop, 2)}` : "–");
    set("b-outl", cooling ? "Koelvermogen" : "Warmte-afgifte");
    set("b-outs", heat > 0 ? `${this._fmt(flow, 1)} L/min × ${this._fmt(Math.abs(dt), 1)} K` : "");
    let note = "";
    if (cooling && comp) note = "Bij koelen is er geen warmtebalans";
    else if (defrost) note = "Tijdens het ontdooien is er geen warmtebalans";
    else if (compHz === 0) note = "De compressor staat uit";
    set("b-note", note);
    const price = this._num("price_now");
    set("b-price", Number.isFinite(price) && heating && cop > 0 ? `€ ${this._fmt(price, 2)} per kWh stroom → € ${this._fmt(price / cop, 3)} per kWh warmte` : "");
    set("b-cost", Number.isFinite(price) && Number.isFinite(electric) ? `Nu € ${this._fmt(price * electric, 2)} per uur` : "");
  }
}

const ADLAR_SCHEMA_CARD_TYPE = "adlar-heatpump-schema-card";
if (!customElements.get(ADLAR_SCHEMA_CARD_TYPE)) customElements.define(ADLAR_SCHEMA_CARD_TYPE, AdlarHeatpumpSchemaCard);
if (!window.customCards.some((card) => card.type === ADLAR_SCHEMA_CARD_TYPE)) {
  window.customCards.push({
    type: ADLAR_SCHEMA_CARD_TYPE,
    name: "Adlar Castra Heatpump processchema",
    description: "Kernwaarden, energiebalans en schema van koudemiddel- en waterkring",
    documentationURL: "https://github.com/hhi/org.hhi.ha-adlar-heatpump-card",
  });
}

/* Knoppenrij tussen de onderdelen van één pomp. Alleen het dashboard gebruikt haar; ze staat niet in de kaartkiezer.
 * Home Assistant kent geen tabbladgroepen: bij meerdere pompen zijn de onderdelen subweergaven zonder eigen tabblad.
 */
class AdlarHeatpumpNav extends HTMLElement {
  setConfig(config) {
    if (!Array.isArray(config.links)) throw new Error("links ontbreekt.");
    this._links = config.links;
    // In een paneel ontbreekt de marge die Home Assistant om badges zet; zo blijft de rij op dezelfde hoogte.
    this._panel = config.panel === true;
    this._render();
  }
  getCardSize() { return 1; }

  _render() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    this._root.innerHTML = `
<style>
  :host{display:block}
  nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:${this._panel ? 12 : 4}px 0 4px}
  a{display:flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;box-sizing:border-box;text-decoration:none;
    font-size:14px;line-height:20px;color:var(--primary-text-color);background:var(--card-background-color);
    border:1px solid var(--divider-color);--mdc-icon-size:18px}
  a[aria-current]{background:var(--primary-color);border-color:var(--primary-color);color:var(--text-primary-color,#fff)}
  a:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  @media (max-width:600px){
    nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:calc(100vw - 24px);margin:0 auto}
    a{flex-direction:column;gap:2px;padding:6px 4px;border-radius:12px;font-size:12px;line-height:16px;text-align:center}
  }
</style>
<nav aria-label="Onderdelen van deze warmtepomp">${this._links.map(({ title, icon, path, active }) =>
    `<a href="${esc(path)}"${active ? ' aria-current="page"' : ""}><ha-icon icon="${esc(icon)}"></ha-icon><span>${esc(title)}</span></a>`).join("")}</nav>`;
    this._root.querySelectorAll("a").forEach((link) => link.addEventListener("click", (ev) => {
      // Een nieuw tabblad of venster openen blijft aan de browser.
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
      ev.preventDefault();
      if (link.hasAttribute("aria-current")) return;
      history.pushState(null, "", link.getAttribute("href"));
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }));
  }
}

const ADLAR_NAV_TYPE = "adlar-heatpump-nav";
if (!customElements.get(ADLAR_NAV_TYPE)) customElements.define(ADLAR_NAV_TYPE, AdlarHeatpumpNav);

/* P-waarden van Aurora I/II op het tabblad Diagnose, alleen om te bekijken. Alleen het dashboard gebruikt dit blok; het
 * staat niet in de kaartkiezer. De waarden komen uit de actie get_p_parameters van de integratie. Zonder Vernieuwen
 * geeft die wat al gelezen is, zonder verkeer naar de warmtepomp.
 */
const ADLAR_P_ACTION = "get_p_parameters";
const ADLAR_P_MAX_AGE_MS = 60000;

class AdlarHeatpumpPValues extends HTMLElement {
  setConfig(config) {
    if (!config.config_entry_id) throw new Error("config_entry_id ontbreekt.");
    this._config = config;
    this._loadedAt = -Infinity;
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = `
<style>
  .head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px 0}
  .title{font-size:var(--ha-card-header-font-size,24px);line-height:1.5;color:var(--ha-card-header-color,var(--primary-text-color))}
  button{font:inherit;font-size:14px;padding:7px 14px;border-radius:999px;cursor:pointer;color:var(--primary-color);
    background:none;border:1px solid var(--divider-color)}
  button:disabled{color:var(--disabled-text-color);cursor:default}
  button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .note{padding:4px 16px 0;font-size:12px;line-height:16px;color:var(--secondary-text-color)}
  .note.error{color:var(--error-color)}
  .body{padding:4px 16px 16px}
  h3{margin:14px 0 4px;font-size:14px;font-weight:500;color:var(--secondary-text-color)}
  table{width:100%;border-collapse:collapse;font-size:14px;line-height:20px;color:var(--primary-text-color)}
  td{padding:5px 0;vertical-align:top;border-top:1px solid var(--divider-color)}
  td:first-child{width:46px;font-weight:500}
  td:last-child{padding-left:12px;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
  small{display:block;font-size:12px;line-height:16px;color:var(--secondary-text-color)}
</style>
<ha-card>
  <div class="head"><div class="title">P-waarden</div><button id="refresh" type="button">Vernieuwen</button></div>
  <div class="note" id="note" role="status"></div>
  <div class="body" id="body"></div>
</ha-card>`;
    this._root.getElementById("refresh").addEventListener("click", () => this._load(true));
  }
  set hass(hass) {
    this._hass = hass;
    // De stand opnieuw ophalen kost de warmtepomp niets; zo komt een wijziging via Configureren vanzelf in beeld.
    if (Date.now() - this._loadedAt > ADLAR_P_MAX_AGE_MS) this._load(false);
  }
  getCardSize() { return 20; }

  async _load(refresh) {
    if (this._busy) return;
    this._busy = true;
    this._loadedAt = Date.now();
    const button = this._root.getElementById("refresh");
    if (refresh) {
      button.disabled = true;
      this._note("Bezig met lezen uit de warmtepomp…");
    }
    try {
      const { response } = await this._hass.callWS({
        type: "call_service", domain: ADLAR_INTEGRATION, service: ADLAR_P_ACTION, return_response: true,
        service_data: { config_entry_id: this._config.config_entry_id, refresh },
      });
      this._show(response.groups);
      if (refresh) this._refreshNote = this._refreshed(response);
      const known = response.groups.some(({ parameters }) => parameters.some(({ value }) => value !== null));
      if (this._refreshNote) this._note(...this._refreshNote);
      else this._note(known ? "Wijzigen kan bij de integratie: Configureren → P-waarden (installateur)."
        : "Er zijn nog geen waarden gelezen.");
    } catch {
      this._note(refresh ? "Vernieuwen is niet gelukt. Dit zijn de laatst gelezen waarden."
        : "De P-waarden zijn nu niet op te halen.", true);
    } finally {
      this._busy = false;
      button.disabled = false;
    }
  }
  _refreshed({ groups, unread }) {
    const total = groups.reduce((sum, { parameters }) => sum + parameters.length, 0);
    const time = new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
    if (!unread.length) return [`Opnieuw gelezen om ${time}.`];
    if (unread.length === total) return ["De warmtepomp gaf geen antwoord. Dit zijn de laatst gelezen waarden.", true];
    return [`Opnieuw gelezen om ${time}, behalve ${unread.join(", ")}.`, true];
  }
  _note(text, error = false) {
    const note = this._root.getElementById("note");
    note.textContent = text;
    note.className = error ? "note error" : "note";
  }
  _show(groups) {
    const esc = AdlarBaseCard.prototype._esc;
    const value = ({ value: number, unit }) => (number === null ? "–" : `${number}${unit ? (unit === "%" ? "%" : ` ${unit}`) : ""}`);
    this._root.getElementById("body").innerHTML = groups.map(({ title, parameters }) => `<h3>${esc(title)}</h3><table>${parameters.map(
      (parameter) => `<tr><td>${esc(parameter.label)}</td><td>${esc(parameter.name)}${parameter.meaning ? `<small>${esc(parameter.meaning)}</small>` : ""}</td><td>${esc(value(parameter))}</td></tr>`,
    ).join("")}</table>`).join("");
  }
}

const ADLAR_P_VALUES_TYPE = "adlar-heatpump-p-values";
if (!customElements.get(ADLAR_P_VALUES_TYPE)) customElements.define(ADLAR_P_VALUES_TYPE, AdlarHeatpumpPValues);

const ADLAR_DASHBOARD_TYPE = "adlar-heatpump";
const ADLAR_INTEGRATION = "adlar_heatpump";

function registeredAdlarCapability(entry) {
  const { config_entry_id: entryId, entity_id: entityId, unique_id: uniqueId } = entry;
  if (entry.platform !== ADLAR_INTEGRATION || !entryId || !entry.device_id || !entityId || !uniqueId) return null;
  const prefix = `${entryId}_`;
  if (!uniqueId.startsWith(prefix)) return null;
  // Profielen gebruiken de capability zonder driverprefix. Zo blijven ook oude en hernoemde ID's koppelbaar.
  const capability = uniqueId.slice(prefix.length).replaceAll(".", "_");
  const domain = entityId.split(".", 1)[0];
  return `${domain}.${ADLAR_INTEGRATION}_${capability}`;
}

function adlarPumps(registry, devices) {
  const pumps = new Map();
  for (const entry of registry) {
    const capability = registeredAdlarCapability(entry);
    if (!capability) continue;
    const device = devices[entry.device_id];
    if (device?.disabled_by) continue;
    const key = `${entry.config_entry_id}-${entry.device_id}`;
    if (!pumps.has(key)) pumps.set(key, { device, entry: entry.config_entry_id, registered: new Map() });
    const { registered } = pumps.get(key);
    // Bewaar de capability voor driverdetectie, ook als de gebruiker die entiteit heeft uitgezet.
    // Een dubbelzinnige capability kan nooit een bedienbare tegel opleveren.
    const unavailable = registered.has(capability) || entry.disabled_by || entry.hidden_by;
    registered.set(capability, unavailable ? null : entry.entity_id);
  }

  return Array.from(pumps, ([key, { device, entry, registered }]) => {
    const matching = Object.entries(ADLAR_PROFILES).filter(([, profile]) => registered.has(profile.entities.mode));
    if (matching.length !== 1) return null;
    const [[driver, profile]] = matching;
    return {
      key,
      entry,
      driver,
      name: device?.name_by_user || device?.name || profile.title,
      model: profile.title,
      // Expliciete null voorkomt terugvallen op de standaard-ID van een andere warmtepomp.
      entities: Object.fromEntries(Object.entries(profile.entities).map(
        ([role, capability]) => [role, registered.get(capability) ?? null],
      )),
    };
  }).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name) || a.key.localeCompare(b.key));
}

function adlarEntityCard(type, title, entities, roles, options = {}) {
  // Alleen de naam van de entiteit: de naam van de pomp staat al op het tabblad en kost te veel ruimte.
  const entries = [...new Set(roles.map((role) => entities[role]).filter(Boolean))].map((entity) => ({ entity, name: { type: "entity" } }));
  if (!entries.length) return null;
  const defaults = { "history-graph": { hours_to_show: 24 }, entities: { show_header_toggle: false } };
  return { type, title, entities: entries, ...defaults[type], ...options };
}

// Diagnose is om te kijken: een schakelaar staat er als tekst, zodat niemand de warmtepomp per ongeluk uitzet.
function adlarReadOnly(card) {
  if (!card) return null;
  const entities = card.entities.map((row) => (row.entity.startsWith("switch.") ? { type: "simple-entity", ...row } : row));
  return { ...card, entities };
}

const ADLAR_COP_LABELS = { cop: "Nu", cop_24h: "24 uur", cop_weekly: "Week", cop_monthly: "Maand", scop: "SCOP" };

// Korte labels: naast elkaar is er geen ruimte voor de volledige namen.
function adlarCopCard(title, entities, roles) {
  const entries = roles.filter((role) => entities[role]).map((role) => ({ entity: entities[role], name: ADLAR_COP_LABELS[role] }));
  return entries.length ? { type: "glance", title, columns: entries.length, show_icon: false, entities: entries } : null;
}

// Kies de bron die nu een waarde geeft; zonder waarden de hoofdbron, en anders de terugvalbron.
function adlarSource(entities, role, states) {
  const main = entities[role], fallback = entities[`${role}_fallback`];
  const measured = (id) => id && Number.isFinite(parseFloat(states?.[id]?.state));
  return !measured(main) && measured(fallback) ? fallback : main ?? fallback ?? null;
}

function adlarAlert(entityId, condition, title, text) {
  if (!entityId) return null;
  return { type: "conditional", conditions: [{ entity: entityId, ...condition }], card: { type: "markdown", content: `### ${title}\n\n${text}` } };
}

function adlarReport(entityId) {
  if (!entityId) return null;
  // Het rapport is JSON; langer dan 255 tekens staat het in het attribuut `value`.
  return {
    type: "markdown",
    title: "Prestatierapport",
    content: `{% set r = (state_attr('${entityId}', 'value') or states('${entityId}')) | from_json(default={}) %}{% if r is mapping and r.get('summary') %}{{ r.get('summary') }}
{% for advice in r.get('recommendations') or [] %}
- {{ advice }}{% endfor %}{% else %}Er is nog geen rapport gemaakt.{% endif %}`,
  };
}

// P116 omschakelen verandert waarvoor het doel geldt; de doeltemperatuur zelf blijft gelijk.
function adlarWaterControlNote(entityId) {
  if (!entityId) return null;
  return {
    type: "markdown",
    title: "Waterregeling",
    content: `{% set at = states('${entityId}') %}{% if at == 'inlet' %}De doeltemperatuur geldt nu voor de **retour** (inlaat, T6).{% elif at == 'outlet' %}De doeltemperatuur geldt nu voor de **aanvoer** (uitlaat, T7).{% else %}Nog niet bekend of de warmtepomp op inlaat of uitlaat regelt.{% endif %}

Bij omschakelen schuift de doeltemperatuur niet mee. Pas die zo nodig zelf aan.`,
  };
}

// Alleen Aurora I/II, en alleen als de integratie de actie al kent: een oudere versie toont het blok niet.
function adlarPValues({ driver, entry }, services) {
  if (driver !== "modbus" || !services?.[ADLAR_INTEGRATION]?.[ADLAR_P_ACTION]) return null;
  return { type: `custom:${ADLAR_P_VALUES_TYPE}`, config_entry_id: entry };
}

const ADLAR_CHANGE_PER_DAY = { days_to_show: 30, period: "day", chart_type: "bar", stat_types: ["change"] };

const ADLAR_VIEWS = [
  {
    view: "overview", title: "Overzicht", icon: "mdi:heat-pump",
    cards: (e, { name, driver, entities }) => [
      adlarAlert(e.online, { condition: "state", state: ["off", "unavailable"] }, "Geen verbinding met de warmtepomp", "De waarden hieronder zijn niet actueel."),
      adlarAlert(e.fault, { condition: "numeric_state", above: 0 }, "Storing actief",
        e.fault_text ? `{{ states('${e.fault_text}') }}` : `Storingscode {{ states('${e.fault}') }}`),
      { type: "custom:adlar-heatpump-card", title: name, driver, entities },
      adlarEntityCard("entities", "Temperatuur en debiet", e, ["ambient", "supply", "return", "dt", "indoor_temperature", "dhw_temp", "flow"]),
      adlarEntityCard("history-graph", "Vermogen (24 uur)", e, ["power"]),
      adlarEntityCard("history-graph", "Temperaturen (24 uur)", e, ["supply", "return", "ambient", "setpoint"]),
      adlarCopCard("Rendement", e, ["cop", "cop_24h", "cop_weekly", "scop"]),
    ],
  },
  {
    view: "schema", title: "Schema", icon: "mdi:sitemap-outline", options: { type: "panel" },
    needs: ["supply", "return", "ambient", "comp_hz", "flow"],
    cards: (e, { name, driver, entities }) => [{ type: "custom:adlar-heatpump-schema-card", title: name, driver, entities }],
  },
  {
    view: "controls", title: "Bediening", path: "bediening", icon: "mdi:tune",
    cards: (e) => [
      adlarEntityCard("entities", "Warmtepomp", e, ["power_switch", "mode", "work_mode", "curve", "water_control", "setpoint", "setpoint_floor", "setpoint_cooling", "backup_heater", "curve_formula"]),
      adlarWaterControlNote(e.water_control),
      adlarEntityCard("entities", "Tapwater", e, ["dhw", "setpoint_dhw", "dhw_curve", "water_mode"]),
    ],
  },
  {
    view: "smart", title: "Slimme regeling", path: "slim", icon: "mdi:brain",
    needs: ["adaptive", "adaptive_mode", "indoor_target", "simulated_target", "building_ua", "price_now"],
    cards: (e) => [
      adlarEntityCard("entities", "Adaptieve regeling", e, ["adaptive", "adaptive_mode", "indoor_target", "indoor_temperature", "simulated_target"]),
      adlarEntityCard("history-graph", "Binnen en water (48 uur)", e, ["indoor_temperature", "simulated_target", "setpoint", "supply", "return"], { hours_to_show: 48 }),
      adlarEntityCard("entities", "Gebouwmodel", e, ["building_tau", "building_ua", "building_c", "building_g", "building_pint", "emitter_delay"]),
      adlarEntityCard("entities", "Gebouwinzichten", e, ["insulation", "preheating", "thermal_storage", "building_profile"]),
      adlarEntityCard("entities", "Energieprijs", e, ["price_now", "price_next", "price_category", "price_forecast", "cheapest_block", "price_savings"]),
      adlarEntityCard("entities", "Weer", e, ["forecast_advice", "optimal_delay", "forecast_cop", "wind", "solar_radiation"]),
    ],
  },
  {
    view: "energy", title: "Energie & COP", path: "energie", icon: "mdi:chart-line",
    cards: (e) => [
      adlarCopCard("COP", e, ["cop", "cop_24h", "cop_weekly", "cop_monthly", "scop"]),
      adlarEntityCard("history-graph", "COP (24 uur)", e, ["cop"]),
      adlarEntityCard("statistics-graph", "Stroom per dag", e, ["energy_total"], ADLAR_CHANGE_PER_DAY),
      adlarEntityCard("statistics-graph", "Warmte per dag", e, ["heat_total"], ADLAR_CHANGE_PER_DAY),
      adlarEntityCard("statistics-graph", "COP per dag", e, ["cop_24h"], { days_to_show: 30, period: "day", chart_type: "line", stat_types: ["mean", "min", "max"] }),
      adlarEntityCard("entities", "Verbruik en kosten", e, ["power", "energy_today", "energy_total", "cost_hour", "cost_today"]),
      adlarEntityCard("entities", "Herkomst van de COP", e, ["cop_method", "cop_trend", "scop_quality"]),
      adlarEntityCard("entities", "Compressor", e, ["comp_starts_24h", "comp_run_24h", "comp_starts", "comp_hours", "heat", "heat_total"]),
      adlarEntityCard("statistics-graph", "Starts per dag", e, ["comp_starts"], ADLAR_CHANGE_PER_DAY),
      adlarEntityCard("entities", "Ontdooien (24 uur)", e, ["defrost_count", "defrost_minutes", "defrost_power"]),
      adlarEntityCard("entities", "Prestatiescore", e, ["score"]),
      adlarReport(e.report),
    ],
  },
  {
    view: "diagnostics", title: "Diagnose", path: "diagnose", icon: "mdi:stethoscope",
    cards: (e, pump, services) => [
      adlarEntityCard("entities", "Verbinding", e, ["online", "connection", "connection_diagnostics", "disconnects", "zombies"]),
      adlarEntityCard("entities", "Storingen", e, ["fault", "fault_text", "fault_shutdown", "alarm", "fault_1", "fault_2", "fault_3"]),
      adlarReadOnly(adlarEntityCard("entities", "Bedrijfsstatus", e, ["power_switch", "running", "compressor", "defrost", "oil_return", "dhw_active", "backwater", "antifreeze", "sterilization", "disinfection"])),
      adlarEntityCard("entities", "Koelcircuit", e, ["comp_hz", "comp_target", "fan_hz", "exhaust", "suction", "coil", "inner_coil", "hp_sat", "lp_sat", "high_pressure", "low_pressure", "econ_in", "econ_out", "eev", "evi", "plate_hx", "ipm"]),
      adlarEntityCard("entities", "Waterkring", e, ["supply", "return", "flow", "pump_pwm", "total_outlet", "buffer_temp", "dhw_temp", "dhw_return", "zone1_mix", "zone2"]),
      adlarEntityCard("entities", "Elektrisch", e, ["power", "voltage", "voltage_b", "voltage_c", "current", "current_b", "current_c", "comp_amps"]),
      adlarEntityCard("entities", "Versies", e, ["firmware", "protocol"]),
      adlarPValues(pump, services),
    ],
  },
];

function adlarViews(pump, view, { single, states, services }) {
  const { key, name, entities } = pump;
  const base = `pomp-${key.toLowerCase().replace(/[^a-z0-9-]/g, "-")}`;
  const sources = { ...entities };
  for (const role of ["power", "energy_today", "energy_total"]) sources[role] = adlarSource(entities, role, states);
  // `needs`: een tabblad heeft pas zin als minstens één van deze rollen bestaat.
  const useful = ({ needs }) => !needs || needs.some((role) => sources[role]);
  const views = ADLAR_VIEWS.filter((definition) => (!view || definition.view === view) && useful(definition)).map((definition) => {
    const cards = definition.cards(sources, pump, services).filter(Boolean);
    if (!cards.length) return null;
    const overview = definition.view === "overview";
    return {
      title: single ? definition.title : overview ? name : `${name} · ${definition.title}`,
      path: overview ? base : `${base}-${definition.path ?? definition.view}`,
      icon: definition.icon,
      show_icon_and_title: true,
      ...definition.options,
      cards,
      label: definition.title,
    };
  }).filter(Boolean);

  // Meerdere pompen: één tabblad per pomp. De andere onderdelen zijn subweergaven, bereikbaar met een knoppenrij.
  const grouped = !single && views.length > 1 && views[0].path === base;
  return views.map(({ label, ...current }) => {
    if (!grouped) return current;
    const nav = {
      type: "custom:adlar-heatpump-nav",
      links: views.map((other) => ({ title: other.label, icon: other.icon, path: other.path, active: other.path === current.path })),
    };
    return {
      ...current,
      ...(current.path === base ? {} : { subview: true, back_path: base }),
      // Een paneel toont één kaart en geen badges
      ...(current.type === "panel"
        ? { cards: [{ type: "vertical-stack", cards: [{ ...nav, panel: true }, ...current.cards] }] }
        : { badges: [nav] }),
    };
  });
}

function adlarDashboardMessage(title, content) {
  return { title, views: [{ title: "Overzicht", path: "overzicht", cards: [{ type: "markdown", content }] }] };
}

class AdlarHeatpumpDashboard extends HTMLElement {
  static noEditor = true;
  static registryDependencies = ["entities", "devices"];

  static getCreateSuggestions() {
    return { title: "Adlar Castra Heatpump", icon: "mdi:heat-pump" };
  }

  static async generate(config, hass) {
    const title = config.title || "Adlar Castra Heatpump";
    let registry;
    try {
      registry = await hass.callWS({ type: "config/entity_registry/list" });
    } catch {
      return adlarDashboardMessage(title, "Het entiteitenregister is niet bereikbaar. Herlaad het dashboard zodra Home Assistant weer bereikbaar is.");
    }
    const pumps = adlarPumps(registry, hass.devices || {})
      .filter((pump) => !config.driver || pump.driver === config.driver);
    const context = { single: pumps.length === 1, states: hass.states, services: hass.services };
    const views = pumps.flatMap((pump) => adlarViews(pump, config.view, context));
    return views.length
      ? { title, views }
      : adlarDashboardMessage(title, "Er zijn geen passende Adlar-warmtepompen met beschikbare entiteiten gevonden. Controleer de Adlar Castra Heatpump-koppeling in Home Assistant.");
  }
}

const ADLAR_STRATEGY_TAG = `ll-strategy-dashboard-${ADLAR_DASHBOARD_TYPE}`;
if (!customElements.get(ADLAR_STRATEGY_TAG)) customElements.define(ADLAR_STRATEGY_TAG, AdlarHeatpumpDashboard);
window.customStrategies ||= [];
if (!window.customStrategies.some(
  (strategy) => strategy.type === ADLAR_DASHBOARD_TYPE && strategy.strategyType === "dashboard",
)) {
  window.customStrategies.push({
    type: ADLAR_DASHBOARD_TYPE,
    strategyType: "dashboard",
    name: "Adlar Castra Heatpump",
    description: "Overzicht, processchema, bediening, energie en diagnose met de entiteiten van je eigen Adlar-warmtepompen",
    documentationURL: "https://github.com/hhi/org.hhi.ha-adlar-heatpump-card",
  });
}
