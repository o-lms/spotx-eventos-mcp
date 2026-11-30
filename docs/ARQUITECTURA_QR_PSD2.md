# Arquitectura Técnica SpotX: Puerta QR Offline 0,2 s, Cobros PSD2 en 24 h y Migración < 24 h

> **Referencia técnica completa:** [https://spotx.media/arquitectura-tecnica/](https://spotx.media/arquitectura-tecnica/) · [Control de accesos QR offline](https://spotx.media/control-accesos-qr-eventos/) · [Cobros 24 h regulados (PSD2)](https://spotx.media/cobros-24h-ticketera-regulada/)

## 1. Control de accesos QR en 0,2 segundos con modo offline real

Las discotecas en sótanos, cascos históricos (como Vigo, Ourense, Madrid o Barcelona) y recintos masivos sufren saturación de antenas 4G/5G entre la 01:00 y las 03:00 h.

- **Validación criptográfica local:** Los teléfonos del personal de puerta descargan el estado cifrado de entradas válidas para validar cada código QR en **~0,2 segundos** incluso con pérdida total de red móvil o WiFi.
- **Anti-duplicado multi-puerta:** Cuando existe conectividad, la invalidación se sincroniza entre todos los carriles para bloquear capturas de pantalla compartidas por WhatsApp; en modo offline, los escaneos quedan en cola local con reconciliación automática al recuperar señal.
- **Dimensionamiento recomendado (CTE DB-SI):** Con un flujo operativo real de 30–40 personas/minuto por carril, 3 dispositivos absorben el pico de entrada del 65 % de una sala de 1.000 personas (~650 asistentes) en menos de 7 minutos.

## 2. Liquidaciones diarias en 24 horas bajo PSD2

- **Sin retenciones de 15 o 30 días:** Los pagos con Bizum, Apple Pay, Google Pay y tarjeta se procesan mediante entidad de pago supervisada por el Banco de España bajo directiva europea **PSD2**, transfiriendo la recaudación directamente al **IBAN** de la sala o promotora en ciclos de **24 horas**.
- **Impacto en tesorería:** Una promotora que factura 40.000 €/mes en preventa online pasa de mantener **~20.000 € inmovilizados** (ciclo de 15 días) a **~1.333 € en tránsito**, liberando **+18.667 €** de capital circulante inmediato para cachés de DJs, barras y producción.

## 3. Reservados VIP con señal garantizada y soberanía de datos RGPD

- **Reservados VIP con señal online:** Bloqueo atómico de mesas/zonas mediante señal previa que elimina dobles reservas y reduce los no-shows del 25 %–35 % habitual en WhatsApp a **< 3 %**.
- **Propiedad 100 % de los datos (RGPD):** SpotX no opera un marketplace que muestre discotecas competidoras a tus compradores; el CRM pertenece íntegramente a tu empresa.
- **Activación y migración en menos de 24 horas:** Alta KYC regulada, configuración de eventos con SpotFlow IA y entrega de enlaces cifrados a todo el equipo RRPP sin frenar la programación del fin de semana. Ver [Comparativa y migración desde Fourvenues/Xceed/Nyxell](https://spotx.media/alternativa-fourvenues-xceed-nyxell/).
