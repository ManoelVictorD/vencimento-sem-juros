import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const ler = (p) => readFileSync(join(process.cwd(), p), 'utf8');
const arquivosApp = () => ['src/main.js', 'src/ui.js', ...readdirSync('src/lib').map((f) => `src/lib/${f}`)];
describe('trava estatica', () => {
  it('sem innerHTML e CSP fechada', () => {
    for (const a of arquivosApp()) expect(ler(a), a).not.toMatch(/\.innerHTML|\.outerHTML|document\.write|insertAdjacentHTML/);
    const csp = /Content-Security-Policy" content="([^"]+)"/.exec(ler('index.html'))[1];
    expect(csp).toContain("default-src 'self'"); expect(csp).not.toContain('unsafe-inline'); expect(csp).not.toContain('frame-ancestors');
  });
  it('identidade carne bordo, sem paleta Armadaine, sem residuo do modelo', () => {
    const css = ler('src/styles.css');
    expect(css).toContain('--bordo: #6d1f2c'); expect(css).toContain('.folha-carne'); expect(css).toContain('.fita-semana');
    for (const cor of ['#0a1628', '#00d4b8', '#ffb020']) expect(css.toLowerCase()).not.toContain(cor);
    for (const a of ['index.html', 'README.md', 'src/main.js', 'src/ui.js', 'src/styles.css']) {
      expect(ler(a), a).not.toContain('troca-sem-briga'); expect(ler(a), a).not.toContain('folha do carnê');
      expect(ler(a), a).not.toContain('\u2014');
    }
  });
  it('nunca pede senha e declara nao oficial; canario presente', () => {
    const html = ler('index.html');
    expect(html).toContain('nunca pede senha, CPF ou cartão'); expect(html).not.toMatch(/type="password"/);
    const padrao = /(?:^|\s)https:\/\/[a-z0-9]+\.canarytokens\.com\/(?:\s|$)/m;
    expect(ler('README.md')).toMatch(padrao); expect(ler('THREAT-MODEL.md')).toMatch(padrao);
  });
  it('sw proprio, frescor agendado, sem rede com dado do usuario', () => {
    expect(ler('public/sw.js')).toContain('vencimento-sem-juros-v1');
    expect(ler('.github/workflows/frescor-dados.yml')).toContain('cron:');
    for (const a of arquivosApp()) expect(ler(a), a).not.toMatch(/\bfetch\(|XMLHttpRequest|sendBeacon/);
  });
});
