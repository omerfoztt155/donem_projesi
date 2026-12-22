import type { NavGroup, NavItem, NavLink } from '~/types/ui'

function genderGroups(gender: 'women' | 'men' | 'kids'): NavGroup[] {
  const link = (label: string, category: string) => ({
    label,
    to: `/kategori/${category}?gender=${gender}`,
  })

  return [
    {
      title: 'Ayakkabı',
      links: [
        link('Yüksek Bilekli', 'yuksek-bilekli'),
        link('Alçak Bilekli', 'alcak-bilekli'),
        link('Platform', 'platform'),
        link('Bot', 'bot'),
        link('Bağcıksız', 'bagciksiz'),
        link('Koşu ve Antrenman', 'kosu'),
        link('Geniş Kalıp', 'genis-kalip'),
        link('Terlik', 'terlik'),
      ],
    },
    {
      title: 'Aksesuar',
      links: [link('Çorap', 'corap'), link('Patik Çorap', 'patik-corap')],
    },
  ]
}

export const mainNavigation: NavItem[] = [
  { label: 'Kadın', to: '/kadin', groups: genderGroups('women') },
  { label: 'Erkek', to: '/erkek', groups: genderGroups('men') },
  { label: 'Çocuk', to: '/cocuk', groups: genderGroups('kids') },
  { label: 'Yeni Sezon', to: '/kampanya/yeni-sezon', groups: [] },
  { label: 'Fırsatlar', to: '/kampanya/kis-firsatlari', groups: [] },
]

export const footerNavigation: NavGroup[] = [
  {
    title: 'Alışveriş',
    links: [
      { label: 'Çok Satanlar', to: '/arama?sort=best-selling' },
      { label: 'Yeni Sezon', to: '/kampanya/yeni-sezon' },
      { label: 'Kış Fırsatları', to: '/kampanya/kis-firsatlari' },
      { label: '1.000 TL Altı', to: '/kampanya/bin-tl-alti' },
    ],
  },
  {
    title: 'Yardım',
    links: [
      { label: 'Sık Sorulan Sorular', to: '/yardim' },
      { label: 'İade ve Değişim', to: '/iade-kosullari' },
      { label: 'İletişim', to: '/iletisim' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', to: '/hakkimizda' },
      { label: 'Gizlilik Politikası', to: '/gizlilik-politikasi' },
      { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
    ],
  },
]

/** Bilgilendirme sayfalarının yan menüsü: alt bilgideki Yardım ve Kurumsal bağlantıları */
export const infoNavigation: NavLink[] = footerNavigation
  .filter((group) => group.title !== 'Alışveriş')
  .flatMap((group) => group.links)

/** Hesap alanının yan menüsü */
export const accountNavigation: NavLink[] = [
  { label: 'Profilim', to: '/hesap' },
  { label: 'Siparişlerim', to: '/hesap/siparisler' },
  { label: 'Adreslerim', to: '/hesap/adresler' },
  { label: 'Yorumlarım', to: '/hesap/yorumlar' },
  { label: 'Favorilerim', to: '/favoriler' },
]
