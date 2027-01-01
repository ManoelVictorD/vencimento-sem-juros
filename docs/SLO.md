# SLO e recuperação - Vencimento Sem Juros

- **Objetivo:** demonstração disponível e íntegra; orçamento de erro
  mensal de 1% das verificações de uptime.
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Alerta por taxa de queima

Objetivo de disponibilidade da demonstração: 99% das verificações
horárias no mês, orçamento de erro de 1%. Queima de 6 ou mais em
janela longa de 24 h com janela curta de 1 h é incidente; 3 ou mais
em 72 h com 6 h é correção priorizada; 1 ou mais em 30 dias com 72 h
revisa o orçamento. Cálculo executável em `scripts/taxa-de-queima.mjs` e regra completa
em `docs/RUNBOOK.md`.

## Ensaio de recuperação de desastre (DiRT), decisão de 2027-01-01

A204, ESP-10. Calculadora local em página estática, 0 processos
residentes, 0 dependências vivas, calendário embutido versionado.
Não há serviço em produção cuja interrupção cause dano relevante nem
componente próprio para ensaio de desastre; a queda da hospedagem
não apaga conferência salva no navegador. N/A por superfície
inexistente, com gatilho nomeado: notificação de vencimento por
servidor ou conta sincronizada criam a superfície, e aí o ensaio
DiRT com regras de engajamento, janela calma e parada imediata entra
neste SLO antes de operar.
