import Image from "next/image";
import Link from "next/link";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { t } from "@/lib/i18n-shared";
import styles from "./home.module.css";

const COMING_SOON_MODE = process.env.NEXT_PUBLIC_COMING_SOON === "true";

const COLLECTIONS = [
  {
    category: "evening-wear",
    label: { en: "Evening wear", ar: "ملابس السهرة", es: "Ropa de noche" },
    image: "/homepage/evening.webp",
    width: 1100,
    height: 1650,
    alt: { en: "Ice blue evening gown beside stone columns", ar: "فستان سهرة أزرق فاتح بجانب الأعمدة الحجرية", es: "Vestido de noche azul claro junto a columnas de piedra" },
  },
  {
    category: "traditional-wear",
    label: { en: "Traditional wear", ar: "الزي التقليدي", es: "Ropa tradicional" },
    image: "/homepage/traditional.webp",
    width: 1100,
    height: 1650,
    alt: { en: "Garnet traditional embroidered thobe", ar: "ثوب تقليدي مطرز باللون العنابي", es: "Thobe tradicional bordado en granate" },
  },
  {
    category: "ready-to-wear",
    label: { en: "Ready-to-wear", ar: "جاهز للارتداء", es: "Listo para usar" },
    image: "/homepage/ready-to-wear.webp",
    width: 1320,
    height: 1650,
    alt: { en: "Ivory and floral embroidered ready-to-wear trouser set", ar: "طقم جاهز للارتداء باللون العاجي وتطريز الأزهار", es: "Conjunto de pantalón marfil con bordado floral" },
  },
] as const;

const ACCESSORIES = [
  { subtype: "bags", label: { en: "Shop bags", ar: "تسوقي الحقائب", es: "Comprar bolsos" } },
  { subtype: "clutches", label: { en: "Shop clutches", ar: "تسوقي الكلاتش", es: "Comprar clutches" } },
  { subtype: "shoes", label: { en: "Shop shoes", ar: "تسوقي الأحذية", es: "Comprar zapatos" } },
] as const;

const BOUTIQUES = [
  { name: { en: "Al Nijmeh Mall", ar: "النجمة مول", es: "Al Nijmeh Mall" }, city: { en: "Ramallah", ar: "رام الله", es: "Ramala" }, hours: { en: "By appointment", ar: "حسب المواعيد", es: "Con cita previa" } },
  { name: { en: "Sham Center", ar: "شام سنتر", es: "Sham Center" }, city: { en: "Ramallah", ar: "رام الله", es: "Ramala" }, hours: { en: "By appointment", ar: "حسب المواعيد", es: "Con cita previa" } },
  { name: { en: "Q Center", ar: "كيو سنتر", es: "Q Center" }, city: { en: "Rawabi", ar: "روابي", es: "Rawabi" }, hours: { en: "Walk-in", ar: "دخول مباشر", es: "Sin cita" } },
] as const;

export default async function Home() {
  const locale = await getLocaleFromCookies();
  const heroImageSrc =
    process.env.NEXT_PUBLIC_HERO_IMAGE_PATH ?? "/hero-image.jpg";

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


  return (
    <div className={styles.homepage}>
      <section aria-label={t(locale, { en: "Ivory archway campaign", ar: "حملة الأقواس العاجية", es: "Campaña entre arcos" })}>
        <picture className={styles.hero}>
          <source media="(max-width: 650px)" srcSet="/homepage/ivory-mobile-640.webp 640w, /homepage/ivory-mobile-1080.webp 1080w" sizes="100vw" />
          <source media="(min-width: 651px)" srcSet="/homepage/ivory-wide-1280.webp 1280w, /homepage/ivory-wide-2560.webp 2560w" sizes="100vw" />
          {/* The pre-cropped WebP assets give phones and desktops distinct art direction. */}
          <img
            src="/homepage/ivory-wide-1280.webp"
            alt={t(locale, { en: "Two models in ivory and blush embroidered gowns amid stone archways", ar: "عارضتان بفساتين مطرزة باللونين العاجي والوردي بين الأقواس الحجرية", es: "Dos modelos con vestidos bordados en marfil y rosa entre arcos de piedra" })}
            width={1280}
            height={640}
            fetchPriority="high"
            loading="eager"
          />
        </picture>
        <div className={styles.heroCopy}>
          <h1>{t(locale, { en: "Discover the collection", ar: "اكتشفي التشكيلة", es: "Descubre la colección" })}</h1>
          <Link className={styles.quietLink} href="/shop">{t(locale, { en: "Shop the collection", ar: "تسوقي التشكيلة", es: "Comprar la colección" })}</Link>
        </div>
      </section>

      <section className={styles.collectionSection} aria-labelledby="homepage-collections">
        <div className={styles.sectionHeading}>
          <h2 id="homepage-collections">{t(locale, { en: "Explore the collections", ar: "استكشفي المجموعات", es: "Explora las colecciones" })}</h2>
          <Link className={styles.quietLink} href="/shop">{t(locale, { en: "View all", ar: "عرض الكل", es: "Ver todo" })}</Link>
        </div>
        <div className={styles.collectionGrid}>
          {COLLECTIONS.map((collection) => (
            <article key={collection.category} className={styles.collectionCard}>
              <Link href={`/shop?category=${collection.category}&label=${encodeURIComponent(t(locale, collection.label))}`}>
                <Image className={styles.collectionPhoto} src={collection.image} width={collection.width} height={collection.height} alt={t(locale, collection.alt)} sizes="(max-width: 650px) 100vw, 33vw" unoptimized />
                <div className={styles.collectionCaption}>
                  <h3>{t(locale, collection.label)}</h3>
                  <span className={styles.quietLink}>{t(locale, { en: "Discover", ar: "اكتشفي", es: "Descubrir" })}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.story} aria-labelledby="homepage-founder">
        <Image className={styles.storyPhoto} src="/homepage/founder.webp" width={1100} height={1650} alt={t(locale, { en: "Portrait of Maie Salameh in a green embroidered garment", ar: "صورة مي سلامة بثوب أخضر مطرز", es: "Retrato de Maie Salameh con una prenda verde bordada" })} sizes="(max-width: 650px) 90vw, 40vw" unoptimized />
        <div className={styles.storyContent}>
          <span className={styles.eyebrow}>{t(locale, { en: "Founder", ar: "المؤسسة", es: "Fundadora" })}</span>
          <h2 id="homepage-founder">{t(locale, { en: "Maie Salameh", ar: "مي سلامة", es: "Maie Salameh" })}</h2>
          <p>{t(locale, {
            en: "A Palestinian designer from Ramallah blending traditional Palestinian embroidery with modern couture silhouettes, preserving heritage through refined contemporary pieces.",
            ar: "مصممة فلسطينية من رام الله تجمع في تصاميمها بين تطريز فلسطين الأصيل والقصّات المعاصرة، لتقديم قطع تحافظ على الهوية وتعبّر عن القوة والجمال.",
            es: "Diseñadora palestina de Ramala que fusiona el bordado palestino tradicional con siluetas de alta costura contemporáneas, preservando el patrimonio en piezas refinadas.",
          })}</p>
          <Link className={styles.quietLink} href="/about">{t(locale, { en: "Discover her story", ar: "اكتشفي حكايتها", es: "Descubre su historia" })}</Link>
        </div>
      </section>

      <section className={styles.accessories} aria-labelledby="homepage-accessories">
        <div className={styles.feature}>
          <Image className={styles.featurePhoto} src="/homepage/accessories.webp" width={1284} height={1597} alt={t(locale, { en: "Juniper embroidered open-toe mules worn on desert rocks", ar: "حذاء مطرز مفتوح عند الأصابع بين الصخور الصحراوية", es: "Mules bordados de punta abierta entre rocas del desierto" })} sizes="(max-width: 650px) 100vw, 55vw" unoptimized />
          <div className={styles.featureCopy}>
            <h2 id="homepage-accessories">{t(locale, { en: "The finishing touches", ar: "اللمسات الأخيرة", es: "Los toques finales" })}</h2>
            <div className={styles.categoryLinks}>
              {ACCESSORIES.map((accessory) => (
                <Link key={accessory.subtype} className={styles.quietLink} href={`/shop?category=accessories&subtype=${accessory.subtype}`}>{t(locale, accessory.label)}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="homepage-boutiques">
        <h2 id="homepage-boutiques">{t(locale, { en: "Visit our boutiques", ar: "زوري بوتيكاتنا", es: "Visita nuestras boutiques" })}</h2>
        <p>{t(locale, { en: "Discover the Maie Couture experience in Ramallah and Rawabi.", ar: "اكتشفي تجربة ماي كوتور في رام الله وروابي.", es: "Descubre la experiencia de Maie Couture en Ramala y Rawabi." })}</p>
        <div className={styles.locationGrid}>
          {BOUTIQUES.map((boutique) => (
            <div className={styles.location} key={boutique.name.en}>
              <h3>{t(locale, boutique.name)}</h3>
              <span>{t(locale, boutique.city)}</span>
              <span>{t(locale, boutique.hours)}</span>
            </div>
          ))}
        </div>
        <div className={styles.closingLinks}>
          <Link className={styles.quietLink} href="/boutiques">{t(locale, { en: "Explore our boutiques", ar: "استكشفي بوتيكاتنا", es: "Explora nuestras boutiques" })}</Link>
          <Link className={styles.quietLink} href="/contact">{t(locale, { en: "Book an appointment", ar: "احجزي موعداً", es: "Reserva una cita" })}</Link>
        </div>
      </section>
    </div>
  );
}
