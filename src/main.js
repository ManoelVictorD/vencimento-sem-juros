// main.js - fiação da interface, tudo local.
import { avaliar, gerarIcs } from './lib/regras.js';
import { lerParametros, textoSeguro } from './lib/validators.js';
import { lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos } from './lib/store.js';
import { montarRelatorio } from './lib/relatorio.js';
import { montarResultado, montarVazio, montarErro, montarSalvos, montarCarregando } from './ui.js';
import { atualizarSelo, pedirPersistencia, registrarSyncPeriodico } from './lib/pwa.js';
const $ = (id) => /** @type {HTMLInputElement} */ (document.getElementById(id));
const params = lerParametros(window.location.search);
function toast(m) { const c = $('toast'); c.textContent = m; c.classList.add('visivel'); window.setTimeout(() => c.classList.remove('visivel'), 3200); }
function radioValor(nome) { const m = document.querySelector(`input[name="${nome}"]:checked`); return m ? /** @type {HTMLInputElement} */ (m).value : ''; }
function marcarRadio(nome, valor) { for (const o of document.querySelectorAll(`input[name="${nome}"]`)) /** @type {HTMLInputElement} */ (o).checked = /** @type {HTMLInputElement} */ (o).value === valor; }
function lerFormulario() { return { tipoConta: radioValor('tipoConta'), canal: radioValor('canal'), vencimento: $('vencimento').value, valor: textoSeguro($('valor').value, 20), descricao: textoSeguro($('descricao').value, 60) }; }
function preencher(e) { marcarRadio('tipoConta', e.tipoConta); marcarRadio('canal', e.canal); $('vencimento').value = e.vencimento; $('valor').value = e.valor; $('descricao').value = e.descricao; }
function consultar(entrada) {
  const doc = /** @type {any} */ (document);
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof doc.startViewTransition === 'function' && !reduzido) {
    const tr = doc.startViewTransition(() => aplicarConsulta(entrada));
    tr.ready.catch(() => {}); tr.updateCallbackDone.catch(() => {}); tr.finished.catch(() => {});
    return;
  }
  aplicarConsulta(entrada);
}
function aplicarConsulta(entrada) {
  const destino = $('resultado'); const resultado = avaliar(entrada, new Date().toISOString().slice(0, 10));
  destino.replaceChildren();
  if (!resultado.ok) { destino.append(montarErro(document, resultado.erros)); return; }
  destino.append(montarResultado(document, entrada, resultado, {
    onSalvar: () => { const r = salvarCaso(window.localStorage, { id: `caso-${Date.now()}`, rotulo: `${entrada.descricao || 'Conta'} · vence ${entrada.vencimento} · dia seguro ${resultado.diaSeguro}`, salvoEm: new Date().toISOString(), entrada });
      if (r.ok) { renderizarSalvos(); toast('Conferência salva neste aparelho.'); pedirPersistencia(navigator.storage).then((s) => { if (s === 'negada') toast('Salvo. Exporte para guardar se o navegador limpar dados locais.'); }); } else mostrarErroSalvos(r.erro); },
    onCopiar: async () => { try { await navigator.clipboard.writeText(montarRelatorio(entrada, resultado)); toast('Resumo copiado.'); } catch { toast('Não consegui copiar. Use Imprimir / PDF.'); } },
    onCopiarTexto: async () => { try { await navigator.clipboard.writeText(resultado.textoPronto); toast('Lembrete copiado.'); } catch { toast('Selecione o texto e copie.'); } },
    onIcs: () => { const blob = new Blob([gerarIcs(entrada, resultado)], { type: 'text/calendar' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'vencimento-sem-juros.ics'; a.click(); URL.revokeObjectURL(url); },
    onImprimir: () => window.print(),
  }));
}
function mostrarErroSalvos(m) { const c = $('erro-salvos'); c.textContent = m; c.hidden = !m; }
function renderizarSalvos() { const casos = lerCasos(window.localStorage); atualizarSelo(/** @type {any} */ (navigator), casos.length);
  $('lista-salvos').replaceChildren(montarSalvos(document, casos, { onAbrir: (caso) => { preencher(caso.entrada); consultar(caso.entrada); }, onApagar: (caso) => { const r = apagarCaso(window.localStorage, caso.id); if (r.ok) renderizarSalvos(); else mostrarErroSalvos(r.erro); } })); }
function iniciar() {
  $('resultado').replaceChildren(montarVazio(document)); renderizarSalvos();
  $('form-conferencia').addEventListener('submit', (ev) => { ev.preventDefault(); consultar(lerFormulario()); });
  $('botao-exemplo').addEventListener('click', () => { const ex = { tipoConta: 'consumo', canal: 'app', vencimento: '2026-12-25', valor: '189,90', descricao: 'conta de luz' }; preencher(ex); consultar(ex); });
  $('exportar').addEventListener('click', () => { const blob = new Blob([exportarCasos(lerCasos(window.localStorage))], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'vencimento-sem-juros-salvos.json'; a.click(); URL.revokeObjectURL(url); });
  $('importar').addEventListener('change', async (ev) => { const arquivo = /** @type {HTMLInputElement} */ (ev.target).files?.[0]; if (!arquivo) return;
    if (arquivo.size > 200000) { mostrarErroSalvos('Arquivo grande demais (limite de 200 mil caracteres).'); return; }
    const lista = $('lista-salvos'); lista.setAttribute('aria-busy', 'true'); lista.replaceChildren(montarCarregando(document, 'Carregando conferências importadas…'));
    const r = importarCasos(await arquivo.text()); lista.setAttribute('aria-busy', 'false');
    if (!r.ok) { mostrarErroSalvos(r.erro); renderizarSalvos(); return; }
    mostrarErroSalvos(''); for (const caso of r.casos) salvarCaso(window.localStorage, caso); renderizarSalvos(); toast('Conferências importadas.'); });
  if (params.exemplo) $('botao-exemplo').click();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').then((reg) => registrarSyncPeriodico(reg, navigator.permissions)).catch(() => {});
}
iniciar();
