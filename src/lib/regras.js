// regras.js - núcleo puro: dia útil, dia seguro e veredito.
import { FERIADOS, DIAS_SEM_EXPEDIENTE, OPCOES, REGRAS } from './dados.js';
const DIA = 86400000;
export function parseData(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const d = new Date(iso + 'T12:00:00Z');
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== iso ? null : d;
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  return d.toISOString().slice(0, 10).split('-').reverse().join('/');
}
function isoDe(d) { return d.toISOString().slice(0, 10); }
export function ehDiaUtil(iso) {
  const d = parseData(iso); if (!d) return false;
  const semana = d.getUTCDay();
  return semana !== 0 && semana !== 6 && !FERIADOS.has(iso) && !DIAS_SEM_EXPEDIENTE.has(iso);
}
export function motivoNaoUtil(iso) {
  if (DIAS_SEM_EXPEDIENTE.has(iso)) return 'recesso bancário de fim de ano';
  if (FERIADOS.has(iso)) return 'feriado nacional';
  const d = parseData(iso);
  if (d && d.getUTCDay() === 6) return 'sábado';
  if (d && d.getUTCDay() === 0) return 'domingo';
  return '';
}
export function deslocarDiaUtil(iso, direcao) {
  let d = parseData(iso); if (!d) return null;
  let atual = iso;
  while (!ehDiaUtil(atual)) { d = new Date(d.getTime() + direcao * DIA); atual = isoDe(d); }
  return atual;
}
export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Preencha o tipo de conta e a data de vencimento.'];
  if (!OPCOES.tipoConta.includes(e.tipoConta)) erros.push('Escolha o tipo de conta.');
  if (!parseData(e.vencimento)) erros.push('Informe uma data de vencimento válida.');
  if (!OPCOES.canal.includes(e.canal)) erros.push('Escolha como você pretende pagar.');
  const valor = Number(String(e.valor ?? '').replace(',', '.'));
  if (e.valor !== '' && e.valor != null && (!Number.isFinite(valor) || valor < 0 || valor > 100000000)) erros.push('Valor fora da faixa aceita (de zero a cem milhoes).');
  return erros;
}
export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  const hoje = parseData(hojeISO) ? hojeISO : new Date().toISOString().slice(0, 10);
  const venc = entrada.vencimento;
  const util = ehDiaUtil(venc);
  const regra = REGRAS[entrada.tipoConta];
  const antecipa = entrada.tipoConta === 'tributo' || entrada.tipoConta === 'cartao';
  const diaSeguro = util ? venc : deslocarDiaUtil(venc, antecipa ? -1 : 1);
  const jaPassou = diaSeguro < hoje;
  const sinais = [];
  sinais.push({ nivel: util ? 'ok' : 'atencao', titulo: util ? 'Vencimento em dia útil' : 'Vencimento sem expediente bancário', detalhe: util ? 'O vencimento cai em dia útil: pague até a data impressa.' : `O vencimento cai em ${motivoNaoUtil(venc)}. ${regra.texto}`, fonte: regra.fonte, dataFonte: regra.dataFonte });
  if (DIAS_SEM_EXPEDIENTE.has(venc) || venc.endsWith('-12-24')) {
    sinais.push({ nivel: 'atencao', titulo: 'Recesso de fim de ano', detalhe: REGRAS.recesso.texto, fonte: REGRAS.recesso.fonte, dataFonte: REGRAS.recesso.dataFonte });
  }
  if (entrada.canal === 'agencia' && !util) sinais.push({ nivel: 'atencao', titulo: 'Agência fechada no vencimento', detalhe: 'Agência não abre em dia sem expediente. Use aplicativo, lotérica em horário próprio ou o dia seguro calculado.', fonte: REGRAS.recesso.fonte, dataFonte: REGRAS.recesso.dataFonte });
  if (entrada.canal === 'debito-automatico') sinais.push({ nivel: 'ok', titulo: 'Débito automático', detalhe: 'Com débito automático ativo e saldo na conta, o banco debita no dia útil aplicável. Confira o extrato no dia seguinte.', fonte: REGRAS.consumo.fonte, dataFonte: REGRAS.consumo.dataFonte });
  if (jaPassou) sinais.push({ nivel: 'grave', titulo: 'Dia seguro ja passou', detalhe: 'Pague hoje mesmo pelo canal mais rapido e guarde o comprovante. Juros e multa, se houver, so o emissor confirma.', fonte: regra.fonte, dataFonte: regra.dataFonte });
  let veredito, rotulo;
  if (jaPassou) { veredito = 'pague-hoje'; rotulo = 'Pague hoje: o dia seguro ja passou'; }
  else if (!util && antecipa) { veredito = 'antecipe'; rotulo = `Antecipe para ${formatarData(diaSeguro)}`; }
  else if (!util) { veredito = 'pode-esperar'; rotulo = `Pode pagar em ${formatarData(diaSeguro)} sem juros pela regra geral`; }
  else { veredito = 'no-dia'; rotulo = `Pague ate ${formatarData(venc)}`; }
  const valor = Number(String(entrada.valor ?? '').replace(',', '.'));
  const listaConferencia = ['Confira o código de barras ou a chave Pix no documento original.', `Separe o valor${Number.isFinite(valor) && valor > 0 ? ' de R$ ' + valor.toFixed(2).replace('.', ',') : ''} e pague ate ${formatarData(diaSeguro)}.`, 'Guarde o comprovante com data e hora.', 'Se cobrar juros indevido, reclame com o emissor citando a regra e a fonte abaixo.'];
  const textoPronto = `Lembrete: pagar ${entrada.descricao || 'conta'} com vencimento em ${formatarData(venc)}. Dia seguro calculado: ${formatarData(diaSeguro)} (${rotulo}). Fonte: ${regra.fonte}.`;
  return { ok: true, veredito, rotulo, diaSeguro, vencimentoUtil: util, motivo: motivoNaoUtil(venc), sinais,
    prazo: { limiteMin: diaSeguro, limiteMax: diaSeguro, rotulo: `dia seguro ${formatarData(diaSeguro)}`, vencido: jaPassou, decorridos: Math.round(((parseData(hoje)?.getTime() ?? 0) - (parseData(venc)?.getTime() ?? 0)) / DIA), restantesMin: Math.round(((parseData(diaSeguro)?.getTime() ?? 0) - (parseData(hoje)?.getTime() ?? 0)) / DIA) },
    listaConferencia, textoPronto,
    roteiro: [`Marque ${formatarData(diaSeguro)} no calendário.`, 'Pague pelo canal escolhido e confira o comprovante.', 'No dia seguinte, confirme a baixa no extrato ou no aplicativo do emissor.'],
    alertas: ['Feriado municipal não entra neste calendario: se a sua cidade para no vencimento, antecipe.', 'Regra geral não substitui o contrato: emissor pode ter regra própria mais favorável, nunca pior sem base legal.'],
    blocoEscalada: jaPassou ? [{ titulo: 'Se ja cobrou juros', detalhe: 'Junte documento, comprovante e a regra citada e reclame no emissor; sem acordo, órgão de defesa do consumidor e consumidor.gov.br.' }] : null,
    cumpridos: sinais.filter((s) => s.nivel === 'ok').length, atencoes: sinais.filter((s) => s.nivel === 'atencao').length,
    impeditivos: 0, graves: sinais.filter((s) => s.nivel === 'grave').length };
}
export function gerarIcs(entrada, resultado) {
  const data = resultado.diaSeguro.replaceAll('-', '');
  const titulo = ('Pagar ' + (entrada.descricao || 'conta')).replace(/[\r\n;,]/g, ' ');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//vencimento-sem-juros//PT-BR','BEGIN:VEVENT',`UID:${data}-${entrada.tipoConta}@vencimento-sem-juros`,`DTSTART;VALUE=DATE:${data}`,`SUMMARY:${titulo}`,`DESCRIPTION:${resultado.rotulo.replace(/[\r\n;,]/g, ' ')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
}
