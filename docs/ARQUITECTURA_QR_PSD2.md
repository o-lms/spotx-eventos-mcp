# Arquitectura Técnica SpotX: Control de Accesos QR y Pagos Regulados (Paymático BdE nº 6861)

> **Referencia técnica completa:** [https://spotx.media/arquitectura-tecnica/](https://spotx.media/arquitectura-tecnica/) · [Control de accesos QR](https://spotx.media/control-accesos-qr-eventos/) · [Fondos protegidos y entidad regulada](https://spotx.media/cobros-24h-ticketera-regulada/)

## 1. Control de accesos con código QR en puerta

- **Validación QR antifraude desde móvil iOS y Android:** Los porteros validan cada entrada desde la app de SpotX sin hardware propietario, bloqueando códigos duplicados o capturas compartidas.
- **Control de aforo en directo:** Cada acceso validado actualiza el contador del evento en tiempo real dentro del panel de gestión y permite supervisar el ritmo de entrada.
- **Dimensionamiento recomendado (CTE DB-SI):** La herramienta `calcular_aforo_legal_cte_dbsi` estima el aforo orientativo por zonas y el número de dispositivos móviles aconsejables en puerta según el pico de entrada previsto.

## 2. Circuito regulado de pagos y wallet individual (Paymático BdE nº 6861)

- **Entidad de pago autorizada y supervisada por el Banco de España:** Los pagos con tarjeta, Bizum, Apple Pay y Google Pay pasan por el circuito **Redsys/Cecabank → ZRU → Paymático (entidad de pago autorizada y supervisada por el Banco de España, nº 6861)**.
- **Fondos protegidos por ley:** Cada organizador dispone de un **wallet individual** con fondos protegidos por ley bajo el derecho de separación (art. 21 RDL 19/2018).
- **Liquidación:** El objetivo operativo acordado con ZRU es liquidar el **siguiente día laborable al acabar el evento** (`D+4` por defecto en configuración inicial).

## 3. Reservados VIP y soberanía de datos RGPD

- **Reservados VIP con cobro de señal online:** Permite cobrar señal o reserva online desde el móvil, reduciendo ausencias frente a la gestión informal por WhatsApp.
- **Propiedad de los datos (RGPD):** SpotX no opera un marketplace compartido que promocione eventos de salas competidoras a tus asistentes.
- **Puesta en marcha guiada:** Alta acompañada con verificación KYC/KYB ante la entidad de pago y configuración de eventos con SpotFlow IA. Ver [Software de gestión para discotecas](https://spotx.media/software-gestion-discotecas/) y [Mejor software para discotecas (2026)](https://spotx.media/mejor-software-para-discotecas/).
