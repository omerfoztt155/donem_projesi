/** Hata fırlatmayan işlemlerin sonucu: ya veri ya Türkçe hata mesajı */
export type Result<T> = { data: T; error: null } | { data: null; error: string }
