// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { montarResultado, montarVazio, montarErro, montarSalvos, montarCarregando } from '../src/ui.js';
import { avaliar } from '../src/lib/regras.js';
const entrada = { tipoConta: 'consumo', canal: 'app', vencimento: '2026-12-25', valor: '', descricao: '<img onerror>' };
describe('estados da interface', () => {
  it('vazio, carregando e erro', () => {
    expect(montarVazio(document).dataset.estado).toBe('vazio');
    expect(montarCarregando(document).textContent).toContain('Carregando');
    expect(montarCarregando(document, 'Aguarde').textContent).toBe('Aguarde');
    expect(montarErro(document, ['Falta a data']).textContent).toContain('Falta a data');
  });
  it('resultado com payload como texto e botoes fiados', () => {
    const r = avaliar(entrada, '2026-12-20'); const onSalvar = vi.fn();
    const node = montarResultado(document, entrada, r, { onSalvar });
    expect(node.querySelector('img')).toBeNull(); expect(node.textContent).toContain('28/12/2026');
    node.querySelector('button').click(); expect(onSalvar).toHaveBeenCalled();
  });
  it('salvos vazio e com item', () => {
    expect(montarSalvos(document, []).dataset.estado).toBe('vazio');
    const onAbrir = vi.fn(); const node = montarSalvos(document, [{ id: 'a', rotulo: 'Luz', entrada }], { onAbrir });
    node.querySelector('button').click(); expect(onAbrir).toHaveBeenCalled();
  });
});
