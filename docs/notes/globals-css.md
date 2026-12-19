# globals.css

Qui sta solo quello che vale per tutto il sito. Lo stile dei singoli componenti sta nel loro `.module.css`.

## Palette

```css
/* Tecnica monocromatica: scelgo una sola tinta (il primo numero di hsl)
   e cambio quasi solo la luminosità (l'ultimo).
   La uso perché lo stile è minimal.

   Alternativa, la triade: parto da una tinta e aggiungo 120 due volte.
   Ottengo tre colori equidistanti sulla ruota: più vivace e giocosa. */
:root {
  --color-bg: hsl(250, 10%, 6%);
  --color-card-bg: hsl(250, 10%, 10%); /* poco più chiaro: stacca dallo sfondo */
  --color-text-secondary: hsl(250, 10%, 70%); /* testo meno importante */
  --color-text: hsl(250, 10%, 95%);
  --color-accent: hsl(250, 90%, 70%); /* l'unico acceso: attira l'occhio */
  --color-border: hsl(250, 10%, 20%);
}
```

I nomi dicono il **ruolo**, non il colore: se domani l'accento diventa verde, cambio un valore e il nome resta giusto.

Per sapere se un testo si legge bene non mi fido dell'occhio: ispeziono il testo in Chrome, clicco sul quadratino di `color` e guardo il contrasto. Da 4.5 in su va bene.

## Spaziature

```css
/* Per padding e gap. Uso solo questi valori, mai numeri a caso,
   così le distanze sono coerenti in tutto il sito. */
:root {
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.25rem;
  --space-xl: 1.5rem;
  --space-2xl: 2rem;
}
```

## Dimensioni testo

```css
/* Separate dalle spaziature: se allargo i padding, il testo non cambia.
   In rem, così seguono la dimensione scelta dall'utente nel browser. */
:root {
  --text-sm: 0.875rem;
  --text-md: 1rem; /* la dimensione predefinita del browser */
  --text-lg: 1.25rem;
  --text-xl: 1.5rem; /* link del menu */
  --text-2xl: 2rem;
  --text-3xl: 2.5rem;
}
```

## Reset

```css
/* Il browser mette margini suoi: li azzero, così gli spazi li decido io.
   border-box: padding e bordo stanno dentro la larghezza che imposto,
   invece di aggiungersi. */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

**Da ricordare, il margin collapsing:** il margin di un titolo può "uscire" dal suo contenitore e lasciare uno spazio scoperto sopra. Succede quando niente li separa. Un padding, un bordo o un contenitore flex o grid lo bloccano.

## Base

```css
/* Sul body perché colore e font si ereditano:
   li scrivo una volta e arrivano a tutta la pagina. */
body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body), sans-serif;

  /* Header, main e footer in colonna, alti insieme almeno quanto lo schermo.
     min-height e non height: se la pagina è lunga, il body cresce con lei. */
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Prende lo spazio che avanza e spinge il footer in fondo, anche se la
   pagina è quasi vuota. Stesso trucco di .nav nell'header, ma in verticale. */
main {
  flex: 1;
}

/* Font pixel solo sui titoli grandi: in piccolo si legge male. */
h1,
h2 {
  font-family: var(--font-title), sans-serif;
}
```

## Link

```css
/* I link non ereditano il colore: il browser li fa blu e sottolineati,
   quindi lo imposto io.
   La transition sta qui e non su :hover, così vale all'andata e al ritorno. */
a {
  transition: color 0.3s ease;
  text-decoration: none;
  color: var(--color-text);
}

a:hover {
  color: var(--color-accent);
}
```
