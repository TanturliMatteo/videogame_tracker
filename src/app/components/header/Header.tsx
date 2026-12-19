import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>
        <Link href="/">VideoGame Tracker</Link>
      </h1>
      <nav className={styles.nav}>
        <ul className={styles.ul}>
          <li>Temp1</li>
          <li>Temp2</li>
          <li>Temp3</li>
        </ul>
      </nav>
      <button>Theme</button>
    </header>
  );
}
