export const site = {
  brandName: "Mülkiye Hukuk",
  legalName: "Av. İlhan Culha",
  barAssociation: "İstanbul Barosu",
  canonicalUrl: "https://ilhanculha.av.tr",
  phoneDisplay: "+90 506 392 96 90",
  phoneHref: "tel:+905063929690",
  email: "avilhanculha@gmail.com",
  emailHref: "mailto:avilhanculha@gmail.com",
  address:
    "Mahmutbey Mah., Taşocağı Yolu Cad. No:1, Polat Tower, Daire:59, 34218 Bağcılar/İstanbul",
} as const;

export const navigation = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
] as const;

export const practiceAreas = [
  {
    title: "Vergi Hukuku",
    description:
      "Vergi uyuşmazlıklarının idari ve yargısal süreçlerinin değerlendirilmesi ve takibi.",
  },
  {
    title: "İdare Hukuku",
    description:
      "İdari işlem ve eylemlerden doğan uyuşmazlıklara ilişkin hukuki çalışma.",
  },
  {
    title: "Ticaret ve Şirketler Hukuku",
    description:
      "Ticari ilişkiler, şirket süreçleri ve bunlara bağlı uyuşmazlıkların değerlendirilmesi.",
  },
  {
    title: "İş ve Sosyal Güvenlik Hukuku",
    description:
      "İş ilişkileri ve sosyal güvenlik uygulamalarından doğan uyuşmazlıkların incelenmesi.",
  },
  {
    title: "Sözleşmeler Hukuku",
    description:
      "Sözleşmelerin hazırlanması, incelenmesi ve uygulanmasından doğan uyuşmazlıklar.",
  },
  {
    title: "İcra ve İflas Hukuku",
    description:
      "Alacakların takibi ve icra süreçlerine ilişkin hukuki işlemlerin yürütülmesi.",
  },
] as const;
