// relatório.js - resumo em texto puro da conferência.
import { FRESCOR, ROTULOS_OPCAO } from './dados.js';
import { formatarData } from './regras.js';
const NIVEL = { grave: 'URGENTE', impeditivo: 'NAO COBRE', atencao: 'CONFERIR', ok: 'A SEU FAVOR' };
export function montarRelatorio(entrada, resultado) {
  if (!resultado?.ok) return '';
  const linhas = ['VENCIMENTO SEM JUROS - resumo da conferencia', `Veredito: ${resultado.rotulo}`,
    `Conta: ${entrada.descricao || 'nao informada'}`, `Tipo: ${ROTULOS_OPCAO.tipoConta[entrada.tipoConta]}`,
    `Vencimento: ${formatarData(entrada.vencimento)}`, `Dia seguro: ${formatarData(resultado.diaSeguro)}`,
    `Canal: ${ROTULOS_OPCAO.canal[entrada.canal]}`, '', 'Regra por regra:'];
  for (const s of resultado.sinais) linhas.push(`- [${NIVEL[s.nivel]}] ${s.titulo}: ${s.detalhe} [${s.fonte}; conferido em ${formatarData(s.dataFonte)}]`);
  linhas.push('', 'Lista de conferencia:');
  for (const item of resultado.listaConferencia) linhas.push(`- ${item}`);
  linhas.push('', 'Lembrete pronto:', resultado.textoPronto, '', 'Roteiro:');
  resultado.roteiro.forEach((passo, i) => linhas.push(`${i + 1}. ${passo}`));
  if (resultado.blocoEscalada) { linhas.push('', 'Se cobrou juros:'); for (const b of resultado.blocoEscalada) linhas.push(`- ${b.titulo}: ${b.detalhe}`); }
  linhas.push('', 'Alertas:', ...resultado.alertas.map((a) => `- ${a}`), '',
    `Ferramenta educativa, sem vinculo com banco, Febraban ou governo. Nunca pede senha, CPF ou cartão. Regras conferidas em ${formatarData(FRESCOR.atualizadoEm)}.`);
  return linhas.join('\n');
}
