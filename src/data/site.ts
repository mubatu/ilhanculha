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
    title: "Vergi Davaları",
    description:
      "Vergi tarhiyatları, vergi cezaları ve diğer vergisel işlemlerden doğan uyuşmazlıkların idari ve yargısal süreçlerinin takibi.",
  },
  {
    title: "Vergi Kaçakçılığı Kaynaklı Ceza Davaları",
    description:
      "Vergi Usul Kanunu kapsamındaki kaçakçılık suçlamalarından doğan ceza soruşturması ve kovuşturması süreçlerinin hukuki değerlendirilmesi ve takibi.",
  },
  {
    title: "Gümrük Davaları",
    description:
      "Gümrük vergileri, para cezaları ve diğer gümrük işlemlerinden doğan uyuşmazlıkların idari ve yargısal süreçlerinin takibi.",
  },
  {
    title: "İdari Davalar",
    description:
      "İdari işlem ve eylemlerden doğan iptal ve tam yargı davalarına ilişkin hukuki süreçlerin değerlendirilmesi ve yürütülmesi.",
  },
] as const;
