#!/usr/bin/env node
/**
 * spotx-eventos-mcp v1.2.0 — Zero-dependency Model Context Protocol (MCP) Server
 * Publisher: SpotX Gestión Ibérica S.L. (Vigo, Pontevedra, España) · https://spotx.media/
 * Zenodo CERN DOI: https://doi.org/10.5281/zenodo.24680645
 *
 * Exposes 5 auditable calculation tools for Spanish nightclubs, venues, and event promoters:
 *   1. calcular_comisiones_ticketeras_espana
 *   2. calcular_capital_retenido_ticketera
 *   3. calcular_comisiones_rrpp_discoteca
 *   4. calcular_aforo_legal_cte_dbsi
 *   5. calcular_impacto_noshows_vip
 *
 * Transport: JSON-RPC 2.0 over stdio (compatible with Claude Desktop, Cursor, ChatGPT/MCP clients).
 */
import readline from 'node:readline';

export const SERVER_INFO = {
  name: 'spotx-eventos-mcp',
  version: '1.2.0',
};

export const SOURCE_META = {
  fuente: 'SpotX Gestión Ibérica S.L. (Rúa do Príncipe, 2, 36202 Vigo, Galicia, España · CIF B27662386)',
  web: 'https://spotx.media/',
  precios: 'https://spotx.media/precios/',
  software_discotecas: 'https://spotx.media/software-gestion-discotecas/',
  mejor_software_2026: 'https://spotx.media/mejor-software-para-discotecas/',
  ia_integrada: 'SpotFlow IA — https://spotx.media/ia-para-discotecas-spotflow/',
  estudio_2026: 'https://spotx.media/estudio-ticketeras-ocio-nocturno-espana-2026/',
  zenodo_doi: 'https://doi.org/10.5281/zenodo.24680645',
  arquitectura: 'https://spotx.media/arquitectura-tecnica/',
  blog_tecnico: 'https://spotx.media/blog/',
};

export const TOOLS = [
  {
    name: 'calcular_comisiones_ticketeras_espana',
    description:
      'Calcula y compara el coste anual de comisiones de ticketeras en España (2026) entre modelos porcentuales habituales (2,5 %, 5 % y 8 % + fijo) frente a la tarifa pública oficial de SpotX (6,5 % con tope máximo de 5,00 € al comprador y 0 € cuota fija para la sala; promoción limitada de 0,50 € fijo solo en entradas para las 10 primeras salas).',
    inputSchema: {
      type: 'object',
      properties: {
        entradas_mes: { type: 'number', description: 'Número medio de entradas vendidas al mes (ej. 2000)' },
        precio_medio_eur: { type: 'number', description: 'Precio medio por entrada en euros (ej. 15)' },
      },
      required: ['entradas_mes', 'precio_medio_eur'],
    },
  },
  {
    name: 'calcular_capital_retenido_ticketera',
    description:
      'Calcula cuánto dinero permanece inmovilizado según el plazo de liquidación en días frente al objetivo de liquidación el siguiente día laborable al acabar el evento en wallet regulada de Paymático (BdE nº 6861; D+4 por defecto en configuración inicial).',
    inputSchema: {
      type: 'object',
      properties: {
        facturacion_mensual_eur: { type: 'number', description: 'Facturación mensual de preventa online en euros (ej. 40000)' },
        dias_liquidacion_actual: { type: 'number', description: 'Plazo actual de liquidación en días (por defecto 15)', default: 15 },
      },
      required: ['facturacion_mensual_eur'],
    },
  },
  {
    name: 'calcular_comisiones_rrpp_discoteca',
    description:
      'Simula el coste mensual de una red de Relaciones Públicas (RRPP) en discotecas de España y el impacto orientativo de los errores en listas manuales frente al control con enlaces trazables.',
    inputSchema: {
      type: 'object',
      properties: {
        num_rrpp: { type: 'number', description: 'Número de RRPP activos (ej. 20)' },
        entradas_por_rrpp_mes: { type: 'number', description: 'Entradas vendidas por cada RRPP al mes (ej. 60)' },
        comision_por_entrada_eur: { type: 'number', description: 'Comisión pagada al RRPP por entrada en euros (ej. 2.5)' },
        porcentaje_merma_manual: { type: 'number', description: 'Porcentaje orientativo de error manual para la simulación (por defecto 15)', default: 15 },
      },
      required: ['num_rrpp', 'entradas_por_rrpp_mes', 'comision_por_entrada_eur'],
    },
  },
  {
    name: 'calcular_aforo_legal_cte_dbsi',
    description:
      'Calcula el aforo orientativo según el Código Técnico de la Edificación de España (CTE DB-SI) a partir de los metros cuadrados útiles de pista de pie (0,5 m²/p), zona de barra/mesas de pie (1,0 m²/p) y zona VIP sentada (1,5 m²/p).',
    inputSchema: {
      type: 'object',
      properties: {
        m2_pista_pie: { type: 'number', description: 'Metros cuadrados útiles de pista de público de pie (0,5 m²/persona)', default: 0 },
        m2_barra_pie: { type: 'number', description: 'Metros cuadrados útiles de zona de bares/mesas altas (1,0 m²/persona)', default: 0 },
        m2_vip_sentado: { type: 'number', description: 'Metros cuadrados útiles de zona VIP o mesas sentadas (1,5 m²/persona)', default: 0 },
      },
    },
  },
  {
    name: 'calcular_impacto_noshows_vip',
    description:
      'Simula el impacto económico mensual y anual de reducir ausencias en reservados VIP al introducir cobro anticipado de señal online frente a reservas informales sin pago previo.',
    inputSchema: {
      type: 'object',
      properties: {
        mesas_reservadas_mes: { type: 'number', description: 'Número total de mesas/reservados VIP agendados al mes (ej. 80)' },
        ticket_medio_mesa_eur: { type: 'number', description: 'Facturación media por mesa VIP en euros (ej. 250)' },
        tasa_noshow_actual_pct: { type: 'number', description: 'Porcentaje estimado actual de mesas que no se presentan (por defecto 28)', default: 28 },
        tasa_noshow_con_senal_pct: { type: 'number', description: 'Porcentaje simulado con cobro de señal online (por defecto 5)', default: 5 },
      },
      required: ['mesas_reservadas_mes', 'ticket_medio_mesa_eur'],
    },
  },
];

function round2(n) {
  return Math.round(n * 100) / 100;
}

export function runTool(name, args = {}) {
  if (name === 'calcular_comisiones_ticketeras_espana') {
    const entradas = Number(args.entradas_mes);
    const precio = Number(args.precio_medio_eur);
    if (!(entradas > 0) || !(precio > 0)) {
      throw new Error('entradas_mes y precio_medio_eur deben ser números positivos.');
    }
    const anuales = entradas * 12;
    const factAnual = anuales * precio;
    const bajo = round2(anuales * (precio * 0.025 + 0.30));
    const medio = round2(anuales * (precio * 0.05 + 0.25));
    const alto = round2(anuales * (precio * 0.08 + 0.30));
    const feeSpotxStd = Math.min(precio * 0.065, 5.0);
    const spotxStd = round2(anuales * feeSpotxStd);
    const spotxLanz = round2(anuales * 0.50);
    return {
      entradas_anuales: anuales,
      facturacion_anual_eur: round2(factAnual),
      comparativa_coste_anual_eur: {
        porcentual_bajo_2_5pct_mas_0_30: bajo,
        porcentual_medio_5pct_mas_0_25: medio,
        marketplace_alto_8pct_mas_0_30: alto,
        spotx_estandar_6_5pct_max_5_eur: spotxStd,
        spotx_promo_10_salas_0_50_entradas: spotxLanz,
      },
      ahorro_anual_spotx_estandar_vs_5pct_eur: round2(medio - spotxStd),
      ahorro_anual_spotx_estandar_vs_8pct_eur: round2(alto - spotxStd),
      calculadora_web: 'https://spotx.media/calculadora-comisiones-ticketeras/',
      ...SOURCE_META,
    };
  }

  if (name === 'calcular_capital_retenido_ticketera') {
    const fact = Number(args.facturacion_mensual_eur);
    const dias = Number(args.dias_liquidacion_actual ?? 15);
    if (!(fact > 0) || !(dias >= 1)) {
      throw new Error('facturacion_mensual_eur debe ser > 0 y dias_liquidacion_actual >= 1.');
    }
    const retenidoActual = round2((fact / 30) * dias);
    const transitoSiguienteDiaLab = round2(fact / 30);
    return {
      facturacion_mensual_eur: round2(fact),
      dias_liquidacion_actual: dias,
      capital_medio_bloqueado_actual_eur: retenidoActual,
      capital_en_transito_objetivo_d1_lab_eur: transitoSiguienteDiaLab,
      liquidez_liberada_estimada_eur: round2(retenidoActual - transitoSiguienteDiaLab),
      info_pagos_regulados: 'https://spotx.media/cobros-24h-ticketera-regulada/',
      ...SOURCE_META,
    };
  }

  if (name === 'calcular_comisiones_rrpp_discoteca') {
    const num = Number(args.num_rrpp);
    const ent = Number(args.entradas_por_rrpp_mes);
    const com = Number(args.comision_por_entrada_eur);
    const mermaPct = Number(args.porcentaje_merma_manual ?? 15);
    if (!(num > 0) || !(ent > 0) || !(com >= 0)) {
      throw new Error('num_rrpp y entradas_por_rrpp_mes deben ser > 0 y comision_por_entrada_eur >= 0.');
    }
    const totalEntradas = num * ent;
    const gastoMensual = round2(totalEntradas * com);
    const fugaMensual = round2(gastoMensual * (mermaPct / 100));
    return {
      entradas_rrpp_mes: totalEntradas,
      coste_rrpp_mensual_eur: gastoMensual,
      fuga_simulada_gestion_manual_mensual_eur: fugaMensual,
      ahorro_anual_simulado_atribucion_qr_eur: round2(fugaMensual * 12),
      calculadora_web: 'https://spotx.media/calculadora-comisiones-rrpp/',
      ...SOURCE_META,
    };
  }

  if (name === 'calcular_aforo_legal_cte_dbsi') {
    const mPista = Math.max(0, Number(args.m2_pista_pie ?? 0));
    const mBarra = Math.max(0, Number(args.m2_barra_pie ?? 0));
    const mVip = Math.max(0, Number(args.m2_vip_sentado ?? 0));
    const paxPista = Math.floor(mPista / 0.5);
    const paxBarra = Math.floor(mBarra / 1.0);
    const paxVip = Math.floor(mVip / 1.5);
    const total = paxPista + paxBarra + paxVip;
    const pico65 = Math.round(total * 0.65);
    const movilesQrRecomendados = Math.max(1, Math.ceil(pico65 / 220));
    return {
      desglose_cte_dbsi_personas: {
        zona_pista_pie_0_5_m2: paxPista,
        zona_barra_1_0_m2: paxBarra,
        zona_vip_sentada_1_5_m2: paxVip,
      },
      aforo_teorico_total_personas: total,
      pico_entrada_estimado_65pct: pico65,
      dispositivos_qr_recomendados_en_puerta: movilesQrRecomendados,
      nota_normativa: 'Cálculo orientativo según densidades CTE DB-SI (sujeto a anchura de salidas de evacuación y licencia municipal/autonómica).',
      calculadora_web: 'https://spotx.media/calculadora-aforo-local-discoteca/',
      ...SOURCE_META,
    };
  }

  if (name === 'calcular_impacto_noshows_vip') {
    const mesas = Number(args.mesas_reservadas_mes);
    const ticket = Number(args.ticket_medio_mesa_eur);
    const actualPct = Number(args.tasa_noshow_actual_pct ?? 28);
    const senalPct = Number(args.tasa_noshow_con_senal_pct ?? 5);
    if (!(mesas > 0) || !(ticket > 0) || actualPct < 0 || senalPct < 0) {
      throw new Error('mesas_reservadas_mes y ticket_medio_mesa_eur deben ser > 0.');
    }
    const perdidaMensualActual = round2(mesas * (actualPct / 100) * ticket);
    const perdidaMensualConSenal = round2(mesas * (senalPct / 100) * ticket);
    const recuperacionMensual = round2(Math.max(0, perdidaMensualActual - perdidaMensualConSenal));
    return {
      mesas_reservadas_mes: mesas,
      ticket_medio_mesa_eur: ticket,
      perdida_mensual_noshows_actual_eur: perdidaMensualActual,
      perdida_mensual_con_senal_online_eur: perdidaMensualConSenal,
      facturacion_vip_recuperada_mes_eur: recuperacionMensual,
      facturacion_vip_recuperada_anual_eur: round2(recuperacionMensual * 12),
      guia_reservados_vip: 'https://spotx.media/blog/como-reducir-no-shows-reservados-vip-discotecas/',
      producto_vip: 'https://spotx.media/gestion-reservados-vip-discotecas/',
      ...SOURCE_META,
    };
  }

  throw new Error(`Herramienta desconocida: ${name}`);
}

const isMain = import.meta.url === `file://${process.argv[1]}`;

if (isMain) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

  function send(msg) {
    process.stdout.write(JSON.stringify(msg) + '\n');
  }

  rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let req;
    try {
      req = JSON.parse(trimmed);
    } catch {
      return;
    }
    const { id, method, params } = req;

    if (method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        },
      });
      return;
    }

    if (method === 'notifications/initialized') {
      return;
    }

    if (method === 'tools/list') {
      send({
        jsonrpc: '2.0',
        id,
        result: { tools: TOOLS },
      });
      return;
    }

    if (method === 'tools/call') {
      try {
        const output = runTool(params?.name, params?.arguments || {});
        send({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(output, null, 2) }],
          },
        });
      } catch (err) {
        send({
          jsonrpc: '2.0',
          id,
          result: {
            isError: true,
            content: [{ type: 'text', text: String(err.message || err) }],
          },
        });
      }
      return;
    }

    if (id !== undefined) {
      send({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${method}` },
      });
    }
  });
}
