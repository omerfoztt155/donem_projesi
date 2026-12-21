// Form kuralları tek yerde durur; hem formlar hem birim testleri bunları kullanır.
// Boş metin "hata yok" demektir.

export const PASSWORD_MIN_LENGTH = 8
export const NAME_MAX_LENGTH = 50

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function emailError(value: string): string {
  const email = value.trim()
  if (!email) return 'E-posta adresini yaz.'
  if (!EMAIL_PATTERN.test(email)) return 'Geçerli bir e-posta adresi yaz.'
  return ''
}

/** Kayıtta kullanılır; girişte yalnızca boş olmaması aranır. */
export function newPasswordError(value: string): string {
  if (!value) return 'Bir şifre belirle.'
  if (value.length < PASSWORD_MIN_LENGTH)
    return `Şifre en az ${PASSWORD_MIN_LENGTH} karakter olmalı.`
  if (!/\p{L}/u.test(value) || !/\d/.test(value))
    return 'Şifrede en az bir harf ve bir rakam olmalı.'
  return ''
}

export function requiredPasswordError(value: string): string {
  return value ? '' : 'Şifreni yaz.'
}

export function confirmPasswordError(password: string, confirm: string): string {
  if (!confirm) return 'Şifreni tekrar yaz.'
  return password === confirm ? '' : 'Şifreler aynı değil.'
}

export function displayNameError(value: string): string {
  const name = value.trim()
  if (name.length < 2) return 'Adını en az 2 harfle yaz.'
  if (name.length > NAME_MAX_LENGTH) return `Ad en fazla ${NAME_MAX_LENGTH} karakter olabilir.`
  return ''
}

/**
 * Girişten sonra dönülecek adres. Yalnızca site içi yollar kabul edilir;
 * "?redirect=https://kotu-site" gibi bir bağlantı kullanıcıyı dışarı götüremez.
 */
export function safeRedirect(value: unknown, fallback = '/hesap'): string {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return fallback
  if (value.includes('\\')) return fallback
  return value
}
