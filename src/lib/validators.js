// validators.js - saneamento de formulario, URL e importação.
import { validarEntrada } from './regras.js';
import { OPCOES } from './dados.js';
export function textoSeguro(valor, max = 120) {
  if (typeof valor !== 'string') return '';
  return valor.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max);
}
export function normalizarEntrada(bruto) {
  if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) return null;
  const entrada = {
    tipoConta: OPCOES.tipoConta.includes(bruto.tipoConta) ? bruto.tipoConta : '',
    canal: OPCOES.canal.includes(bruto.canal) ? bruto.canal : '',
    vencimento: typeof bruto.vencimento === 'string' ? bruto.vencimento : '',
    valor: textoSeguro(String(bruto.valor ?? ''), 20),
    descricao: textoSeguro(bruto.descricao, 60),
  };
  return validarEntrada(entrada).length === 0 ? entrada : null;
}
export function lerParametros(busca) {
  const params = new URLSearchParams(typeof busca === 'string' ? busca : '');
  return { exemplo: params.get('exemplo') === '1' };
}
