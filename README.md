# Zanim pojedziesz po auto — landing page

Statyczny, responsywny landing page w języku polskim, przygotowany do publikacji na Netlify lub dowolnym hostingu obsługującym pliki HTML/CSS/JS.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce albo uruchom prosty serwer w katalogu projektu:

```bash
python -m http.server 8000
```

Następnie otwórz `http://localhost:8000`.

## Co trzeba uzupełnić przed sprzedażą

1. Otwórz `site-config.js`.
2. W polu `checkoutUrl` wklej bezpośredni adres checkoutu utworzonego w Naffy, Easycart lub innej platformie.
3. W polu `priceLabel` wpisz rzeczywistą cenę w PLN, np. `49,00` (bez symbolu waluty).
4. W stopce `index.html` uzupełnij prawdziwe dane sprzedawcy, adres, NIP i e-mail.
5. Dodaj rzeczywiste dokumenty: regulamin, politykę prywatności/cookies, informacje o dostawie treści cyfrowej, reklamacjach i prawach konsumenta.
6. Skonfiguruj platformę, aby po zaksięgowaniu płatności dostarczała pełny PDF kupującemu. Nie kopiuj pełnego PDF do publicznego folderu projektu.

Przycisk „Kup teraz” przekieruje do checkoutu wyłącznie wtedy, gdy `checkoutUrl` będzie poprawnym adresem HTTPS. Dopóki pole pozostaje puste, wyświetla informację, że zakup nie jest jeszcze podłączony. Nie ma tu symulacji transakcji.

## Materiały graficzne

- `assets/cover.webp` — okładka wyodrębniona z dostarczonego PDF.
- `assets/hero-garage.webp` — wygenerowane zdjęcie hero.
- `assets/sample-spis-tresci.webp`, `assets/sample-karta-ogloszenia.webp`, `assets/sample-checklista.webp` — wybrane strony demonstracyjne z PDF.
- `assets/favicon.svg` — ikona strony.

Pełny e-book nie znajduje się w projekcie. Publiczne są wyłącznie okładka i wybrane fragmenty demonstracyjne.

## Publikacja na Netlify

Przeciągnij katalog projektu do Netlify Drop albo połącz repozytorium GitHub. Plik `netlify.toml` wskazuje katalog publikacji `.`. Nie jest potrzebny proces budowania ani instalacja zależności.

## Zakres weryfikacji

Projekt nie korzysta z zewnętrznych bibliotek ani trackerów. Zawiera responsywny układ, menu mobilne, FAQ, animacje z uwzględnieniem `prefers-reduced-motion` i działający stan demonstracyjny przycisku zakupu. Przed produkcyjnym startem należy podłączyć płatność/dostawę oraz uzupełnić dane i dokumenty prawne.

Dodatkowo `ANALIZA-PRODUKTU.md` zawiera streszczenie grupy docelowej, problemu, korzyści i rzeczywistych elementów e-booka, przygotowane wyłącznie na podstawie dostarczonego PDF.
