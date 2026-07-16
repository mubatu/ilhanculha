# Mülkiye Hukuk

Av. İlhan Culha için Astro ve Tailwind CSS ile hazırlanmış statik kurumsal web sitesi.

## Yerel geliştirme

```sh
npm install
npm run dev
```

## Kontrol ve üretim

```sh
npm run check
npm run build
```

Üretim çıktısı `dist` klasöründe oluşur.

## Cloudflare Pages

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

`ilhanculha.av.tr` Pages projesinin ana alan adı olarak eklenmelidir. Aşağıdaki adresler Cloudflare Bulk Redirects veya Single Redirects üzerinden `301` durum koduyla ana alan adına yönlendirilmelidir:

- `www.ilhanculha.av.tr`
- `mulkiyehukuk.com`
- `www.mulkiyehukuk.com`
- Projenin `*.pages.dev` adresi

Yönlendirmelerde alt yol eşleştirme, yol son ekini koruma ve sorgu dizgesini koruma seçenekleri etkinleştirilmelidir.
