const MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'Bu e-posta adresiyle zaten bir hesap var.',
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/invalid-email': 'Geçerli bir e-posta adresi yaz.',
  'auth/weak-password': 'Şifre çok zayıf; daha uzun bir şifre seç.',
  'auth/missing-password': 'Şifreni yaz.',
  'auth/user-disabled': 'Bu hesap kapatılmış.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz bekleyip tekrar dene.',
  'auth/network-request-failed': 'Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.',
  'auth/operation-not-allowed': 'E-posta ile giriş bu Firebase projesinde açık değil.',
  'permission-denied': 'Bu işlem için yetkin yok.',
  unavailable: 'Sunucuya ulaşılamadı. Biraz sonra tekrar dene.',
}

/** Firebase hatasının kodu ("auth/invalid-email" gibi); kod yoksa boş metin. */
export function firebaseErrorCode(error: unknown): string {
  return typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof error.code === 'string'
    ? error.code
    : ''
}

/** Firebase hata kodunu kullanıcıya gösterilecek Türkçe mesaja çevirir. */
export function authErrorMessage(error: unknown): string {
  return MESSAGES[firebaseErrorCode(error)] ?? 'Bir sorun oluştu. Lütfen tekrar dene.'
}
