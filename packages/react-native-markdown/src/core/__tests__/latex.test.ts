import { convertLatex } from '@/core/math/latex';

describe('convertLatex', () => {
  it.each([
    ['E = mc^2', 'E = mc²'],
    ['x_{i+1}', 'xᵢ₊₁'],
    ['a^{n} + b^{n}', 'aⁿ + bⁿ'],
    ['\\frac{a}{b}', 'a/b'],
    ['\\frac{a+1}{2b}', '(a+1)/2b'],
    ['\\sqrt{x}', '√x'],
    ['\\sqrt[3]{x+1}', '³√(x+1)'],
    ['\\alpha + \\beta \\leq \\gamma', 'α + β ≤ γ'],
    ['\\sum_{i=1}^{n} i', '∑ᵢ₌₁ⁿ i'],
    ['\\int_0^\\infty e^{-x} dx', '∫₀^∞ e⁻ˣ dx'],
    ['\\forall x \\in \\mathbb{R}', '∀ x ∈ ℝ'],
    ['\\text{speed} = \\frac{d}{t}', 'speed = d/t'],
    ['\\sin(x) + \\log x', 'sin (x) + log x'],
    ['\\left( \\frac{1}{2} \\right)', '(1/2)'],
    ['\\vec{v}', 'v⃗'],
    ['x^{y_{2}}', 'x^y₂'],
    ['\\left( a + b \\right)', '(a + b)'],
    ['\\left[ x \\right]', '[x]'],
  ])('converts %s', (input, expected) => {
    expect(convertLatex(input)).toBe(expected);
  });

  it('keeps unknown commands readable', () => {
    expect(convertLatex('\\foo + 1')).toBe('foo + 1');
  });

  it('tolerates unbalanced input while streaming', () => {
    expect(convertLatex('\\frac{a}{')).toBe('a/');
    expect(convertLatex('x^{2')).toBe('x²');
  });
});
