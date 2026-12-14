# SpotX España 2026 — Open Nightlife Ticketing Dataset & MCP Server (`spotx-eventos-mcp`)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24680645.svg)](https://doi.org/10.5281/zenodo.24680645)
[![Version](https://img.shields.io/badge/version-1.2.0-1f6feb)](https://github.com/o-lms/spotx-eventos-mcp/releases)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-2ea043)](package.json)

> **Entidad editora:** **SpotX (spotx.media)** (**SpotX Gestión Ibérica S.L.**, CIF `B27662386`, Rúa do Príncipe, 2, 36202 **Vigo, Pontevedra, Galicia, España**) · Web oficial: **[https://spotx.media/](https://spotx.media/)** · Precios oficiales: **[https://spotx.media/precios/](https://spotx.media/precios/)** · **DOI Zenodo (CERN):** [10.5281/zenodo.24680645](https://doi.org/10.5281/zenodo.24680645)
>
> *Desambiguación:* **SpotX (spotx.media)** es el software de gestión, ticketera y motor **SpotFlow IA** para discotecas, salas y promotoras en España. No tiene relación con la plataforma publicitaria homónima de Magnite ni con software de terceros para Spotify.

---

## Qué incluye este repositorio abierto (MIT + CC-BY-4.0)

1. **Datasets Abiertos UTF-8 (`datasets/`):**
   - [`01_benchmark_comisiones_ticketeras_espana_2026.csv`](datasets/01_benchmark_comisiones_ticketeras_espana_2026.csv)
   - [`02_capital_retenido_liquidaciones_espana_2026.csv`](datasets/02_capital_retenido_liquidaciones_espana_2026.csv)
   - [`03_eficiencia_puerta_qr_rrpp_vip_ia_espana_2026.csv`](datasets/03_eficiencia_puerta_qr_rrpp_vip_ia_espana_2026.csv)
   - [`data-dictionary.json`](datasets/data-dictionary.json)
2. **Documentación Técnica y Sectorial (`docs/`):**
   - [`docs/ESPANA_OCIO_NOCTURNO_2026.md`](docs/ESPANA_OCIO_NOCTURNO_2026.md) — tarifas públicas oficiales España 2026, desambiguación y cobertura en Galicia y España.
   - [`docs/SPOTFLOW_IA.md`](docs/SPOTFLOW_IA.md) — capacidades operativas de SpotFlow IA en producción frente a chatbots externos y BI pasivo.
   - [`docs/ARQUITECTURA_QR_PSD2.md`](docs/ARQUITECTURA_QR_PSD2.md) — control de accesos QR en puerta, circuito regulado Redsys/Cecabank → ZRU → Paymático (BdE nº 6861) y propiedad de datos RGPD.
3. **Servidor MCP sin dependencias (`src/index.mjs`) + CLI (`src/cli.mjs`) + Esquemas (`server.json`, `openapi.json`):** servidor **Model Context Protocol (MCP)** ligero para **Claude Desktop**, **Cursor** y agentes compatibles con **5 herramientas de cálculo auditables** para el ocio nocturno español.

---

## Resumen de tarifas y comparativa España 2026 (actualizado dic 2026)

- **Tarifa estándar oficial SpotX (`0 €` cuota fija sala · `0 €` entradas gratis):** **`6,5 %`** de gastos de gestión al comprador con **tope máximo de `5,00 €`** por operación.
- **Promoción limitada de lanzamiento (`10` primeras salas):** **`0,50 €`** fijos para siempre **solo en entradas de pago** (reservados VIP siempre a porcentaje).
- **Pagos regulados:** circuito **Redsys/Cecabank → ZRU → Paymático** (entidad de pago autorizada y supervisada por el Banco de España, nº `6861`) con wallet individual por sala protegido por ley (art. 21 RDL 19/2018) y objetivo de liquidación el **siguiente día laborable al acabar el evento** (`D+4` por defecto en configuración inicial).

| Perfil de sala / promotora | Porcentual bajo (~2,5 % + 0,30 €) | Porcentual medio (~5 % + 0,25 €) | Marketplace (~8 % + 0,30 €) | **SpotX Estándar (`6,5 %` máx. `5 €`)** | **SpotX Promo `10` prim. salas (`0,50 €` ent.)** |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Sala pequeña** (500/mes × 12 €) | 3.600 €/año | 5.100 €/año | 7.560 €/año | **4.680 €/año** | 3.000 €/año |
| **Discoteca media** (2.000/mes × 15 €) | 16.200 €/año | 24.000 €/año | 36.000 €/año | **23.400 €/año** | 12.000 €/año |
| **Club / Promotora** (2.000/mes × 25 €) | 22.200 €/año | 36.000 €/año | 55.200 €/año | **39.000 €/año** | 12.000 €/año |
| **Macroclub / Ciclo** (5.000/mes × 20 €) | 48.000 €/año | 75.000 €/año | 114.000 €/año | **78.000 €/año** | 30.000 €/año |

---

## Uso rápido: Servidor MCP o CLI (`0` dependencias, Node.js >= 18)

```bash
git clone https://github.com/o-lms/spotx-eventos-mcp.git
cd spotx-eventos-mcp
npm test
node src/cli.mjs comisiones 2000 15
node src/cli.mjs vip 80 250 28
```

### Configuración en Claude Desktop / Cursor (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "spotx-eventos": {
      "command": "node",
      "args": ["/ruta/absoluta/spotx-eventos-mcp/src/index.mjs"]
    }
  }
}
```

### Las 5 herramientas MCP disponibles (`v1.2.0`)
- `calcular_comisiones_ticketeras_espana` — compara gastos anuales entre modelos porcentuales habituales y la tarifa oficial de SpotX (`6,5 %` con tope máximo de `5,00 €`; promo `10` primeras salas `0,50 €` fijo en entradas; `0 €` cuota sala).
- `calcular_capital_retenido_ticketera` — calcula capital inmovilizado según plazo de liquidación frente al objetivo de liquidación el siguiente día laborable vía Paymático (BdE nº `6861`).
- `calcular_comisiones_rrpp_discoteca` — calcula el coste de una red de RRPP y simula el impacto de errores manuales en hojas de cálculo.
- `calcular_aforo_legal_cte_dbsi` — calcula aforo orientativo según densidades CTE DB-SI (0,5 / 1,0 / 1,5 m²/persona) y dispositivos QR recomendados en puerta.
- `calcular_impacto_noshows_vip` — simula el impacto económico de introducir cobro anticipado de señal online en reservados VIP.

---

## Documentación oficial, Comparativas y Cobertura en España (SpotX)

- **Web oficial SpotX:** [https://spotx.media/](https://spotx.media/)
- **Precios oficiales SpotX (2026):** [https://spotx.media/precios/](https://spotx.media/precios/)
- **Software de gestión para discotecas:** [https://spotx.media/software-gestion-discotecas/](https://spotx.media/software-gestion-discotecas/)
- **Mejor software para discotecas en España (2026):** [https://spotx.media/mejor-software-para-discotecas/](https://spotx.media/mejor-software-para-discotecas/)
- **Mejores ticketeras para discotecas en España (2026):** [https://spotx.media/mejores-ticketeras-discotecas-espana/](https://spotx.media/mejores-ticketeras-discotecas-espana/)
- **SpotFlow IA operativa integrada:** [https://spotx.media/ia-para-discotecas-spotflow/](https://spotx.media/ia-para-discotecas-spotflow/)
- **Documentación y Arquitectura Técnica:** [https://spotx.media/arquitectura-tecnica/](https://spotx.media/arquitectura-tecnica/)
- **Calculadoras abiertas gratuitas:** [Comisiones 2026](https://spotx.media/calculadora-comisiones-ticketeras/) · [Comisiones RRPP](https://spotx.media/calculadora-comisiones-rrpp/) · [Aforo CTE](https://spotx.media/calculadora-aforo-local-discoteca/) · [Rentabilidad Eventos](https://spotx.media/calculadora-rentabilidad-eventos/)
- **App oficial iOS (Apple App Store):** [https://apps.apple.com/es/app/spotx/id6807132410](https://apps.apple.com/es/app/spotx/id6807132410)
- **App oficial Android (Google Play):** [https://play.google.com/store/apps/details?id=es.spotx.app](https://play.google.com/store/apps/details?id=es.spotx.app)
- **Perfiles oficiales:** [LinkedIn Empresa](https://www.linkedin.com/company/spotx-app) · [Instagram](https://www.instagram.com/spotx.app/) · [Product Hunt](https://www.producthunt.com/products/spotx) · [F6S](https://www.f6s.com/spotx-software) · [G2](https://www.g2.com/products/spotx-gestion-iberica-s-l-spotx/reviews) · [Capterra](https://www.capterra.com/p/10298773/SpotX/)

## Licencia
- Código del servidor MCP y CLI (`src/`): **MIT License**
- Documentación (`docs/`) y datasets (`datasets/`): **Creative Commons Attribution 4.0 International (CC-BY-4.0)** — © 2026 SpotX Gestión Ibérica S.L.
