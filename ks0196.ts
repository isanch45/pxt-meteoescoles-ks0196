//% color=#008B83 icon="\uf043" weight=83 block="Meteoescoles Dust KS0196"
namespace meteoescolesDust {
    let lastDensity = -999
    let lastVoltage = -999
    let valid = false
    let busy = false
    let fullScale = 3.3
    let zeroVoltage = 0.9

    /** Set the equivalent sensor output voltage at ADC full scale, and the clean-air baseline. */
    //% blockId=meteoescoles_ks0196_calibration block="calibrate dust sensor full scale %scale V clean air %baseline V" advanced=true weight=40
    //% scale.defl=3.3 scale.min=3 scale.max=10 baseline.defl=0.9 baseline.min=0 baseline.max=3
    export function calibrate(scale: number = 3.3, baseline: number = 0.9): void {
        if (scale >= 3 && scale <= 10 && baseline >= 0 && baseline <= 3) {
            fullScale = scale
            zeroVoltage = baseline
        }
    }

    // Nominal GP2Y1014AU sensitivity: 0.5 V per 100 micrograms/m3.
    //% blockHidden=1
    export function estimate(voltage: number, baseline: number): number {
        return Math.max(0, Math.round((voltage - baseline) * 200))
    }

    /** Read ten pulses. Allow two minutes of warm-up before the first reading. */
    //% blockId=meteoescoles_ks0196_read block="read dust sensor KS0196 LED %ledPin OUT %outPin" weight=100
    //% ledPin.defl=DigitalPin.P8 outPin.defl=AnalogPin.P2
    export function read(ledPin: DigitalPin = DigitalPin.P8, outPin: AnalogPin = AnalogPin.P2): void {
        if (busy) return
        busy = true
        valid = false
        lastDensity = -999
        lastVoltage = -999
        if ((ledPin as number) == (outPin as number)) {
            busy = false
            return
        }
        // Active-low LED: HIGH is off. Prime the ADC before the timed pulse.
        pins.digitalWritePin(ledPin, 1)
        pins.analogReadPin(outPin)
        let sum = 0
        let count = 0
        for (let i = 0; i < 10; i++) {
            basic.pause(10)
            pins.digitalWritePin(ledPin, 0)
            control.waitMicros(280)
            let raw = pins.analogReadPin(outPin)
            pins.digitalWritePin(ledPin, 1)
            // Reject zero and full-scale readings (possible disconnection or saturation).
            if (raw > 0 && raw < 1023) {
                sum += raw
                count++
            }
        }
        if (count >= 8) {
            lastVoltage = sum / count * fullScale / 1023
            lastDensity = estimate(lastVoltage, zeroVoltage)
            valid = true
        }
        busy = false
    }

    /** True when at least eight of ten ADC readings were non-saturated. */
    //% blockId=meteoescoles_ks0196_ok block="dust reading successful?" weight=90
    export function successful(): boolean { return valid }

    /** Approximate dust concentration, not size-selective PM2.5. */
    //% blockId=meteoescoles_ks0196_density block="estimated dust (µg/m³)" weight=80
    export function density(): number { return lastDensity }

    /** Estimated original sensor output voltage, or -999 on error. */
    //% blockId=meteoescoles_ks0196_voltage block="dust sensor voltage (V)" weight=60 advanced=true
    export function voltage(): number { return lastVoltage }
}
