# Vencimento Sem Juros

Conta vencendo no feriado, no fim de semana ou no recesso bancário pode esperar? Depende do tipo de conta. Este PWA local responde com o dia seguro para pagar, a regra citada com fonte e data, lista de conferência e lembrete .ics para o calendário.

![Tela do resultado](public/screenshots/resultado-desktop.png)

## A dor

No recesso de fim de ano os bancos fecham em 25 e 31/12 e 01/01 e abrem só das 9h às 11h em 24/12 (Febraban, 20/12/2026). Quem tem conta vencendo nesses dias não sabe se pode esperar o dia útil seguinte sem juros ou se precisa antecipar. A resposta muda por tipo: conta de consumo e boleto esperam pela regra geral; tributo antecipa; fatura de cartão depende do contrato.

## O que faz

- Tipo de conta, vencimento e canal de pagamento viram veredito com dia seguro calculado sobre feriados nacionais 2026 e 2027 e o recesso bancário.
- Regra por regra com fonte nomeada e data de conferência; frescor até 31/03/2027 com gate que falha ao vencer.
- Lembrete .ics, resumo copiável, impressão, histórico local com exportar e importar JSON.
- 100% local e offline depois da primeira visita. Nunca pede senha, CPF ou cartão. Sem vínculo com banco, Febraban ou governo.

## Como rodar

```bash
npm ci --ignore-scripts
npm test
npm run build
```

Demo: https://manoelvictord.github.io/vencimento-sem-juros/

## Limites honestos

Feriado municipal não entra no calendário: se a sua cidade para no vencimento, antecipe. Regra geral não substitui o contrato com o emissor. Ferramenta educativa; quem confirma juros é o emissor da conta.

## Segurança

CSP fechada, nenhum innerHTML com dado do usuário, service worker só do shell, dados só no aparelho. Modelo de ameaças em [THREAT-MODEL.md](THREAT-MODEL.md).

- **Canary token (A49) plantado em 31/12/2026:** https://lj799g4wzd5qwpjt9173ge57r.canarytokens.com/

Licença MIT. Autor: Manoel Victor Duarte.
