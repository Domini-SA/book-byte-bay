import { describe, expect, it } from 'vitest';

import { emailError } from './session';

describe('e-mail do /access', () => {
  it('vazio pede o e-mail', () => {
    expect(emailError('  ')).toBe('empty');
  });

  it('sem a parte depois do @ usa a mensagem do 07', () => {
    expect(emailError('you@example')).toBe('at');
    expect(emailError('you@')).toBe('at');
  });

  it('sem @ ou com espaço é formato inválido', () => {
    expect(emailError('you.example.com')).toBe('format');
    expect(emailError('y ou@example.com')).toBe('format');
  });

  it('aceita e-mail válido (com espaços nas pontas)', () => {
    expect(emailError(' sam.lee@example.com ')).toBeNull();
  });
});
