# ACME HMI reference analysis

## Source files reviewed
The supplied `Tablet.zip` contains 11 HMI page definitions in `Tablet/led_files/`:
`start.led`, `P_1_OPER.led`, `P_1_OPES.led`, `P_1_CONF.led`, `P_1_DIAG.led`, `P_1_DIGB.led`, `P_1_DIGH.led`, `P_1_DIGT.led`, `P_1_ALST.led`, `P_1_STAT.led`, and `P_0_STAT.led`.
The archive contains binary HMI panel definitions and references to image assets; it is not a PLC project, firmware package, protocol manual, or tag/register map.

## Functional screen inventory extracted from the HMI definitions
- Fleet overview: mode/state, Wi-Fi indicator, battery indicator, E-stop and horn assets.
- Operation: manual/automatic, travel speed/position, PICK, DROP, MOVE FW/BW, shuffle, return and order steps.
- Operation sequence: automatic in/out, loop modes, push-auto and push-single.
- Configuration: shuttle speed, pallet density, pallet detection delay.
- I/O diagnostics: short/long distance, pallet detection, rail-end front/back, hoist up/down sensors.
- Battery diagnostics: battery voltage/current, charging capacity/cycles, environment and MOS temperature, cell min/max voltage and temperature, communication error.
- Hoist and travel drive diagnostics: drive faults, voltage/current, motor/driver temperature, encoder state, communication, following error, quick stop, target reached and related drive-state labels.
- Alarm list and statistics: alarm/warning/E-stop assets, pick/drop counters and Auto/Manual/Standby/Fault labels.

## Connection parameters visible in the supplied ACME screenshot
- Transport: TCP/IP over the shuttle's Wi-Fi network.
- PLC endpoint shown: `192.168.0.254:102`.
- Protocol label: `Siemens S7 (ISO on TCP)`.
- Rack: `0`; Slot: `1`.
- Device ID: `N/A`; Life bit: `-1`; 32-bit registers: `No`; Word swap: `No`; Poll interval: `0 ms`; Timeout: `N/A`.

These are the values displayed in the screenshot, not a successful connection test. The HMI files contain references to `192.168.0.1` and `192.168.0.2` through `192.168.0.5` in page metadata; these strings are not proven to be PLC addresses or telemetry endpoints and must not be substituted for the screenshot endpoint.

## Implementation boundary
The application exposes this profile as editable reference configuration only. No S7 read request is sent, no data-block address is inferred, and no movement, lift, reset, charging, E-stop, or other control command is implemented. A read-only S7 adapter requires the exact PLC family/firmware and an OEM-approved DB/offset/length/tag map, plus a supervised on-site read-only test. The HMI archive alone does not supply those details.
