# MeteoEscoles KS0196 dust sensor (experimental beta)

MakeCode extension for Keyestudio KS0196 / Sharp GP2Y1014AU. It measures approximate dust density, not independently size-selected PM1.0, PM2.5 or PM10.

## Install
Open Extensions in MakeCode for micro:bit and paste https://github.com/isanch45/pxt-meteoescoles-ks0196.

## Wiring (power disconnected)
- Sensor VCC: regulated 5 V; GND: common ground.
- LED: P8 by default (active-low); use a suitable control interface if needed.
- OUT: P2 by default, through a verified analog voltage divider/analog level adapter. Never apply 5 V to a micro:bit pin. A shield with 5 V supply alone does NOT prove its signal pins are safe. Do not use a digital-only level shifter for OUT.
- P8 and P2 are configurable; P1 remains free for DHT22. Reserve the pins.
- Set the calibration full-scale parameter to the actual sensor-side voltage corresponding to ADC full scale: 3.3 V only for an unattenuated safe signal; e.g. 4.95 V for a verified 2/3 divider and 3.3 V ADC range. Measure the actual ratio/range, do not assume.

## Example
```typescript
serial.redirectToUSB()
basic.pause(120000)
basic.forever(function () {
    meteoescolesDust.read(DigitalPin.P8, AnalogPin.P2)
    if (meteoescolesDust.successful()) {
        serial.writeValue("Pols", meteoescolesDust.density())
    }
    basic.pause(20000)
})
```

## Method and limitations
The LED is pulsed active-low, with an ADC read requested 280 microseconds after switch-on and immediate switch-off after conversion. Actual timing depends on the MakeCode runtime and ADC overhead; it has not been measured on hardware. Ten pulses are sampled, with >=10 ms off time. Eight or more non-saturated readings are required; this does not prove a connected or calibrated sensor. The nominal estimate is max(0, (voltage - clean-air baseline)*200) µg/m³, using the specified sensitivity 0.5 V per 100 µg/m³ and typical baseline 0.9 V. Measure the real baseline and analog scaling for each installation. Warm up at least two minutes. Do not interpret these approximate values as regulatory PM2.5. Invalid reads return -999; never publish them.

References: [Keyestudio KS0196](https://docs.keyestudio.com/projects/KS0196/en/latest/docs/KS0196.html), [Sharp dust sensor specifications](https://global.sharp/products/device/lineup/selection/opto/dust/index.html). The manufacturer gives different example conversion equations; this extension instead uses the stated nominal sensitivity and clean-air baseline, configurable for calibration.

Physical validation, timing verification and shield verification are pending. MIT license; not officially approved.
[Documentació en català](README.ca.md).
