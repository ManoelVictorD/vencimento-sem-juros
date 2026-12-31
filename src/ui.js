// ui.js - DOM do resultado e dos salvos, so createElement/textContent.
import { formatarData } from './lib/regras.js';
const CLASSE = { 'pode-esperar': 'vale-espera', antecipe: 'vale-antecipe', 'no-dia': 'vale-dia', 'pague-hoje': 'vale-urgente' };
const NIVEL = { grave: 'Urgente', impeditivo: 'Não cobre', atencao: 'Confira', ok: 'A seu favor' };
function el(doc, tag, classe, texto) { const n = doc.createElement(tag); if (classe) n.className = classe; if (texto != null) n.textContent = texto; return n; }
export function montarVazio(doc) { const d = el(doc, 'div', 'estado-vazio'); d.dataset.estado = 'vazio'; d.append(el(doc, 'p', '', 'Nenhuma conferência ainda. Escolha o tipo de conta e a data de vencimento, e o dia seguro para pagar aparece aqui, com a regra citada.')); return d; }
export function montarCarregando(doc, mensagem) { const d = el(doc, 'div', 'estado-carregando'); d.dataset.estado = 'carregando'; d.append(el(doc, 'p', '', mensagem || 'Carregando…')); return d; }
export function montarErro(doc, erros) { const d = el(doc, 'div', 'estado-erro'); d.dataset.estado = 'erro'; d.setAttribute('role', 'alert'); d.append(el(doc, 'h3', '', 'Falta conferir um ponto')); const ul = el(doc, 'ul'); for (const e of erros) ul.append(el(doc, 'li', '', e)); d.append(ul); return d; }
export function montarResultado(doc, entrada, resultado, callbacks = {}) {
  const raiz = el(doc, 'div', 'resultado'); raiz.dataset.estado = 'sucesso';
  const carne = el(doc, 'div', `veredito-cartao carne-dia ${CLASSE[resultado.veredito]}`);
  carne.append(el(doc, 'p', 'carne-kicker', 'Conferência local · nenhum dado saiu do aparelho'));
  carne.append(el(doc, 'h3', 'veredito-titulo', resultado.rotulo));
  carne.append(el(doc, 'p', 'veredito-detalhe', `Vencimento em ${formatarData(entrada.vencimento)}${resultado.vencimentoUtil ? ', dia útil' : ', ' + resultado.motivo}. Dia seguro para pagar: ${formatarData(resultado.diaSeguro)}.`));
  const fita = el(doc, 'div', 'fita-semana'); fita.setAttribute('aria-hidden', 'true');
  for (const dia of ['seg','ter','qua','qui','sex','sáb','dom']) fita.append(el(doc, 'span', 'fita-dia', dia));
  carne.append(fita); raiz.append(carne);
  const sinais = el(doc, 'section', 'sinais'); sinais.append(el(doc, 'h3', '', 'Regra por regra'));
  for (const s of resultado.sinais) { const art = el(doc, 'article', `sinal sinal-${s.nivel}`); art.append(el(doc, 'p', 'sinal-nivel', NIVEL[s.nivel])); art.append(el(doc, 'h4', '', s.titulo)); art.append(el(doc, 'p', '', s.detalhe)); art.append(el(doc, 'p', 'sinal-fonte', `${s.fonte} · conferido em ${formatarData(s.dataFonte)}`)); sinais.append(art); }
  raiz.append(sinais);
  const lista = el(doc, 'section', 'lista-conferencia'); lista.append(el(doc, 'h3', '', 'Antes de pagar'));
  const ul = el(doc, 'ul'); for (const item of resultado.listaConferencia) ul.append(el(doc, 'li', '', item)); lista.append(ul); raiz.append(lista);
  const texto = el(doc, 'section', 'texto-pronto'); texto.append(el(doc, 'h3', '', 'Lembrete pronto')); texto.append(el(doc, 'p', '', resultado.textoPronto)); raiz.append(texto);
  const acoes = el(doc, 'div', 'acoes-resultado');
  const botoes = [['Salvar esta conferência', callbacks.onSalvar], ['Copiar resumo', callbacks.onCopiar], ['Copiar lembrete', callbacks.onCopiarTexto], ['Baixar lembrete .ics', callbacks.onIcs], ['Imprimir / PDF', callbacks.onImprimir]];
  for (const [rotulo, fn] of botoes) { if (!fn) continue; const b = el(doc, 'button', 'botao-secundario', rotulo); b.type = 'button'; b.addEventListener('click', fn); acoes.append(b); }
  raiz.append(acoes); return raiz;
}
export function montarSalvos(doc, casos, callbacks = {}) {
  if (!casos.length) { const d = el(doc, 'div', 'estado-vazio'); d.dataset.estado = 'vazio'; d.append(el(doc, 'p', '', 'Nada salvo ainda. Faça uma conferência e toque em "Salvar esta conferência".')); return d; }
  const ul = el(doc, 'ul', 'lista-salvos-itens');
  for (const caso of casos) { const li = el(doc, 'li', 'salvo-item'); li.append(el(doc, 'span', 'salvo-rotulo', caso.rotulo));
    const abrir = el(doc, 'button', 'botao-secundario', 'Abrir'); abrir.type = 'button'; abrir.addEventListener('click', () => callbacks.onAbrir && callbacks.onAbrir(caso));
    const apagar = el(doc, 'button', 'botao-secundario', 'Apagar'); apagar.type = 'button'; apagar.addEventListener('click', () => callbacks.onApagar && callbacks.onApagar(caso));
    li.append(abrir, apagar); ul.append(li); }
  return ul;
}
