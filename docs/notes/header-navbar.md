# Header e NavBar

Sono due componenti separati perché solo il menu deve sapere in che pagina siamo. Così `NavBar` è client e `Header` resta server.

## Header.tsx

```tsx
/* Link al posto di <a>: cambia pagina senza ricaricare tutto il sito. */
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
```

## Header.module.css

```css
/* In un CSS Module Next rinomina le classi, così .header non tocca
   altri componenti. Per questo nel JSX scrivo styles.header e non "header".
   I tag da soli (a, nav) qui non si possono usare: un tag non si può
   rinominare e colpirebbe tutto il sito. */
.header {
  display: flex;
  align-items: center;
  padding: var(--space-md);
  font-family: var(--font-title), sans-serif;
  gap: var(--space-md); /* lo spazio tra gli elementi lo decide il contenitore */
  border-bottom: 1px solid var(--color-border);
}
```

## NavBar.module.css

```css
/* flex: 1 = prenditi lo spazio che avanza tra titolo e bottone.
   Con width: 100% invece li avrebbe schiacciati. */
.nav {
  flex: 1;
}

/* Il flex sta sulla lista e non su nav, perché sono i li da mettere in fila. */
.ul {
  display: flex;
  justify-content: space-around;
  list-style-type: none; /* toglie i pallini */
  gap: var(--space-md);
  font-size: var(--text-xl); /* si eredita: non serve su ogni li */
}

.active {
  color: var(--color-accent);
}
```

## NavBar.tsx, senza map

```tsx
/* usePathname dice in che pagina siamo. È un hook, quindi serve "use client".

   Funziona, ma lo stesso confronto è scritto sei volte:
   per aggiungere una voce devo copiare tutto il blocco. */
export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <ul className={styles.ul}>
        <li>
          <Link
            href="/"
            className={pathname === "/" ? styles.active : undefined}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/games"
            className={pathname === "/games" ? styles.active : undefined}
            aria-current={pathname === "/games" ? "page" : undefined}
          >
            Games
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className={pathname === "/about" ? styles.active : undefined}
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
}
```

## NavBar.tsx, con map

```tsx
/* Uso map quando la struttura si ripete e cambia solo il contenuto.
   I dati stanno in un array: una voce nuova è una riga sola.
   Sta fuori dal componente perché non cambia mai. */
const links = [
  { label: "Home", href: "/" },
  { label: "Games", href: "/games" },
  { label: "About", href: "/about" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <ul className={styles.ul}>
        {links.map(({ label, href }) => {
          // la domanda la faccio una volta, la risposta la uso due volte
          const isActive = pathname === href;

          // con le graffe dopo => il return va scritto, o il menu è vuoto
          return (
            // key: unica e stabile, quindi href e non l'indice
            <li key={href}>
              <Link
                href={href}
                className={isActive ? styles.active : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
```

**Da ricordare:** `className` e `aria-current` sono due cose diverse. La prima cambia l'aspetto, per chi guarda. La seconda dice "pagina corrente" agli screen reader, per chi ascolta.
