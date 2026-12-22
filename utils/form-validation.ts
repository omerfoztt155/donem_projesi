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

export const MESSAGE_MIN_LENGTH = 20
export const MESSAGE_MAX_LENGTH = 1000

export function messageError(value: string): string {
  const message = value.trim()
  if (!message) return 'Mesajını yaz.'
  if (message.length < MESSAGE_MIN_LENGTH)
    return `Mesaj en az ${MESSAGE_MIN_LENGTH} karakter olmalı.`
  if (message.length > MESSAGE_MAX_LENGTH)
    return `Mesaj en fazla ${MESSAGE_MAX_LENGTH} karakter olabilir.`
  return ''
}

/** Seçim kutularında boş değer "seçilmedi" demektir. */
export function choiceError(value: string, label: string): string {
  return value ? '' : `${label} seç.`
}

// --- Adres ---

/** Boşlukları atılmış telefon: 05xxxxxxxxx */
export function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, '')
  return digits.startsWith('5') ? `0${digits}` : digits
}

export function phoneError(value: string): string {
  if (!value.trim()) return 'Telefon numaranı yaz.'
  return /^05\d{9}$/.test(normalizePhone(value))
    ? ''
    : 'Geçerli bir cep telefonu yaz: 05xx xxx xx xx'
}

export function postalCodeError(value: string): string {
  if (!value.trim()) return 'Posta kodunu yaz.'
  return /^\d{5}$/.test(value.trim()) ? '' : 'Posta kodu 5 rakam olmalı.'
}

/** Zorunlu kısa metin alanları: il, ilçe, adres adı */
export function requiredTextError(value: string, label: string, max = 40): string {
  const text = value.trim()
  if (text.length < 2) return `${label} en az 2 karakter olmalı.`
  if (text.length > max) return `${label} en fazla ${max} karakter olabilir.`
  return ''
}

export function addressLineError(value: string): string {
  const text = value.trim()
  if (text.length < 10) return 'Açık adresi mahalle, sokak ve numarayla yaz (en az 10 karakter).'
  if (text.length > 200) return 'Açık adres en fazla 200 karakter olabilir.'
  return ''
}

// --- Kart (ödeme yalnızca canlandırılır, kart bilgisi kaydedilmez) ---

/** Kart numarasını dörtlü gruplar hâlinde yazar: 4242 4242 4242 4242 */
export function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

/** AA/YY biçimi; ay yazıldıktan sonra eğik çizgi eklenir */
export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

/** Luhn algoritması: yanlış yazılmış kart numaralarının çoğunu yakalar. */
export function passesLuhn(digits: string): boolean {
  let sum = 0
  for (let index = 0; index < digits.length; index++) {
    let digit = Number(digits[digits.length - 1 - index])
    if (index % 2 === 1) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
  }
  return digits.length > 0 && sum % 10 === 0
}

export function cardNumberError(value: string): string {
  const digits = value.replace(/\s/g, '')
  if (!digits) return 'Kart numaranı yaz.'
  if (!/^\d{16}$/.test(digits)) return 'Kart numarası 16 rakam olmalı.'
  return passesLuhn(digits) ? '' : 'Kart numarası geçersiz; rakamları kontrol et.'
}

export function expiryError(value: string, now = new Date()): string {
  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim())
  if (!match) return 'Son kullanma tarihini AA/YY biçiminde yaz.'
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return 'Ay 01 ile 12 arasında olmalı.'
  // Kart, yazan ayın son gününe kadar geçerlidir.
  const thisMonth = now.getFullYear() * 12 + now.getMonth()
  if (year * 12 + month - 1 < thisMonth) return 'Kartın süresi dolmuş.'
  if (year > now.getFullYear() + 20) return 'Son kullanma yılı geçersiz.'
  return ''
}

export function cvcError(value: string): string {
  return /^\d{3}$/.test(value.trim()) ? '' : 'Güvenlik kodu kartın arkasındaki 3 rakamdır.'
}

export function termsError(accepted: boolean): string {
  return accepted ? '' : 'Devam etmek için koşulları onayla.'
}

// --- Yorum ---

export const REVIEW_MIN_LENGTH = 10
export const REVIEW_MAX_LENGTH = 500

export function ratingError(value: number): string {
  return Number.isInteger(value) && value >= 1 && value <= 5 ? '' : 'Bir puan seç (1-5 yıldız).'
}

export function reviewTextError(value: string): string {
  const text = value.trim()
  if (text.length < REVIEW_MIN_LENGTH) return `Yorum en az ${REVIEW_MIN_LENGTH} karakter olmalı.`
  if (text.length > REVIEW_MAX_LENGTH)
    return `Yorum en fazla ${REVIEW_MAX_LENGTH} karakter olabilir.`
  return ''
}
