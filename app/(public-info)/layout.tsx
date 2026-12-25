import { LandingFooter, LandingHeader } from "../landing-chrome";
import styles from "../landing.module.css";

export default function PublicInfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.page} id="top">
      <LandingHeader />
      {children}
      <LandingFooter />
    </div>
  );
}
