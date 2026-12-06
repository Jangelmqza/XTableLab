import { describe, it, expect } from 'vitest';
import { ELEMENTS_DATA } from '../../data/elementsData';
import { formatElectronConfiguration } from '../electronConfig';
import { formatAtomicMass } from '../format';
import { filterElements, getExactMatchZs } from '../filters';
import { generateQuestion } from '../quizGenerator';
import { generateVsepr3DGeometry, getElementVisualProps } from '../vseprEngine';

const getBySymbol = (symbol: string) => {
  const el = ELEMENTS_DATA.find((e) => e.symbol === symbol);
  if (!el) throw new Error(`Element ${symbol} not found`);
  return el;
};

describe('Dataset IUPAC/NIST — Integridad de los 118 elementos', () => {
  it('contiene exactamente 118 elementos con Z consecutivo 1..118 y símbolos únicos', () => {
    expect(ELEMENTS_DATA).toHaveLength(118);
    const symbols = new Set<string>();
    ELEMENTS_DATA.forEach((el, idx) => {
      expect(el.atomicNumber).toBe(idx + 1);
      expect(symbols.has(el.symbol)).toBe(false);
      symbols.add(el.symbol);
      expect(el.period).toBeGreaterThanOrEqual(1);
      expect(el.period).toBeLessThanOrEqual(7);
      expect(['s', 'p', 'd', 'f']).toContain(el.block);
    });
  });

  it('la suma de electrones por capa coincide con Z en todos los elementos', () => {
    for (const el of ELEMENTS_DATA) {
      const total = el.electronsPerShell.reduce((acc, n) => acc + n, 0);
      expect(total).toBe(el.atomicNumber);
    }
  });

  it('formatElectronConfiguration y formatAtomicMass funcionan para los 118 elementos', () => {
    const superscriptPattern = /[¹²³⁴⁵⁶⁷⁸⁹⁰]/;
    for (const el of ELEMENTS_DATA) {
      const formatted = formatElectronConfiguration(el.electronConfiguration);
      expect(formatted.length).toBeGreaterThan(0);
      expect(formatted).toMatch(superscriptPattern);

      const mass = formatAtomicMass(el, 2);
      expect(mass.length).toBeGreaterThan(0);
      if (el.atomicNumber >= 84 && el.atomicNumber !== 90 && el.atomicNumber !== 91 && el.atomicNumber !== 92) {
        // Elementos sin masa atómica estándar IUPAC van entre corchetes [A]
        expect(mass).toMatch(/^\[?\d+(\.\d+)?\]?$/);
      }
    }
  });
});

describe('filters.ts — Casos combinados y búsquedas en inglés/Z', () => {
  it('encuentra por nombre en inglés y por número atómico exacto', () => {
    const byEn = filterElements(ELEMENTS_DATA, {
      selectedCategory: 'all',
      selectedBlock: 'all',
      onlyRadioactive: false,
      searchQuery: 'Gold',
    });
    expect(byEn[0]?.symbol).toBe('Au');
    expect(getExactMatchZs(ELEMENTS_DATA, 'Gold').has(79)).toBe(true);

    const byZ = filterElements(ELEMENTS_DATA, {
      selectedCategory: 'all',
      selectedBlock: 'all',
      onlyRadioactive: false,
      searchQuery: '26',
    });
    expect(byZ).toHaveLength(1);
    expect(byZ[0].symbol).toBe('Fe');
    expect(getExactMatchZs(ELEMENTS_DATA, '26').has(26)).toBe(true);
  });

  it('devuelve conjunto vacío en getExactMatchZs para subcadenas parciales sin coincidencia exacta', () => {
    expect(getExactMatchZs(ELEMENTS_DATA, 'hier').size).toBe(0);
    expect(getExactMatchZs(ELEMENTS_DATA, '   ').size).toBe(0);
  });

  it('combina filtros de categoría, bloque y radiactividad correctamente', () => {
    const radioactiveNobleGases = filterElements(ELEMENTS_DATA, {
      selectedCategory: 'noble-gas',
      selectedBlock: 'p',
      onlyRadioactive: true,
      searchQuery: '',
    });
    const symbols = radioactiveNobleGases.map((e) => e.symbol);
    expect(symbols).toContain('Rn');
    expect(symbols).toContain('Og');
    expect(symbols).not.toContain('He');
  });
});

describe('quizGenerator.ts — Consistencia didáctica y formato', () => {
  it('usa superíndices cuánticos en las explicaciones de la categoría config', () => {
    for (let i = 0; i < 20; i++) {
      const q = generateQuestion('config', ELEMENTS_DATA);
      expect(q.explanation).toMatch(/[¹²³⁴⁵⁶⁷⁸⁹⁰]/);
      expect(q.options).toHaveLength(4);
    }
  });

  it('evita texto mal formado como "descubierto en Antigüedad" en symbols', () => {
    const ancientOnly = ELEMENTS_DATA.filter((e) =>
      String(e.yearDiscovered).toLowerCase().includes('antig')
    );
    for (let i = 0; i < 20; i++) {
      const q = generateQuestion('symbols', ancientOnly);
      expect(q.explanation).not.toContain('descubierto en Antigüedad');
    }
  });
});

describe('vseprEngine.ts — Geometrías AXE con pares solitarios y propiedades CPK', () => {
  it('calcula geometrías canónicas para NH3 (AX3E1), H2O (AX2E2), SF4 (AX4E1) y XeF4 (AX4E2)', () => {
    const hLigands = (n: number) =>
      Array.from({ length: n }, (_, i) => ({
        id: String(i + 1),
        symbol: 'H',
        name: 'Hidrógeno',
        bondOrder: 1 as const,
      }));
    const fLigands = (n: number) =>
      Array.from({ length: n }, (_, i) => ({
        id: String(i + 1),
        symbol: 'F',
        name: 'Flúor',
        bondOrder: 1 as const,
      }));

    const nh3 = generateVsepr3DGeometry(getBySymbol('N'), hLigands(3), 1);
    expect(nh3.axe).toBe('AX3E1');
    expect(nh3.hybridization).toBe('sp³');
    expect(nh3.lonePairs).toHaveLength(1);

    const h2o = generateVsepr3DGeometry(getBySymbol('O'), hLigands(2), 2);
    expect(h2o.axe).toBe('AX2E2');
    expect(h2o.polarity).toBe('Polar');
    expect(h2o.lonePairs).toHaveLength(2);

    const sf4 = generateVsepr3DGeometry(getBySymbol('S'), fLigands(4), 1);
    expect(sf4.axe).toBe('AX4E1');
    expect(sf4.hybridization).toBe('sp³d');

    const xef4 = generateVsepr3DGeometry(getBySymbol('Xe'), fLigands(4), 2);
    expect(xef4.axe).toBe('AX4E2');
    expect(xef4.hybridization).toBe('sp³d²');
    expect(xef4.polarity).toBe('No polar');
  });

  it('resuelve propiedades visuales CPK para elementos conocidos y fallback seguro', () => {
    const oxygen = getElementVisualProps('O');
    expect(oxygen.color).toMatch(/^#[0-9a-fA-F]{3,6}$/);
    expect(oxygen.radius).toBeGreaterThanOrEqual(0.28);
    expect(oxygen.radius).toBeLessThanOrEqual(0.55);

    const unknown = getElementVisualProps('Zz');
    expect(unknown.color).toBe('#0284c7');
    expect(unknown.radius).toBe(0.4);
  });
});
