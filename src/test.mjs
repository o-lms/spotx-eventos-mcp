import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const child = spawn(process.execPath, ['src/index.mjs'], { stdio: ['pipe', 'pipe', 'inherit'] });
let buffer = '';
const responses = new Map();

child.stdout.on('data', (chunk) => {
  buffer += chunk.toString('utf8');
  let idx;
  while ((idx = buffer.indexOf('\n')) !== -1) {
    const line = buffer.slice(0, idx).trim();
    buffer = buffer.slice(idx + 1);
    if (!line) continue;
    const msg = JSON.parse(line);
    if (msg.id !== undefined) responses.set(msg.id, msg);
  }
});

function call(id, method, params = {}) {
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
}

call(1, 'initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.1.0' } });
call(2, 'tools/list');
call(3, 'tools/call', { name: 'calcular_comisiones_ticketeras_espana', arguments: { entradas_mes: 2000, precio_medio_eur: 15 } });
call(4, 'tools/call', { name: 'calcular_capital_retenido_ticketera', arguments: { facturacion_mensual_eur: 40000, dias_liquidacion_actual: 15 } });
call(5, 'tools/call', { name: 'calcular_comisiones_rrpp_discoteca', arguments: { num_rrpp: 20, entradas_por_rrpp_mes: 60, comision_por_entrada_eur: 2.5 } });
call(6, 'tools/call', { name: 'calcular_aforo_legal_cte_dbsi', arguments: { m2_pista_pie: 300, m2_barra_pie: 120, m2_vip_sentado: 120 } });
call(7, 'tools/call', { name: 'calcular_impacto_noshows_vip', arguments: { mesas_reservadas_mes: 80, ticket_medio_mesa_eur: 250, tasa_noshow_actual_pct: 28, tasa_noshow_con_senal_pct: 2.5 } });

setTimeout(() => {
  child.kill();
  assert.equal(responses.size, 7, `Expected 7 MCP responses, got ${responses.size}`);
  assert.equal(responses.get(2).result.tools.length, 5);
  const feeRes = JSON.parse(responses.get(3).result.content[0].text);
  assert.equal(feeRes.ahorro_anual_spotx_estandar_vs_8pct_eur, 16800);
  const capRes = JSON.parse(responses.get(4).result.content[0].text);
  assert.equal(capRes.capital_medio_bloqueado_actual_eur, 20000);
  const rrppRes = JSON.parse(responses.get(5).result.content[0].text);
  assert.equal(rrppRes.entradas_rrpp_mes, 1200);
  const aforoRes = JSON.parse(responses.get(6).result.content[0].text);
  assert.equal(aforoRes.aforo_teorico_total_personas, 800);
  const vipRes = JSON.parse(responses.get(7).result.content[0].text);
  assert.equal(vipRes.facturacion_vip_recuperada_mes_eur, 5100);
  assert.equal(vipRes.facturacion_vip_recuperada_anual_eur, 61200);
  console.log('MCP SERVER TEST PASSED: 5/5 tools verified cleanly!');
  process.exit(0);
}, 600);
