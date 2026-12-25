import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  FolderOpen,
  Layers3,
  Move,
  Plus,
  Search,
} from "lucide-react";

import { NOTAVA_ORIGIN } from "@/lib/public-site";
import layoutPreview from "@/public/landing/feature-editor.webp";
import searchPreview from "@/public/landing/feature-search.webp";
import structurePreview from "@/public/landing/feature-structure.webp";
import editorPreview2x from "@/public/landing/notava-editor-2x.webp";
import compactEditorPreview from "@/public/landing/notava-editor-compact.webp";
import editorPreview from "@/public/landing/notava-editor.webp";
import lockPreview from "@/public/landing/notava-lock.webp";
import { CollectionThemeDemo } from "./collection-theme-demo";
import { HomeScrollControl } from "./home-scroll-control";
import { LandingFooter, LandingHeader } from "./landing-chrome";
import { WritingDemo } from "./writing-demo";
import styles from "./landing.module.css";

const title = "نوتاوا | دفتر یادداشت فارسی برای موبایل و دسکتاپ";
const description =
  "با نوتاوا، دفتر یادداشت فارسی آنلاین، متن و تصویر را آزادانه بچینید، یادداشت‌ها را در مجموعه‌ها مرتب کنید و روی موبایل و دسکتاپ ادامه دهید.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "نوتاوا",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/landing/notava-editor.webp",
        width: editorPreview.width,
        height: editorPreview.height,
        alt: "محیط دفتر یادداشت فارسی نوتاوا",
      },
    ],
  },
};

const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "نوتاوا",
  alternateName: "Notava",
  url: new URL("/", NOTAVA_ORIGIN).href,
  inLanguage: "fa",
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className={styles.page} id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData).replace(/</g, "\\u003c") }}
      />
      <div className={styles.heroBackdrop} aria-hidden="true">
        <span className={styles.heroOrbOne} />
        <span className={styles.heroOrbTwo} />
        <span className={styles.heroGrid} />
      </div>

      <LandingHeader />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <h1>
              نوتاوا،{" "}
              <span>دفتر یادداشت فارسی</span>
            </h1>
            <p className={styles.heroLead}>
              یک جای آرام برای فکرهای شلوغ. یادداشت‌هایت را بنویس، مرتب کن و روی موبایل یا دسکتاپ ادامه بده.
            </p>
            <div className={styles.heroActions}>
              <Link href="/signup" className={styles.primaryCta}>
                فضای خودم رو می‌سازم
                <ArrowLeft size={19} />
              </Link>
              <Link href="/login" className={styles.secondaryCta}>
                حساب دارم، میام تو
              </Link>
            </div>
            <div className={styles.heroProof} aria-label="ویژگی‌های اصلی">
              <span><CheckCircle2 size={16} /> چیدمان آزاد بلوکی</span>
              <span><CheckCircle2 size={16} /> ذخیره‌ی خودکار</span>
            </div>
          </div>

          <picture className={styles.editorPreview}>
            <source
              media="(max-width: 520px)"
              srcSet={compactEditorPreview.src}
              width={compactEditorPreview.width}
              height={compactEditorPreview.height}
            />
            <source srcSet={`${editorPreview2x.src} 2x, ${editorPreview.src} 3x`} />
            <Image
              src={editorPreview}
              alt="یادداشت جلسه در ویرایشگر نوتاوا، همراه با مجموعه‌های رنگی و فهرست یادداشت‌ها"
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
          </picture>
        </section>

        <section className={styles.promiseStrip} aria-label="مزیت‌های نوتاوا">
          <div>
            <Move size={22} />
            <span><strong>هرجور راحتی بنویس</strong><small>بلوک‌ها رو جابه‌جا کن و اندازه‌شون رو خودت تنظیم کن</small></span>
          </div>
          <div>
            <Layers3 size={22} />
            <span><strong>همه‌چیز دم دستت باشه</strong><small>از مجموعه تا صفحه، ایده‌هات رو راحت پیدا کن</small></span>
          </div>
          <div>
            <Search size={22} />
            <span><strong>سریع پیداش کن</strong><small>هرچی می‌خوای، با یه جست‌وجو بهش برس</small></span>
          </div>
        </section>

        <section className={styles.featuresSection} id="features">
          <SectionHeading
            eyebrow="چیزهایی که کار رو راحت می‌کنن"
            title="نوشتن و مرتب‌کردن قرار نیست سخت باشه."
            description="نوتاوا ابزارهاش رو آماده کرده تا تو فقط روی فکرهات تمرکز کنی و فضای خودت رو همون‌طور که دوست داری بچینی."
          />

          <div className={styles.bentoGrid}>
            <article className={`${styles.featureCard} ${styles.editorFeature}`}>
              <div className={styles.featureCopy}>
                <span className={styles.featureIcon}><Move size={20} /></span>
                <h3>صفحه‌ات رو هرجور دوست داری بچین</h3>
                <p>
                  متن، تصویر و فهرست کارها رو جداگانه بچین؛ جابه‌جاشون کن،
                  اندازه‌شون بده و صفحه رو شبیه فکر خودت بساز.
                </p>
              </div>
              <Image
                className={styles.featurePreview}
                src={layoutPreview}
                alt="یادداشت سفر به ماسال با عکس قابل جابه‌جایی کلبه در کنار زمان حرکت و فهرست کارهای سفر"
                unoptimized
              />
            </article>

            <article className={`${styles.featureCard} ${styles.structureFeature}`}>
              <div className={styles.featureCopy}>
                <span className={`${styles.featureIcon} ${styles.mintIcon}`}><FolderOpen size={20} /></span>
                <h3>هر چیزی جای خودش</h3>
                <p>پروژه‌های بزرگ و یادداشت‌های روزانه‌ات رو همون‌طور که دوست داری مرتب کن.</p>
              </div>
              <Image
                className={styles.featurePreview}
                src={structurePreview}
                alt="تب سفرها در مجموعهٔ شخصی با صفحه‌های سفر به ماسال، فهرست وسایل سفر و هزینه‌های اقامت"
                unoptimized
              />
            </article>

            <article className={`${styles.featureCard} ${styles.searchFeature}`}>
              <div className={styles.featureCopy}>
                <span className={`${styles.featureIcon} ${styles.skyIcon}`}><Search size={20} /></span>
                <h3>دنبالش می‌گردی؟ پیداش می‌کنی</h3>
                <p>توی عنوان، متن، برچسب‌ها و فایل‌ها بگرد و مستقیم برو سراغ همون صفحه.</p>
              </div>
              <Image
                className={styles.featurePreview}
                src={searchPreview}
                alt="نتایج جست‌وجوی ماسال در عنوان یادداشت، متن صفحه و نام فایل عکس کلبه"
                unoptimized
              />
            </article>

            <CollectionThemeDemo />
          </div>
        </section>

        <WritingDemo />

        <section className={styles.securitySection} id="security">
          <div className={styles.securityGlow} aria-hidden="true" />
          <div className={styles.securityCopy}>
            <h2>یادداشت‌های تو، مال خودت می‌مونن.</h2>
            <p>
              با قفل الگویی، کنترل تعارض‌ها و ابزارهای پشتیبان، خیالت از بابت
              یادداشت‌هات راحت‌تره.
            </p>
            <ul>
              <li><Check size={16} /> قفل جداگانه برای ورود سریع و امن</li>
              <li><Check size={16} /> دیدن هر دو نسخه وقتی تغییری با تغییر دیگر قاطی می‌شود</li>
              <li><Check size={16} /> گرفتن و برگرداندن نسخه‌ی پشتیبان فضای کاری</li>
            </ul>
          </div>

          <Image
            className={styles.securityVisual}
            src={lockPreview}
            alt="صفحهٔ قفل نوتاوا با شبکهٔ ۹ نقطه‌ای برای رسم الگوی ورود"
            unoptimized
          />
        </section>

        <section className={styles.questionsSection} id="questions">
          <SectionHeading
            eyebrow="چند سؤال کوتاه"
            title="قبل از شروع شاید این‌ها به کارت بیاد."
            description="چند جواب ساده برای سؤال‌هایی که ممکنه موقع شروع داشته باشی."
          />
          <div className={styles.faqList}>
            <details>
              <summary>می‌تونم نوتاوا رو روی موبایل نصب کنم؟ <Plus size={19} /></summary>
              <p>بله، نوتاوا یک وب‌اپ نصب‌شدنیه و روی موبایل و دسکتاپ خوب کار می‌کنه.</p>
            </details>
            <details>
              <summary>می‌تونم از کارهام نسخه‌ی پشتیبان بگیرم؟ <Plus size={19} /></summary>
              <p>از تنظیمات، فضای کارت رو به‌صورت فایل بگیر و هر وقت خواستی دوباره برش گردون.</p>
            </details>
            <details>
              <summary>اگه هم‌زمان روی دو دستگاه تغییر بدم چی؟ <Plus size={19} /></summary>
              <p>اگر تغییرها با هم قاطی بشن، هر دو نسخه رو نشونت می‌دیم تا خودت تصمیم بگیری.</p>
            </details>
          </div>
        </section>

        <section className={styles.finalCtaSection}>
          <div className={styles.finalCtaArt} aria-hidden="true">
            <span className={styles.finalSheetOne} />
            <span className={styles.finalSheetTwo} />
            <Image src="/brand/notava-icon-512.png" alt="" width={132} height={132} />
          </div>
          <div className={styles.finalCtaCopy}>
            <span className={styles.eyebrow}>فکر بعدی همین نزدیکی‌هاست</span>
            <h2>براش یه جا درست کن.</h2>
            <p>فضای نوتاوا رو بساز و اولین صفحه‌ات رو همون‌طور که دوست داری راه بنداز.</p>
            <div className={styles.heroActions}>
              <Link href="/signup" className={styles.primaryCta}>بزن بریم <ArrowLeft size={19} /></Link>
              <Link href="/login" className={styles.secondaryCta}>ورود به حساب</Link>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter showTopLink={false} />
      <HomeScrollControl />
    </div>
  );
}
