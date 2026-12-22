export type ToastTone = 'success' | 'danger' | 'info'

export interface Toast {
  id: number
  message: string
  tone: ToastTone
}

let nextId = 1

/** Ekranın köşesinde birkaç saniye görünen kısa bildirimler. */
export function useToast() {
  // useState: bütün bileşenler aynı listeyi görür; sunucuda istekler arasında paylaşılmaz.
  const toasts = useState<Toast[]>('toasts', () => [])

  function dismiss(id: number) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }

  function show(message: string, tone: ToastTone = 'success', duration = 4000) {
    const toast = { id: nextId++, message, tone }
    // En fazla üç bildirim üst üste durur.
    toasts.value = [...toasts.value.slice(-2), toast]
    if (import.meta.client) setTimeout(() => dismiss(toast.id), duration)
  }

  return { toasts, show, dismiss }
}
