import { describe, expect, it } from 'vitest'
import {
  choiceError,
  confirmPasswordError,
  displayNameError,
  emailError,
  messageError,
  newPasswordError,
  requiredPasswordError,
  safeRedirect,
} from '../../utils/form-validation'

describe('form doğrulama', () => {
  it('e-posta', () => {
    expect(emailError('')).not.toBe('')
    expect(emailError('ayse@')).not.toBe('')
    expect(emailError('ayse@example')).not.toBe('')
    expect(emailError(' ayse@example.com ')).toBe('')
  })

  it('yeni şifre en az 8 karakter, harf ve rakam ister', () => {
    expect(newPasswordError('')).not.toBe('')
    expect(newPasswordError('abc123')).not.toBe('')
    expect(newPasswordError('abcdefgh')).not.toBe('')
    expect(newPasswordError('12345678')).not.toBe('')
    expect(newPasswordError('şifre123')).toBe('')
  })

  it('giriş şifresi yalnızca boş olmamalı, tekrar aynı olmalı', () => {
    expect(requiredPasswordError('')).not.toBe('')
    expect(requiredPasswordError('x')).toBe('')
    expect(confirmPasswordError('abc', '')).not.toBe('')
    expect(confirmPasswordError('abc', 'abd')).not.toBe('')
    expect(confirmPasswordError('abc', 'abc')).toBe('')
  })

  it('ad 2-50 karakter', () => {
    expect(displayNameError(' A ')).not.toBe('')
    expect(displayNameError('x'.repeat(51))).not.toBe('')
    expect(displayNameError('Ayşe')).toBe('')
  })
})

describe('iletişim formu', () => {
  it('mesaj 20-1000 karakter', () => {
    expect(messageError('   ')).not.toBe('')
    expect(messageError('kısa mesaj')).not.toBe('')
    expect(messageError('x'.repeat(1001))).not.toBe('')
    expect(messageError('Siparişim hakkında bir sorum var.')).toBe('')
  })

  it('konu seçilmeli', () => {
    expect(choiceError('', 'Bir konu')).toBe('Bir konu seç.')
    expect(choiceError('order', 'Bir konu')).toBe('')
  })
})

describe('safeRedirect', () => {
  it('site içi yolu kabul eder', () => {
    expect(safeRedirect('/sepet')).toBe('/sepet')
    expect(safeRedirect('/hesap?sekme=1')).toBe('/hesap?sekme=1')
  })

  it('dış adresleri ve geçersiz değeri reddeder', () => {
    expect(safeRedirect('https://kotu.example')).toBe('/hesap')
    expect(safeRedirect('//kotu.example')).toBe('/hesap')
    expect(safeRedirect('/\\kotu.example')).toBe('/hesap')
    expect(safeRedirect(['/sepet'])).toBe('/hesap')
    expect(safeRedirect(undefined, '/')).toBe('/')
  })
})
