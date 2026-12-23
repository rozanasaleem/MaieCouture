import Image from "next/image";
import Link from "next/link";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { t } from "@/lib/i18n-shared";
import styles from "./home.module.css";

const COMING_SOON_MODE = process.env.NEXT_PUBLIC_COMING_SOON === "true";

export default async function Home() {
  const locale = await getLocaleFromCookies();
  const heroImageSrc =
    process.env.NEXT_PUBLIC_HERO_IMAGE_PATH ?? "/hero-image.webp";

  if (COMING_SOON_MODE) {
    return (
      <div className="relative min-h-[100svh] overflow-hidden">
        <Image
          src={heroImageSrc}
          alt={t(locale, { en: "Maie Couture hero", ar: "صورة الغلاف", es: "Imagen principal de Maie Couture" })}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.28),rgba(0,0,0,0.45))]" />

        <section className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl items-center px-6 py-24 text-white sm:px-10">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.28em] uppercase text-white/80">
              {t(locale, { en: "Maie Salameh Couture", ar: "مي سلامة كوتور", es: "Maie Salameh Couture" })}
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-tight sm:text-6xl">
              {t(locale, { en: "Coming Soon", ar: "قريبًا", es: "Muy pronto" })}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
              {t(locale, {
                en: "We are preparing a refined new online experience that blends Palestinian craftsmanship with modern elegance. Launching soon.",
                ar: "نجهّز تجربة تسوّق جديدة تجمع بين الحرفية الفلسطينية والرقي المعاصر. ترقبوا الإطلاق قريبًا.",
                es: "Estamos preparando una nueva experiencia en linea que une la artesania palestina con la elegancia moderna. Lanzamiento muy pronto.",
              })}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-white px-6 py-3 text-[10px] tracking-[0.2em] uppercase text-[--ink] transition hover:bg-white/90"
              >
                {t(locale, { en: "Contact Us", ar: "تواصلوا معنا", es: "Contactanos" })}
              </Link>
              <Link
                href="/boutiques"
                className="inline-flex rounded-full border border-white/60 px-6 py-3 text-[10px] tracking-[0.2em] uppercase text-white transition hover:bg-white/10"
              >
                {t(locale, { en: "Visit Boutiques", ar: "فروعنا", es: "Visitar boutiques" })}
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const copy = (en: string, ar: string, es: string) => t(locale, { en, ar, es });
  const catalog = "/catalog/december-2026/";
  const evening = [
    { slug: "qamar-diamond-cape-gown", photo: "2.webp", name: copy("Qamar Diamond Cape Gown", "فستان قمر بالكاب", "Vestido Qamar con capa") },
    { slug: "zumurrud-draped-gown", photo: "1.webp", name: copy("Zumurrud Draped Gown", "فستان زمرد المنسدل", "Vestido drapeado Zumurrud") },
  ];

  return (
    <div className={styles.editorial}>
      <section className={styles.hero} aria-labelledby="sahra-title">
        <div className={styles.portrait}>
          <Image src={catalog + "sahra-copper-thobe/3.webp"} alt="" fill sizes="(max-width: 700px) 1px, 48vw" className={styles.photo} />
        </div>
        <div className={styles.silhouette}>
          <Image src={catalog + "sahra-copper-thobe/1.webp"} alt={copy("The copper thobe with its embroidered sleeves spread against the desert sky", "الثوب النحاسي بأكمامه المطرزة تحت سماء الصحراء", "El thobe cobrizo con las mangas bordadas extendidas bajo el cielo del desierto")} fill preload sizes="(max-width: 700px) 100vw, 52vw" className={styles.photo} />
        </div>
        <div className={styles.heroText}>
          <p className={styles.kicker}>{copy("Traditional wear", "الزي التقليدي", "Ropa tradicional")}</p>
          <h1 id="sahra-title">{copy("The Sahra Thobe", "ثوب صحرا", "El thobe Sahra")}</h1>
          <div className={styles.heroActions}>
            <Link className={styles.action} href="/shop">{copy("Shop the collection", "تصفّحي المجموعة", "Explorar la colección")}</Link>
            <Link className={styles.action} href="/product/sahra-copper-thobe">{copy("Discover the piece", "اكتشفي القطعة", "Descubrir la pieza")}</Link>
          </div>
        </div>
      </section>

      <nav className={styles.collections} aria-label={copy("Shop by collection", "تسوّقي حسب المجموعة", "Comprar por colección")}>
        {[
          ["bridal", copy("Bridal", "العرائس", "Novias")],
          ["evening-wear", copy("Evening wear", "أزياء السهرة", "Ropa de noche")],
          ["traditional-wear", copy("Traditional wear", "الزي التقليدي", "Ropa tradicional")],
          ["ready-to-wear", copy("Ready-to-wear", "الملابس الجاهزة", "Prêt-à-porter")],
          ["accessories", copy("Accessories", "الإكسسوارات", "Accesorios")],
        ].map(([slug, label]) => <Link key={slug} href={`/shop?category=${slug}`}>{label}</Link>)}
        <Link href="/shop?category=ready-to-wear&subtype=vests-and-blazers">{copy("Vests & Blazers", "فيستات وبلايزرات", "Chalecos y blazers")}</Link>
      </nav>

      <section className={styles.spread} aria-labelledby="evening-title">
        <header className={styles.spreadHead}>
          <h2 id="evening-title">{copy("Evening wear", "أزياء السهرة", "Ropa de noche")}</h2>
          <Link className={styles.action} href="/shop?category=evening-wear">{copy("Explore the collection", "تصفّحي المجموعة", "Explorar la colección")}</Link>
        </header>
        <div className={styles.pair}>
          {evening.map((piece) => (
            <Link key={piece.slug} href={`/product/${piece.slug}`} className={styles.look}>
              <div className={styles.frame}>
                <Image src={catalog + piece.slug + "/" + piece.photo} alt="" fill sizes="(max-width: 700px) 88vw, 43vw" className={styles.photo} />
              </div>
              <span>{piece.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.village} aria-labelledby="village-title">
        <div className={styles.villagePhoto}>
          <Image src={catalog + "the-village-dress/full-length.webp"} alt={copy("The Village Dress, photographed among trees", "فستان القرية بين الأشجار", "El Vestido del Pueblo entre los árboles")} fill sizes="(max-width: 700px) 100vw, 52vw" className={styles.photo} />
        </div>
        <div className={styles.villageStory}>
          <div className={styles.stitch}>
            <Image src={catalog + "the-village-dress/village-embroidery.webp"} alt={copy("Hand-embroidered houses and trees on the skirt", "بيوت وأشجار مطرّزة يدوياً على التنورة", "Casas y árboles bordados a mano en la falda")} fill sizes="(max-width: 700px) 30vw, 14vw" className={styles.photo} />
          </div>
          <p className={styles.kicker}>{copy("Ready-to-wear", "الملابس الجاهزة", "Prêt-à-porter")}</p>
          <h2 id="village-title">{copy("The Village Dress", "فستان القرية", "El Vestido del Pueblo")}</h2>
          <p>{copy("A village of colored rooftops and dark trees, hand embroidered around an ivory skirt.", "قرية من الأسطح الملوّنة والأشجار الداكنة، مطرّزة يدوياً حول تنورة عاجية.", "Un pueblo de tejados de colores y árboles oscuros, bordado a mano alrededor de una falda marfil.")}</p>
          <Link className={styles.action} href="/product/lina-ivory-column-dress">{copy("Shop the dress", "تسوّقي الفستان", "Comprar el vestido")}</Link>
        </div>
      </section>

      <section className={styles.atelier}>
        <div>
          <h2>{copy("Maie Salameh", "مي سلامة", "Maie Salameh")}</h2>
          <p>{copy("From her atelier in Ramallah, Maie brings Palestinian embroidery into contemporary dress.", "من مشغلها في رام الله، تنقل مي التطريز الفلسطيني إلى تصاميم معاصرة.", "Desde su taller en Ramala, Maie incorpora el bordado palestino al vestir contemporáneo.")}</p>
          <Link className={styles.action} href="/about">{copy("Meet the designer", "تعرّفي إلى المصممة", "Conocer a la diseñadora")}</Link>
        </div>
        <video controls playsInline preload="none" poster="/editorial/atelier-poster.webp" aria-label={copy("Film from Maie’s atelier", "فيلم من مشغل مي", "Película del taller de Maie")}>
          <source src="/editorial/atelier.mp4" type="video/mp4" />
        </video>
      </section>

    </div>
  );
}
