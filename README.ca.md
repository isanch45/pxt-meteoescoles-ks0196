# Pols MeteoEscoles KS0196 (beta experimental)

Aquesta extensió llegeix el sensor de pols Keyestudio KS0196 (Sharp GP2Y1014AU). No separa PM1.0, PM2.5 i PM10: el valor és una estimació de pols, no PM2.5 de referència.

## Connexions
Amb l'alimentació desconnectada: VCC a 5 V regulats, GND comú, LED a P8 (actiu a nivell baix), OUT a P2 amb adaptació analògica de tensió verificada. La shield ha de protegir les entrades de 3,3 V; que tingui una sortida de 5 V no és suficient. P8 i P2 es poden canviar, i P1 queda lliure per al DHT22.

## Blocs
- Llegeix sensor de pols KS0196: selecciona LED i OUT.
- Lectura de pols correcta?: almenys 8 de 10 mostres ADC no saturades; no garanteix calibratge.
- Pols estimada (µg/m³): estimació a partir de la sensibilitat nominal de 200 µg/m³ per volt i una tensió típica en aire net de 0,9 V.
- Avançats: tensió i calibratge. Ajusta l'escala equivalent del sensor segons el divisor analògic i mesura la línia base en aire net.

Espera dos minuts en iniciar. Al bucle per sempre, llegeix, comprova la lectura i escriu el valor amb nom Pols. Pausa 20 segons. No enviïs -999.

La temporització real de l'ADC i el calibratge encara s'han de validar amb la placa física. Consulta el [README](README.md) per les especificacions i les fonts.
