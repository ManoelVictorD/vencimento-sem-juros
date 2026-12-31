# Modelo de ameaças: Vencimento Sem Juros

## Ativos
Data de vencimento, valor e nome da conta informados pela pessoa; histórico salvo no aparelho; integridade da regra e do dia seguro calculado.

## Superfície
PWA estático no GitHub Pages, sem servidor, sem conta, sem rede com dado do usuário. Entradas: formulário, arquivo JSON importado, armazenamento local e parâmetro de URL `exemplo=1` (só demonstração, nunca muda regra nem data).

## Ameaças e controles
- **XSS por nome da conta ou importação:** só createElement e textContent; nenhum innerHTML; CSP `default-src 'self'` sem unsafe-inline; teste trava payload como texto.
- **Link forjado mudando o veredito:** nenhum parâmetro de URL altera regra, vencimento ou dia seguro; teste estático reprova.
- **Importação malformada ou gigante:** limite de 200 mil caracteres, normalização com lista fechada de opções, erro legível sem exceção.
- **Dado corrompido no aparelho:** leitura tolerante devolve lista vazia, nunca quebra a tela.
- **Regra vencida fingindo atualidade:** frescor com validade até 31/03/2027; teste e workflow diário falham ao vencer.
- **Framing e clickjacking:** frame-buster em JS, porque o Pages não permite header; registrado como limite da plataforma.
- **Vazamento por telemetria:** não há analytics nem requisição com dado do usuário; observabilidade local sem envio.
- **Canário de detecção:** URL plantada abaixo nunca é acessada pelo projeto; acesso indica cópia fora do contexto.

- **Canary token (A49) plantado em 31/12/2026:** https://lj799g4wzd5qwpjt9173ge57r.canarytokens.com/

## Fora de escopo
Pagamento em si, saldo, contrato com emissor e feriado municipal. A ferramenta não paga conta nem confirma juros.
