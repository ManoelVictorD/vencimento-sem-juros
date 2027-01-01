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

## Catálogo de ameaças A57 a A64 neste cálculo de vencimento

Cobertura por catálogo e por superfície, sem declarar cobertura
absoluta. Probabilidade baixa nunca exclui ameaça: cada item tem
prevenção, detecção e evidência executável, ou N/A por superfície
inexistente. As superfícies reais são o formulário da conta, a
importação JSON, o histórico salvo no aparelho, o lembrete em arquivo
de calendário e a casca PWA publicada no GitHub Pages.

- **A57, matriz viva por catálogo:** OWASP Top 10 e CWE cobrem nome de
  conta com payload, importação malformada ou gigante e link forjado
  tentando mudar o veredito; STRIDE cobre adulteração do histórico
  local e da regra citada; LGPD cobre a minimização, com data, valor e
  nome da conta ficando só no aparelho, exportáveis e apagáveis pela
  própria pessoa.
- **A58, ASVS por risco:** nível L1 aplicável, sem conta, login,
  pagamento ou saldo. A ferramenta nunca pede senha, CPF ou cartão, e
  achado de código mapeia para CWE e para a ferramenta que o apontou,
  com teste de regressão na mesma passada.
- **A59, LLM, agente e MCP:** N/A por superfície inexistente. Não há
  modelo, agente nem ferramenta MCP; o arquivo importado é dado
  validado por esquema fechado, nunca instrução.
- **A60, KEV cruzado com inventário:** dependências só de
  desenvolvimento travadas em `package-lock.json`, Dependabot,
  auditoria de dependências, Socket, Trivy e SBOM no CI cruzam o
  inventário com vulnerabilidades conhecidas; exploração conhecida
  corrige na mesma passada.
- **A61, SLSA e proveniência:** release por tag SemVer com SBOM SPDX e
  atestação de proveniência no workflow
  `.github/workflows/release.yml`; a casca do Pages sai do commit da
  `main` pelo workflow de publicação, sem artefato manual no caminho.
- **A62, superfícies:** cloud, K8s, IoT e desktop instalável são N/A,
  sem servidor próprio, contêiner, aparelho ou binário. Mobile e
  desktop entram pela mesma PWA responsiva e instalável, com service
  worker só da casca pública e funcionamento fora de linha.
- **A63, fator humano:** o risco é a pessoa confiar em regra vencida,
  compartilhar o histórico com nomes de contas ou pagar no dia errado
  por feriado municipal fora do recorte. Controles: fonte, data e
  validade em cada regra, frescor até 31/03/2027 com gate que falha ao
  vencer, recorte declarado na tela e histórico apagável em um gesto.
- **A64, detecção e resposta exercitadas:** monitoramento horário do
  site publicado com issue de alerta, plano em
  `docs/INCIDENT-RESPONSE.md`, ZAP semanal contra o site ao vivo e
  runbook em `docs/RUNBOOK.md`. Sem analytics e sem requisição com
  dado do usuário, não há log pessoal para vazar.

## Matriz de testes A65, resumo com evidência

A matriz completa por camada, com comando ou N/A por superfície
inexistente e nenhuma lacuna aberta, vive em `docs/MATRIZ-TESTES.md`.
Resumo do que roda e reprova: unidade das regras de vencimento e dos
validadores em Vitest, com cobertura em threshold ratchet e mutação
Stryker com break declarado; componente e estados da interface em
jsdom, incluindo carregando, vazio e erro; fuzz com invariantes do
veredito; acessibilidade axe, regressão visual e orçamento de
performance no Chromium; console silencioso; SAST com CodeQL e
Semgrep, DAST com ZAP semanal, SCA e secret scan no CI; frescor das
regras com workflow diário que falha ao vencer. Carga em servidor
próprio, IAST e firmware estão declarados N/A na matriz por superfície
inexistente, nunca por improbabilidade.


## Fora de escopo
Pagamento em si, saldo, contrato com emissor e feriado municipal. A ferramenta não paga conta nem confirma juros.
