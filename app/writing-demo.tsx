"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Folder, FolderPlus, PencilLine, Smartphone } from "lucide-react";
import { useState } from "react";

import hills from "@/public/landing/notava-hills.webp";
import styles from "./writing-demo.module.css";

const steps = [
  { number: "۱", title: "مجموعه", hint: "یه اسم برای مجموعه‌ات انتخاب کن، مثلاً «سفرها»." },
  { number: "۲", title: "یادداشت", hint: "عنوان و متن اولین یادداشتت رو بنویس." },
  { number: "۳", title: "نمای موبایل", hint: "ببین همین یادداشت روی گوشی چطور دیده می‌شه." },
];

export function WritingDemo() {
  const [step, setStep] = useState(0);
  const [collection, setCollection] = useState("سفرها");
  const [title, setTitle] = useState("سفر به ماسال");
  const [body, setBody] = useState("پنجشنبه ساعت ۶ صبح راه می‌افتیم.\nیادم باشه دوربین و بارونی رو بردارم.");

  return (
    <section className={styles.experience} id="experience" aria-labelledby="writing-title">
      <div className={styles.intro}>
        <h2 id="writing-title">اولین یادداشتت در <span>سه قدم</span></h2>
        <p>همین‌جا امتحان کن. نوشته‌های این بخش ذخیره نمی‌شن.</p>
        <ol className={styles.steps} aria-label="مراحل نوشتن یادداشت">
          {steps.map(({ number, title, hint }, index) => (
            <li key={title}>
              <button
                type="button"
                aria-current={step === index ? "step" : undefined}
                aria-controls="writing-preview"
                onClick={() => setStep(index)}
              >
                <span className={styles.number}>{number}</span>
                <span>{title}<small>{hint}</small></span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.scene} id="writing-preview">
        <Image src={hills} alt="" fill unoptimized />
        <div className={step === 2 ? styles.phone : styles.paper}>
          <span className="sr-only" aria-live="polite">{steps[step].title}</span>
          {step === 0 ? (
            <>
              <h3><FolderPlus size={23} /> مجموعهٔ جدید</h3>
              <label>
                نام مجموعه
                <input
                  type="text"
                  placeholder="مثلاً سفرها"
                  maxLength={32}
                  value={collection}
                  onChange={(event) => setCollection(event.target.value)}
                />
              </label>
            </>
          ) : (
            <div className={styles.path}>
              <Folder size={17} />
              <span>{collection.trim() || "مجموعهٔ بدون نام"}</span>
            </div>
          )}
          {step === 1 && (
            <div className={styles.editor}>
              <input
                aria-label="عنوان یادداشت آزمایشی"
                placeholder="عنوان یادداشت"
                value={title}
                maxLength={60}
                onChange={(event) => setTitle(event.target.value)}
              />
              <textarea
                aria-label="متن یادداشت آزمایشی"
                placeholder="اینجا بنویس…"
                value={body}
                onChange={(event) => setBody(event.target.value)}
              />
            </div>
          )}
          {step === 2 && (
            <div className={styles.reading} tabIndex={0}>
              <h3>{title.trim() || "بدون عنوان"}</h3>
              <p>{body}</p>
            </div>
          )}
          <button
            type="button"
            className={styles.action}
            onClick={() => setStep(step === 1 ? 2 : 1)}
          >
            {step === 0 && <>نوشتن یادداشت <ArrowLeft size={17} /></>}
            {step === 1 && <><Smartphone size={17} /> پیش‌نمایش موبایل</>}
            {step === 2 && <><PencilLine size={16} /> ویرایش یادداشت</>}
          </button>
        </div>
      </div>

      <Link href="/signup" className={styles.signup}>
        ساخت حساب نوتاوا <ArrowLeft size={17} />
      </Link>
    </section>
  );
}
