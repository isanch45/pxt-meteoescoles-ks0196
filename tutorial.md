# Mesurem la pols de l'aire

Connecta el sensor segons la guia de seguretat de README.ca.md. Verifica l'adaptació analògica i configura l'escala si cal.

```blocks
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

Compara lectures abans i després de ventilar, sense generar fum o pols deliberadament. Són estimacions de pols, no mesures oficials de PM2.5.

```package
pxt-meteoescoles-ks0196=github:isanch45/pxt-meteoescoles-ks0196
```
