import Link from "next/link";
import styles from "./Header.module.css";
import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>
        <Link href="/">VideoGame Tracker</Link>
      </h1>
      <NavBar />
      <button>Theme</button>
    </header>
  );
}
