"use client";

import { BookOpen, Check, FileText, Lightbulb, Map, Palette } from "lucide-react";
import { useState } from "react";

import { getNotebookThemeByKey, type ThemeKey } from "@/lib/theme-presets";
import styles from "./landing.module.css";

const collections = [
  {
    name: "سفرها",
    icon: Map,
    color: "iris",
    pages: ["سفر به ماسال", "فهرست وسایل سفر", "هزینه‌های اقامت"],
  },
  {
    name: "مطالعه",
    icon: BookOpen,
    color: "mint",
    pages: ["کتاب‌های این ماه", "یادداشت‌های کتاب‌خوانی", "جمله‌های ماندگار"],
  },
  {
    name: "ایده‌ها",
    icon: Lightbulb,
    color: "amber",
    pages: ["طرح پادکست", "موضوع‌های قسمت اول", "مهمان‌های پیشنهادی"],
  },
] as const;

const palette = [
  "iris", "violet", "rose", "coral", "amber", "lime", "mint", "teal", "sky", "ocean",
] satisfies ThemeKey[];

export function CollectionThemeDemo() {
  const [selected, setSelected] = useState(0);
  const [colors, setColors] = useState<ThemeKey[]>(() => collections.map(({ color }) => color));
  const collection = collections[selected];
  const theme = getNotebookThemeByKey(colors[selected]);

  return (
    <article
      className={`${styles.featureCard} ${styles.themeFeature}`}
      style={{ background: `linear-gradient(115deg, ${theme.accentSoft}, white 72%)` }}
    >
      <div className={styles.featureCopy}>
        <span className={styles.featureIcon} style={{ background: theme.sidebarHeaderBg, color: theme.tabText }}>
          <Palette size={20} />
        </span>
        <h3>هر مجموعه، حال‌وهوای خودش رو داره</h3>
        <p>برای هر مجموعه یه رنگ انتخاب کن تا با یه نگاه پیداش کنی.</p>
        <fieldset className={styles.palette}>
          <legend>
            رنگ مجموعهٔ «{collection.name}»
            <span>{theme.label}</span>
          </legend>
          {palette.map((key) => {
            const color = getNotebookThemeByKey(key);
            return (
              <label key={key} title={color.label}>
                <input
                  type="radio"
                  name="preview-color"
                  aria-label={color.label}
                  checked={theme.key === key}
                  onChange={() => setColors(colors.map((value, i) => (i === selected ? key : value)))}
                />
                <span style={{ background: color.tab, color: color.tabText }}>
                  {theme.key === key && <Check size={16} strokeWidth={3} />}
                </span>
              </label>
            );
          })}
        </fieldset>
      </div>
      <div className={styles.collectionPreview}>
        <fieldset className={styles.collectionChoices} aria-label="انتخاب مجموعه برای پیش‌نمایش">
          {collections.map(({ name, icon: Icon }, index) => {
            const tab = getNotebookThemeByKey(colors[index]);
            return (
              <label key={name}>
                <input
                  type="radio"
                  name="preview-collection"
                  aria-label={name}
                  checked={selected === index}
                  onChange={() => setSelected(index)}
                />
                <span style={{ background: tab.tab, color: tab.tabText }}>
                  <Icon size={17} />
                  {name}
                </span>
              </label>
            );
          })}
        </fieldset>
        <div
          className={styles.collectionFolder}
          style={{ background: `linear-gradient(${theme.tab}, ${theme.sidebarHeaderBg})` }}
        >
          <ul aria-label={`صفحه‌های ${collection.name}`} style={{ color: theme.sidebarText }}>
            {collection.pages.map((title, index) => (
              <li key={title}>
                <FileText size={17} style={{ background: theme.accentSoft }} />
                {title}
                <small>{["۲۸", "۲۷", "۲۶"][index]} اردیبهشت</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
