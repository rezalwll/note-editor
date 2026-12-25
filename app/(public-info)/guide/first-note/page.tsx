import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import examplePreview from "@/public/landing/feature-editor.webp";

import landing from "../../../landing.module.css";
import styles from "../../public-info.module.css";

const title = "آموزش ساخت اولین یادداشت در نوتاوا";
const description =
  "راهنمای ساخت مجموعه، صفحه و اولین یادداشت فارسی در نوتاوا، از نوشتن متن و افزودن عکس تا ادامه کار روی دستگاه دیگر";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guide/first-note" },
  openGraph: {
    title,
    description,
    url: "/guide/first-note",
    siteName: "نوتاوا",
    locale: "fa_IR",
    type: "article",
  },
};

export default function FirstNoteGuidePage() {
  return (
    <main className={styles.content}>
      <article className={styles.article}>
        <header className={styles.intro}>
          <h1>چطور اولین یادداشتت را در نوتاوا بسازی؟</h1>
          <p>
            می‌خواهی جزوه یک درس را مرتب کنی؟ با یک صفحه برای نکته‌های جلسه اول شروع
            کن و چند عکس و یک فهرست کوتاه از کارهای بعدی را کنارش بگذار
          </p>
        </header>

        <ol className={styles.steps}>
          <li>
            <h2>وارد دفترت شو و یک مجموعه بساز</h2>
            <p>
              <Link href="/signup">حساب بساز</Link> یا <Link href="/login">وارد شو</Link><br />
              روی موبایل، دکمه «+» پایین صفحه را بزن و «مجموعه جدید» را انتخاب کن<br />
              روی دسکتاپ، از نوار مجموعه‌ها همین کار را انجام بده<br />
              برای این مثال
              نام «دانشگاه» را بگذار و یک زیرمجموعه با نام درس بساز
            </p>
          </li>
          <li>
            <h2>یک صفحه باز کن و شروع به نوشتن کن</h2>
            <p>
              زیرمجموعه درس را انتخاب کن و صفحه اولش را باز کن<br />
              برای صفحه جداگانه
              در موبایل، از منوی «+» گزینه «صفحه جدید» را بزن<br />
              در دسکتاپ می‌توانی
              از فهرست صفحه‌ها یک صفحه تازه بسازی<br />
              عنوانی مثل «نکته‌های جلسه اول»
              بگذار و روی فضای خالی بزن تا بلوک متن ساخته شود<br />
              نوار ابزار گزینه‌های
              افزودن عکس و فهرست کارها را هم دارد
            </p>
          </li>
          <li>
            <h2>بعداً از همان‌جا ادامه بده</h2>
            <p>
              تغییرها خودکار ذخیره می‌شوند<br />
              اگر می‌خواهی روی دستگاه دیگر ادامه بدهی،
              صبر کن تا همگام‌سازی تمام شود، بعد با همان حساب وارد شو<br />
              برای پیدا
              کردن این صفحه می‌توانی عنوانش یا یک عبارت از متن را جست‌وجو کنی
            </p>
          </li>
        </ol>

        <figure className={styles.figure}>
          <Image
            className={styles.preview}
            src={examplePreview}
            alt="نمونه یادداشت در نوتاوا با متن، تصویر و فهرست کارها در بلوک‌های جداگانه"
            unoptimized
          />
          <figcaption>نمونه چیدمان متن، تصویر و فهرست کارها در یک صفحه نوتاوا</figcaption>
        </figure>

        <div className={styles.actions}>
          <Link href="/workspace" className={landing.primaryCta}>باز کردن دفتر نوتاوا</Link>
          <Link href="/about" className={landing.secondaryCta}>درباره نوتاوا</Link>
        </div>
      </article>
    </main>
  );
}
