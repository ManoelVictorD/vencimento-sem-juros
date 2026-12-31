// dados.js - regras, feriados e frescor do Vencimento Sem Juros.
// Cada regra tem fonte nomeada e data de conferência. O que a fonte
// não pública não e inventado: feriado municipal, por exemplo, nao
// entra no calendário e vira aviso para conferir na cidade.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: '2027-03-31' };
export const REGRAS = {
  consumo: { fonte: 'Febraban, funcionamento dos bancos no fim de ano, 20/12/2026; Lei 7.089/1983, art. 1o', dataFonte: '2026-12-20', texto: 'Conta de consumo vencendo em dia sem expediente bancário pode ser paga no primeiro dia útil seguinte sem acréscimo.' },
  tributo: { fonte: 'Febraban, funcionamento dos bancos no fim de ano, 20/12/2026', dataFonte: '2026-12-20', texto: 'Tributo com vencimento em dia sem expediente deve ser antecipado para o dia útil anterior, salvo regra expressa do ente cobrador.' },
  boleto: { fonte: 'Febraban, funcionamento dos bancos no fim de ano, 20/12/2026', dataFonte: '2026-12-20', texto: 'Boleto bancário vencendo em feriado ou fim de semana pode ser pago no dia útil seguinte sem juros, pela regra geral do setor.' },
  cartao: { fonte: 'Banco Central do Brasil, regras de pagamento de fatura, conferência em 31/12/2026', dataFonte: '2026-12-31', texto: 'Fatura de cartão vencendo em dia não util: confira o contrato do emissor; na duvida, pague antes para não girar o rotativo.' },
  recesso: { fonte: 'Febraban, 20/12/2026', dataFonte: '2026-12-20', texto: 'Bancos fecham em 25 e 31/12 e em 01/01; em 24/12 abrem das 9h as 11h, no horário local. Canais digitais seguem disponíveis.' },
};
export const FERIADOS = new Set([
  '2026-01-01','2026-02-16','2026-02-17','2026-04-03','2026-04-21','2026-05-01','2026-06-04','2026-09-07','2026-10-12','2026-11-02','2026-11-15','2026-11-20','2026-12-25',
  '2027-01-01','2027-02-08','2027-02-09','2027-03-26','2027-04-21','2027-05-01','2027-05-27','2027-09-07','2027-10-12','2027-11-02','2027-11-15','2027-11-20','2027-12-25',
]);
export const DIAS_SEM_EXPEDIENTE = new Set(['2026-12-25','2026-12-31','2027-01-01']);
export const OPCOES = {
  tipoConta: ['consumo','tributo','boleto','cartao'],
  canal: ['app','agencia','loterica','debito-automatico'],
};
export const ROTULOS_OPCAO = {
  tipoConta: { consumo: 'Conta de consumo (agua, luz, telefone, internet)', tributo: 'Tributo ou taxa do governo', boleto: 'Boleto bancário comum', cartao: 'Fatura de cartão de credito' },
  canal: { app: 'Aplicativo ou internet banking', agencia: 'Agencia bancaria', loterica: 'Casa lotérica ou correspondente', 'debito-automatico': 'Debito automatico' },
};
