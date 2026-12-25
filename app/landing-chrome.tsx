import { ArrowLeft, ArrowUp, Headphones } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import styles from "./landing.module.css";

export function LandingHeader() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="ناوبری اصلی">
        <Link href="/" className={styles.logoLink} aria-label="صفحه اصلی نوتاوا">
          <Image
            src="/brand/notava-logo.png"
            alt="نوتاوا"
            width={142}
            height={46}
            priority
          />
        </Link>

        <div className={styles.navLinks}>
          <Link href="/#features">امکانات</Link>
          <Link href="/#experience">تجربه‌ی نوشتن</Link>
          <Link href="/#security">امنیت و خیال راحت</Link>
          <Link href="/#questions">پرسش‌ها</Link>
        </div>

        <div className={styles.navActions}>
          <Link href="/login" className={styles.loginLink}>ورود</Link>
          <Link href="/signup" className={styles.navCta}>
            شروع در نوتاوا
            <ArrowLeft size={16} />
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function LandingFooter({ showTopLink = true }: { showTopLink?: boolean } = {}) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}>
          <a href="#top" aria-label="نوتاوا، ابتدای صفحه">
            <Image src="/brand/notava-logo.png" alt="نوتاوا" width={142} height={46} />
          </a>
          <p>نوتاوا دفتر یادداشت فارسی توئه<br />ایده‌هات رو بنویس، مرتب کن و هرجا خواستی ادامه بده</p>
          <address className={styles.footerContact}>
            <strong>اطلاعات تماس</strong>
            <span>تهران، میدان ونک، کوچه باران‌برگ، پلاک ۲۶، واحد ۵</span>
            <span>تلفن <bdi dir="ltr">۰۲۱‑۰۳۶۱‑۵۸۴۷</bdi></span>
          </address>
        </div>
        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore">آشنایی با نوتاوا</h2>
          <Link href="/#features">امکانات</Link>
          <Link href="/#experience">تجربه‌ی نوشتن</Link>
          <Link href="/#security">امنیت یادداشت‌ها</Link>
          <Link href="/#questions">پرسش‌های متداول</Link>
          <Link href="/about">درباره نوتاوا</Link>
          <Link href="/guide/first-note">راهنمای اولین یادداشت</Link>
        </nav>
        <nav aria-labelledby="footer-account">
          <h2 id="footer-account">حساب کاربری</h2>
          <Link href="/signup">ساخت حساب</Link>
          <Link href="/login">ورود به حساب</Link>
          <Link href="/forgot-password">بازیابی رمز عبور</Link>
          <Link href="/support">
            <Headphones size={16} aria-hidden="true" />
            ورود به پشتیبانی
          </Link>
        </nav>
        <div className={styles.footerBottom}>
          <div className={styles.rycodeCredit} lang="fa" dir="rtl">
            طراحی و توسعه توسط{" "}
            <a href="https://rycode.ir" target="_blank" rel="noopener noreferrer">
              <strong>
                <span>رای</span>کد | <bdi dir="ltr" lang="en"><span>RY</span>CODE</bdi>
              </strong>
            </a>
          </div>
          <small>© تمامی حقوق این وب‌سایت برای نوتاوا محفوظ است</small>
          {showTopLink && (
            <a href="#top">بازگشت به بالا <ArrowUp size={16} aria-hidden="true" /></a>
          )}
        </div>
      </div>
    </footer>
  );
}
