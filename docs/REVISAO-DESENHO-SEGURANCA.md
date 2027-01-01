# Revisão de desenho contra requisitos de segurança, Vencimento Sem Juros

Registro de 2027-01-01 pela prática PW.2 do NIST SSDF 1.1 (A204,
ESP-12). Revisor distinto de quem escreveu o calendário, HEAD base
lido no código, processo automatizado do CI instanciado na cadeia.

O desenho separa três coisas que o senso comum mistura: feriado
nacional, recesso bancário de fim de ano e fim de semana, cada um com
nome e fonte. Tipo de conta decide o sentido do deslocamento, tributo
e cartão antecipam, consumo e boleto esperam pela regra geral, e o
valor digitado é validado em faixa antes de entrar no lembrete. Nada
sai do aparelho; o .ics é arquivo gerado localmente.

Risco do modelo: feriado municipal fora do calendário nacional
fazendo a data segura falhar na cidade da pessoa. O desenho declara o
limite em alerta visível em vez de esconder. Achado da revisão:
nenhum requisito descumprido; motivos de dia sem expediente ganharam
prova por ramificação nesta passada.
