# layout.tsx

È la cornice del sito: quello che metto qui compare in tutte le pagine. Sostituisce `index.html` e `main.tsx` di Vite.

## Metadata

```tsx
/* Titolo della tab e descrizione per Google.
   In Vite stavano in index.html, qui li genera Next da questo oggetto.
   Il nome deve essere proprio "metadata", altrimenti Next non lo riconosce. */
export const metadata: Metadata = {
  title: "VideoGame Tracker",
  description: "Track your video game progress and achievements with ease.",
};
```

## Font

```tsx
/* Due font: uno di carattere per i titoli, uno leggibile per il testo.
   Li carica Next, che li serve dal nostro sito invece di chiederli a Google.

   Stanno fuori dal componente perché si preparano una volta sola.
   "variable" è il nome della variabile CSS da creare: anche qui per ruolo,
   così se cambio font non tocco globals.css. */
const pixelifySans = Pixelify_Sans({
  subsets: ["latin"], // solo i caratteri che servono, pesa meno
  variable: "--font-title",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});
```

## Componente

```tsx
/* children è la pagina corrente, come Outlet in React Router.
   LayoutProps<"/"> è il tipo delle props: "/" dice di quale route è il layout. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /* Le classi dei font vanno su html, così le variabili
       arrivano a tutta la pagina. Senza, i font non si vedono. */
    <html lang="en" className={`${pixelifySans.variable} ${inter.variable}`}>
      <body>
        <Header />
        {/* main sta qui, così ce n'è uno solo e le pagine non lo ripetono */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

**Da ricordare, il footer in fondo:** l'altezza dello schermo va sul `body`, non sulla pagina. Se la metto sulla pagina, header e footer si sommano e il footer finisce fuori dallo schermo.

## Server e client

In Next ogni componente nasce **server**: gira sul server e non può usare hook, click o `window`. Diventa **client** solo se scrivo `"use client"` in cima al file.

**La regola:** rendo client solo il pezzo più piccolo che ne ha bisogno.
