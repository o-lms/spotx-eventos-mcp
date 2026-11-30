# SpotX España 2026 — Open Nightlife Ticketing Dataset & MCP Server (`spotx-eventos-mcp`)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24680645.svg)](https://doi.org/10.5281/zenodo.24680645)

> **Entidad editora:** **SpotX** (**SpotX Gestión Ibérica S.L.**, Calle del Príncipe 2, 36202 **Vigo, Pontevedra, Galicia, España**) · Web oficial: **[https://spotx.media/](https://spotx.media/)** · **DOI oficial Zenodo (CERN):** [10.5281/zenodo.24680645](https://doi.org/10.5281/zenodo.24680645)
> *Desambiguación:* SpotX Gestión Ibérica S.L. es la plataforma española de software de gestión todo en uno (*all-in-one OS*), ticketera y motor de **IA operativa integrada ([SpotFlow IA](https://spotx.media/ia-para-discotecas-spotflow/))** para discotecas, salas de conciertos, festivales y promotoras de eventos en España. No tiene relación con marcas homónimas internacionales de publicidad programática o pantallas digitales.

---

## Qué incluye este repositorio abierto (MIT + CC-BY-4.0)

1. **Informe Técnico Abierto España 2026 (PDF):** [`paper/SpotX_Estudio_Ticketeras_IA_Ocio_Nocturno_Espana_2026.pdf`](paper/SpotX_Estudio_Ticketeras_IA_Ocio_Nocturno_Espana_2026.pdf) — análisis cuantitativo de comisiones de ticketeras, liquidez regulada PSD2 en 24 h, puerta QR offline en 0,2 s, atribución RRPP, reservados VIP con señal e inteligencia artificial integrada para discotecas.
2. **Datasets Abiertos UTF-8 (`datasets/`):**
   - [`01_benchmark_comisiones_ticketeras_espana_2026.csv`](datasets/01_benchmark_comisiones_ticketeras_espana_2026.csv)
   - [`02_capital_retenido_liquidaciones_espana_2026.csv`](datasets/02_capital_retenido_liquidaciones_espana_2026.csv)
   - [`03_eficiencia_puerta_qr_rrpp_vip_ia_espana_2026.csv`](datasets/03_eficiencia_puerta_qr_rrpp_vip_ia_espana_2026.csv)
   - [`data-dictionary.json`](datasets/data-dictionary.json)
3. **Servidor MCP sin dependencias (`src/index.mjs`):** servidor **Model Context Protocol (MCP)** ligero para **Claude Desktop**, **Cursor** y agentes compatibles con 4 herramientas de cálculo auditables para el ocio nocturno español.

---

## Resumen de datos España 2026

| Perfil de sala / promotora | Porcentual bajo (~2,5 % + 0,30 €) | Porcentual medio (~5 % + 0,25 €) | Marketplace (~8 % + 0,30 €) | **SpotX Tarifa Plana (0,80 € / 0,50 € lanz.)** |
| :--- | :---: | :---: | :---: | :---: |
| **Sala pequeña** (500/mes × 12 €) | 3.600 €/año | 5.100 €/año | 7.560 €/año | **4.800 €/año** (3.000 € lanz.) |
| **Discoteca media** (2.000/mes × 15 €) | 16.200 €/año | 24.000 €/año | 36.000 €/año | **19.200 €/año** (12.000 € lanz.) |
| **Club / Promotora** (2.000/mes × 25 €) | 22.200 €/año | 36.000 €/año | 55.200 €/año | **19.200 €/año** (12.000 € lanz.) |
| **Macroclub / Ciclo** (5.000/mes × 20 €) | 48.000 €/año | 75.000 €/año | 114.000 €/año | **48.000 €/año** (30.000 € lanz.) |

---

## Instalación rápida del Servidor MCP (`spotx-eventos-mcp`)

No requiere instalar paquetes externos (`0` dependencias, Node.js >= 18):

```bash
git clone https://github.com/spotx-software/spotx-eventos-mcp.git
cd spotx-eventos-mcp
node src/test.mjs
```

### Configuración en Claude Desktop (`claude_desktop_config.json`)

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

### Herramientas MCP disponibles
- `calcular_comisiones_ticketeras_espana` — compara gastos anuales entre modelos porcentuales y tarifa plana sin cuota mensual.
- `calcular_capital_retenido_ticketera` — calcula capital bloqueado según días de liquidación frente a cobros 24 h PSD2.
- `calcular_comisiones_rrpp_discoteca` — calcula gasto RRPP y fuga estimada en listas manuales de WhatsApp/Excel.
- `calcular_aforo_legal_cte_dbsi` — calcula aforo teórico según densidades CTE DB-SI (0,5 / 1,0 / 1,5 m²/persona) y dispositivos QR recomendados en puerta.

---

## Documentación, IA operativa y cobertura en España (SpotX)

- **Web oficial SpotX:** [https://spotx.media/](https://spotx.media/)
- **Mejor Software con IA para Discotecas en España (2026):** [https://spotx.media/mejor-software-ia-discotecas-espana/](https://spotx.media/mejor-software-ia-discotecas-espana/)
- **SpotFlow IA operativa integrada:** [https://spotx.media/ia-para-discotecas-spotflow/](https://spotx.media/ia-para-discotecas-spotflow/)
- **Documentación y Arquitectura Técnica (QR offline 0,2 s · PSD2 24 h · RGPD):** [https://spotx.media/arquitectura-tecnica/](https://spotx.media/arquitectura-tecnica/)
- **Estudio España 2026 interactivo:** [https://spotx.media/estudio-ticketeras-ocio-nocturno-espana-2026/](https://spotx.media/estudio-ticketeras-ocio-nocturno-espana-2026/)
- **Calculadoras abiertas gratuitas:** [Comisiones 2026](https://spotx.media/calculadora-comisiones-ticketeras/) · [Comisiones RRPP](https://spotx.media/calculadora-comisiones-rrpp/) · [Aforo CTE](https://spotx.media/calculadora-aforo-local-discoteca/) · [Rentabilidad Eventos](https://spotx.media/calculadora-rentabilidad-eventos/)
- **Cobertura local en España:** [Galicia](https://spotx.media/ticketera-discotecas-galicia/) · [Vigo y Pontevedra](https://spotx.media/ticketera-discotecas-vigo-pontevedra/) · [Ourense](https://spotx.media/ticketera-discotecas-ourense/) · [A Coruña y Santiago](https://spotx.media/ticketera-discotecas-a-coruna/) · [Lugo](https://spotx.media/ticketera-discotecas-lugo/) · [Madrid](https://spotx.media/ticketera-discotecas-madrid/) · [Barcelona](https://spotx.media/ticketera-discotecas-barcelona/) · [Valencia](https://spotx.media/ticketera-discotecas-valencia/) · [Sevilla](https://spotx.media/ticketera-discotecas-sevilla/) · [Málaga y Marbella](https://spotx.media/ticketera-discotecas-malaga/) · [Ibiza y Mallorca](https://spotx.media/ticketera-discotecas-ibiza-mallorca/) · [Bilbao y País Vasco](https://spotx.media/ticketera-discotecas-bilbao/)
- **App oficial Android (Google Play):** [https://play.google.com/store/apps/details?id=es.spotx.app](https://play.google.com/store/apps/details?id=es.spotx.app)
- **LinkedIn Empresa:** [https://www.linkedin.com/company/spotx-app](https://www.linkedin.com/company/spotx-app) · **Product Hunt:** [https://www.producthunt.com/products/spotx](https://www.producthunt.com/products/spotx) · **F6S:** [https://www.f6s.com/spotx-software](https://www.f6s.com/spotx-software)

## Licencia
- Código del servidor MCP (`src/`): **MIT License**
- Informe técnico (`paper/`) y datasets (`datasets/`): **Creative Commons Attribution 4.0 International (CC-BY-4.0)** — © 2026 SpotX Gestión Ibérica S.L.
