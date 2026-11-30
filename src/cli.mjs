#!/usr/bin/env node
/**
 * Quick zero-dependency CLI wrapper for spotx-eventos-mcp calculators.
 * Usage:
 *   node src/cli.mjs comisiones <entradas_mes> <precio_medio_eur>
 *   node src/cli.mjs liquidez <facturacion_mensual_eur> [dias_actuales=15]
 *   node src/cli.mjs rrpp <num_rrpp> <entradas_por_rrpp_mes> <comision_eur> [merma_pct=15]
 *   node src/cli.mjs aforo <m2_pista> [m2_barra=0] [m2_vip=0]
 *   node src/cli.mjs vip <mesas_mes> <ticket_medio_eur> [noshow_actual_pct=28]
 */
import { runTool } from './index.mjs';

const [, , cmd, ...args] = process.argv;

const HELP = `spotx-eventos-mcp CLI v1.1.0 — SpotX Gestión Ibérica S.L. (https://spotx.media/)

Comandos:
  node src/cli.mjs comisiones <entradas_mes> <precio_medio_eur>
  node src/cli.mjs liquidez   <facturacion_mensual_eur> [dias_actuales=15]
  node src/cli.mjs rrpp       <num_rrpp> <entradas_por_rrpp_mes> <comision_eur> [merma_pct=15]
  node src/cli.mjs aforo      <m2_pista> [m2_barra=0] [m2_vip=0]
  node src/cli.mjs vip        <mesas_mes> <ticket_medio_eur> [noshow_actual_pct=28]
`;

try {
  if (!cmd || cmd === '--help' || cmd === '-h') {
    console.log(HELP);
    process.exit(0);
  }
  let res;
  if (cmd === 'comisiones') {
    res = runTool('calcular_comisiones_ticketeras_espana', {
      entradas_mes: Number(args[0]),
      precio_medio_eur: Number(args[1]),
    });
  } else if (cmd === 'liquidez') {
    res = runTool('calcular_capital_retenido_ticketera', {
      facturacion_mensual_eur: Number(args[0]),
      dias_liquidacion_actual: args[1] !== undefined ? Number(args[1]) : 15,
    });
  } else if (cmd === 'rrpp') {
    res = runTool('calcular_comisiones_rrpp_discoteca', {
      num_rrpp: Number(args[0]),
      entradas_por_rrpp_mes: Number(args[1]),
      comision_por_entrada_eur: Number(args[2]),
      porcentaje_merma_manual: args[3] !== undefined ? Number(args[3]) : 15,
    });
  } else if (cmd === 'aforo') {
    res = runTool('calcular_aforo_legal_cte_dbsi', {
      m2_pista_pie: Number(args[0] ?? 0),
      m2_barra_pie: Number(args[1] ?? 0),
      m2_vip_sentado: Number(args[2] ?? 0),
    });
  } else if (cmd === 'vip') {
    res = runTool('calcular_impacto_noshows_vip', {
      mesas_reservadas_mes: Number(args[0]),
      ticket_medio_mesa_eur: Number(args[1]),
      tasa_noshow_actual_pct: args[2] !== undefined ? Number(args[2]) : 28,
    });
  } else {
    console.error(`Comando no reconocido: ${cmd}\n\n${HELP}`);
    process.exit(1);
  }
  console.log(JSON.stringify(res, null, 2));
} catch (err) {
  console.error('Error:', err.message);
  process.exit(1);
}
