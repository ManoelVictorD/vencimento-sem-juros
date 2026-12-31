// fuzz das funcoes puras, seed fixo: entrada qualquer nunca lanca,
// dia seguro sempre util, antecipar nunca depois do vencimento.
import { avaliar, ehDiaUtil } from '../src/lib/regras.js';
import { normalizarEntrada } from '../src/lib/validators.js';
import { importarCasos } from '../src/lib/store.js';
let seed = 20261231;
const aleatorio = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const escolher = (l) => l[Math.floor(aleatorio() * l.length)];
for (let i = 0; i < 4000; i++) {
  const entrada = { tipoConta: escolher(['consumo','tributo','boleto','cartao','x',null]),
    canal: escolher(['app','agencia','loterica','debito-automatico','']),
    vencimento: escolher(['2026-12-25','2026-12-31','2027-01-01','2026-12-24','2026-02-30','lixo',null]),
    valor: escolher(['', '10', '189,90', '-5', 'abc', null]), descricao: escolher(['luz', '<img onerror>', '', null]) };
  const r = avaliar(entrada, escolher(['2026-12-20','2026-12-28','2027-01-10']));
  if (r.ok) {
    if (!ehDiaUtil(r.diaSeguro)) throw new Error('dia seguro nao util ' + r.diaSeguro);
    if ((entrada.tipoConta === 'tributo' || entrada.tipoConta === 'cartao') && r.diaSeguro > entrada.vencimento) throw new Error('antecipacao depois do vencimento');
    if (r.cumpridos + r.atencoes + r.graves !== r.sinais.length) throw new Error('contadores');
  }
  normalizarEntrada(entrada); importarCasos(escolher(['', 'lixo', '{}', null]));
}
console.log('Fuzz OK: 4000 iteracoes, invariantes mantidas.');
