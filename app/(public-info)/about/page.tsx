import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import editorPreview from "@/public/landing/notava-editor-compact.webp";

import landing from "../../landing.module.css";
import styles from "../public-info.module.css";

const title = "درباره نوتاوا | دفتر یادداشت فارسی آنلاین";
const description =
  "نوتاوا (Notava) یک دفتر یادداشت شخصی فارسی برای نوشتن، مرتب‌کردن یادداشت‌ها در مجموعه‌ها و ادامه کار روی موبایل و دسکتاپ است";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title,
    description,
    url: "/about",
    siteName: "نوتاوا",
    locale: "fa_IR",
    type: "website",
  },
};

export default function AboutNotavaPage() {
  return (
    <main className={styles.content}>
      <div className={styles.hero}>
        <div>
          <h1>نوتاوا، دفتر یادداشت شخصی فارسی</h1>
          <p>
            در نوتاوا (<bdi lang="en">Notava</bdi>) می‌توانی یک صفحه را از متن، تصویر و فهرست
            کارها بسازی و هر تکه را هرجا به کارت می‌آید بگذاری<br />
            دفترت در مرورگر موبایل و
            کامپیوتر در دسترس است و می‌توانی با همان حساب روی دستگاه دیگر ادامه بدهی
          </p>
          <div className={styles.actions}>
            <Link href="/guide/first-note" className={landing.primaryCta}>ساخت اولین یادداشت</Link>
            <Link href="/#experience" className={landing.secondaryCta}>امتحان کردن دمو</Link>
          </div>
        </div>
        <Image
          className={styles.preview}
          src={editorPreview}
          alt="یک صفحه یادداشت با تصویر، متن و فهرست کارها در ویرایشگر نوتاوا"
          unoptimized
        />
      </div>

      <div className={styles.sections}>
        <section>
          <h2>از یک صفحه تا یک دفتر مرتب</h2>
          <p>
            صفحه‌ها را در زیرمجموعه‌ها بگذار و زیرمجموعه‌ها را در مجموعه‌های رنگی مرتب کن<br />
            برای نمونه یک مجموعه به نام «دانشگاه» بساز، برای هر درس یک زیرمجموعه داشته باش
            و نکته‌های هر جلسه را در صفحه‌ای جدا بنویس
          </p>
        </section>

        <section>
          <h2>یادداشت قبلی‌ات را دوباره پیدا کن</h2>
          <p>
            از جست‌وجوی نوتاوا می‌توانی با عنوان، متن، برچسب یا نام فایل به صفحه مربوط
            برسی<br />
            تغییرات خودکار ذخیره می‌شوند و با اتصال به اینترنت همگام می‌شوند
          </p>
        </section>

        <section>
          <h2>قفل برنامه و نسخه پشتیبان</h2>
          <p>
            از تنظیمات می‌توانی برای نوتاوا قفل الگویی فعال کنی یا از فضای کاری‌ات
            فایل پشتیبان بگیری<br />
            برای دسترسی به یادداشت‌ها روی دستگاه دیگر با همان
            حساب وارد شو
          </p>
        </section>
      </div>
    </main>
  );
}
