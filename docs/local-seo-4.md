# Lokalne SEO 4.0 — parkettleggingoslo.no

Aktualny stan opisuje [etap F](#etap-f). Ograniczenia i lista plików w etapie E dokumentują stan z 24 grudnia, przed poprawką hydratacji.

## A · Inspekcja i wznowienie — zakończone 24.12.2026

- Właściwy katalog to `C:/Users/ddlas/Code/parkettleggingoslo`, gałąź `main`, HEAD `9b8e908`. Początkowo czyste drzewo, bez zmian staged. Przed edycją zapisałem poza repozytorium sumy SHA-256 wszystkich 161 śledzonych plików.
- Przeczytałem README i dokumentację integracji, nawigacji, domeny, cen, portfolio, fotografii i pakietów. Brak pliku AGENTS.md. Po wznowieniu porównałem stan z raportem i sprawdziłem oba diffy. Doszedł tylko nieśledzony brief właściciela w katalogu głównym. Przeczytałem go, pozostawiam bez zmian i poza indeksem. Wcześniejszy stan prac obejmował tylko etap A.
- Next 16 App Router w `app/`, React 19, TypeScript strict i Tailwind 4. Wspólny Header, Footer z layoutu, skip link, focusowalny main i natywne przewijanie z zachowaniem preferencji ograniczonego ruchu. Sitemap przed zmianami obejmuje 6 głównych adresów i 14 opublikowanych projektów.
- Oslo pozostaje na `/` z aktualnym title „Parkettlegging i Oslo – Parkett, fiskeben og gulvlegging” i H1 „Gulvlegging og parkettlegging i Oslo”. `/gulvlegging` pozostaje stroną ogólną. Obowiązuje HTTPS bez www, jeden podmiot w Haslum i istniejący helper metadanych.
- Potwierdzone realizacje to Bekkestua, Høvik, Jar i dwa projekty w Asker. W pozostałych trzech gminach brak udokumentowanych prac w rejestrze. Zasięg usług i obu pakietów obejmuje wszystkie sześć gmin na tych samych warunkach, łącznie z wniesieniem. Zachowuję zakres opinii, galerii i bezpłatnych wizyt.
- Testy Node korzystają z obecnego kompilatora TS i atrap. Build uruchamia kontrolę manifestu zdjęć. W przeglądarce trzeba przechwycić API przed wejściem na stronę. Bez instalacji, commitów, publikacji i zmian zewnętrznych.

## B · Architektura — zakończone

- Pięć niezależnych plików `page.tsx` pod dokładnymi adresami z briefu, bez dynamicznej trasy w katalogu głównym. Każdy przekazuje typowane dane i własne sekcje do komponentu serwerowego. Zastosowałem tytuły, H1 i opisy z briefu.
- Wspólny szablon zachowuje Header, Footer z layoutu, skip link, kolory, szerokości kontenera i natywne przewijanie. Widoczne okruszki i JSON-LD korzystają z jednej listy. Link telefoniczny współdzieli dotychczasowe wywołanie `phone_click` z mobilnym paskiem. Bez dodatkowego formularza.
- Pierwsze sprawdzenie TypeScript bez błędów. W etapie C pozostają zróżnicowane sekcje merytoryczne, zdjęcia oraz linki zwrotne. Etap D obejmuje ceny, nawigację po obszarze, aktualizację zasięgu i sitemapę.

## C · Treść, zdjęcia i realizacje — zakończone

- Bærum otwiera realizacja na Bekkestua, z osobnym wyjaśnieniem klejenia styków w tym zleceniu. Dalsze karty prowadzą do Høvik i Jar. Bez przypisania historycznych zdjęć do modeli z pakietów.
- Asker zestawia obok siebie prosty parkiet Pergo Lofoten i laminat Kronotex w jodełkę. Linki w obie strony wykorzystują wyniki istniejącego filtra publikacji. Dodano powroty w sekcji pracy na pięciu stronach projektów.
- Lillestrøm rozdziela demontaż i wywóz w trzech wariantach. Etykiety sprawdziłem w konfiguracji i komponencie kalkulatora. Lørenskog prowadzi od etykiety własnego parkietu do oceny podłoża, podkładu i listew. Przykład zapytania jest zwykłym tekstem. Drammen zawiera listę pomiarów, ocenę przejść, drzwi i progów.
- Trzy zdjęcia z galerii są ilustracjami bez przypisania do gmin. Zweryfikowałem [stacje ROAF](https://roaf.no/gjenvinningsstasjoner/) i [ponowne użycie niewykorzystanych materiałów w RfD](https://www.rfd.no/sorteringsguide/ombruk/byggevarer-til-ombruk). Nie przenoszę zmiennych godzin ani cen. Sprawdziłem również [wskazówki Google dotyczące stron przejściowych](https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse).
- TypeScript i kontrola białych znaków śledzonego diffu przeszły. Pełne testy HTML i przeglądarki w E.

## D · Zasięg, oferta i SEO — zakończone

- Z jednej listy powstają nazwy obszarów usług, zasięg pakietów i sześć wartości `areaServed` istniejącej firmy. Lista służy też do zbudowania widocznych linków na stronie głównej i stronie ogólnej oraz pięciu pozycji w sitemapie. Oslo na stronie głównej jest tekstem, na ogólnej linkiem do `/`.
- Dostosowałem sekcje usług i wyceny, wstęp pakietowy, stopkę, FAQ z jego danymi strukturalnymi oraz opis mobilnego paska. Pozostawiłem historyczne lokalizacje galerii i portfolio, opinie oraz dotychczasową odpowiedź o bezpłatnej wizycie.
- Hero ma telefon i zapytanie. Oddzielna sekcja najpierw kieruje do wyceny pracy na `/priser`, potem do `/parkett-med-montering`. Nazwy, kwoty, VAT i minimum pochodzą ze wspólnej konfiguracji. W cenie są materiał z zapasem, dostawa z wniesieniem i montaż. Podkład, listwy i ich montaż, prace przy podłożu i inne dodatki rozlicza się osobno.
- TypeScript, 9 istniejących testów i `git diff --check` przeszły. Poza zasięgiem brak zmian w pliku produktów. Silniki i formularze pozostają bez zmian.

## E · Walidacja, poprawki i podgląd — zakończone 24.12.2026

### Adresy do odbioru

Lokalny serwer produkcyjny Next.js nasłuchuje na [127.0.0.1:3040](http://127.0.0.1:3040/). Każda strona poniżej jest statyczna. Wszystkie mają jeden H1, unikalny tytuł i opis z briefu, canonical HTTPS bez www, zgodne Open Graph i Twitter oraz widoczne okruszki ze zgodnym BreadcrumbList.

| Podgląd | HTTP | Treść i zdjęcia | 320 / 375 / 768 / 1440 px |
| --- | --- | --- | --- |
| [Bærum](http://127.0.0.1:3040/gulvlegging-baerum) | 200 | Bekkestua jako pierwsze, Høvik, Jar. Trzy zdjęcia z rejestru | 4/4 |
| [Asker](http://127.0.0.1:3040/gulvlegging-asker) | 200 | Dwa materiały i wzory, trzy zdjęcia z rejestru, karty obok siebie od 768 px | 4/4 |
| [Lillestrøm](http://127.0.0.1:3040/gulvlegging-lillestrom) | 200 | Demontaż, wywóz, ROAF. Jedno zdjęcie z galerii | 4/4 |
| [Lørenskog](http://127.0.0.1:3040/gulvlegging-lorenskog) | 200 | Własny parkiet, podłoże i listwy. Jedno zdjęcie z galerii | 4/4 |
| [Drammen](http://127.0.0.1:3040/gulvlegging-drammen) | 200 | Pomiary w kilku pokojach, przejścia, RfD. Jedno zdjęcie detalu z galerii | 4/4 |

Warto porównać [stronę główną](http://127.0.0.1:3040/#omrade), [usługi](http://127.0.0.1:3040/gulvlegging#omrade), [wycenę pracy](http://127.0.0.1:3040/priser), [pakiety](http://127.0.0.1:3040/parkett-med-montering) i [mapę witryny](http://127.0.0.1:3040/sitemap.xml). Serwer działa lokalnie do zatrzymania procesu lub wyłączenia komputera. Po zatrzymaniu można odtworzyć podgląd z istniejącego buildu poleceniem `npm.cmd run start -- --hostname 127.0.0.1 --port 3040`.

### Kontrole techniczne

| Sprawdzenie | Wynik |
| --- | --- |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false` | OK |
| `npm.cmd run lint` | OK, bez ostrzeżeń ESLint |
| `node --test` | 13/13, w tym 9 niezmienionych regresji i 4 nowe testy |
| `npm.cmd run build` | OK, 34/34 wpisy w generowaniu Next, 5 nowych statycznych tras, 14 ścieżek projektów. Ostrzeżenie Node DEP0205 o module.register() |
| `git diff --check` i `git diff --cached --check` | Kod 0. Git informuje o swojej konwersji LF na CRLF. Dodatkowo sprawdzone końce linii i białe znaki w 10 nowych plikach |
| Sitemap i robots | 25 unikalnych adresów HTTPS bez www, w tym dokładnie 5 nowych. Robots wskazuje prawidłową sitemapę |
| HTML bez JS | 25/25 HTTP 200, w tym wszystkie 20 wcześniejszych stron. Każdy dokument ma jeden main, H1, Header i Footer, unikalne ID, właściwy canonical i OG URL. Główny URL bez ukośnika i z ukośnikiem porównany po normalizacji |
| Strony nieistniejące | 404 dla obcej gminy, dodatkowego slugu Oslo, obcego projektu, nieznanej strony i próby otwarcia pliku briefu jako publicznego URL |
| Linki i obrazy | 864 wystąpienia odnośników wewnętrznych, w tym 423 z kotwicą. Wszystkie cele istnieją. 72 różne adresy grafik źródłowych i społecznościowych oraz 71 adresów obrazów z HTML po optymalizacji odpowiedziały prawidłowo |
| Treść i dane | Porównanie title, H1 i description z briefem, także po wejściu z parametrem. Sprawdzone opisy po usunięciu nazw gmin. Jedna firma i sześć obszarów na wszystkich 25 stronach. Zachowane Haslum i identyfikator 996768031 |

### Przeglądarka, formularze i poprawki

- Chrome 159 na Windows, wszystkie 25 stron na czterech szerokościach, 100/100 bez poziomego przewijania. Osobno Edge 159 z ustawieniem nb-NO, 20/20 kombinacji dla nowych stron, załadowane obrazy, pola dotykowe CTA o wysokości co najmniej 44 px i poprawne przejścia do pustego kontaktu. Przejrzane także zrzuty ekranów.
- Przejście od dolnej sekcji strony głównej do początku podstrony, Wstecz i Dalej. Powrót odtworzył dokładnie 8128 px przy 1440 px i 15215 px przy 320 px. Kontakt znalazł się ok. 80 px poniżej góry okna. Sprawdzone kotwice `#pris`, `#priser`, `#hjem`, `#tjenester`, `#referanser`, `#kundeomtaler`, ograniczony ruch, obie galerie, klawiatura i dotyk w emulacji.
- Wszystkie pięć lokalnych stron przeszło skip link, focus 3 px, Tab, Enter, Escape, powrót fokusu do przycisku menu, rozwijanie pytań i powrót z właściwych projektów. Zdarzenie telefonu sprawdzone pięć razy z zablokowanym wybieraniem numeru.
- Przy 320 px wykryłem przykrycie ostatniego linku stopki przez mobilny pasek. Dodałem obserwację widoczności stopki. Po przebudowie link jest dostępny przy 320 i 375 px. Pasek nadal działa w sekcji lokalnej i znika przy formularzu. Doprecyzowałem też wskazówki do wyceny na każdej podstronie i wyłączyłem dziedziczenie słów kluczowych Oslo na tych pięciu trasach.
- Kalkulator pracy na stronie głównej i `/priser` sprawdzony przez przejście z lokalnej strony. Przy 46 m² parkietu na klik sprawdziłem demontaż z automatyczną sugestią wywozu, zmianę na „Ingen” przy nadal włączonym demontażu oraz odwrotne ustawienie z samym odbiorem starej podłogi po demontażu przez klienta. Prawidłowe sumy z VAT wyniosły 21 850 i 18 948 NOK. Sprawdziłem przeniesienie wyborów do edytowalnej wiadomości.
- Dla każdego pakietu na czterech szerokościach sprawdziłem 10, 9, 10,5 i 35 m². Łącznie 32 przypadki. Dla 10 i 35 m² MEISTER dał 14 900 i 52 150 NOK, a Bjelin 13 900 i 48 650 NOK. Kalkulator odrzucił 9 i 10,5 bez zaokrąglania. Przełączenie produktu i wielkości nie usuwa uwag. Sprawdzone pole zgody, nieprawidłowy telefon, fokus, podsumowanie i stan wysyłki.
- Przed nawigacją Playwright przechwytywał żądania do `/api/handshake`, `/api/footprint` i `/api/contact`. Osiem symulowanych wysyłek zakończyło się odpowiedzią atrapy. Nie wysłano prawdziwego zapytania, nie dzwoniono i nie przekazano zdarzeń do serwera. Atrapy obowiązywały tylko w sesjach testowych. Zwykła przeglądarka właściciela korzysta z niezmienionego API.

### Ograniczenia i odbiór ręczny

- Przy bezpośrednim wczytaniu `/` i `/priser` z językiem nb-NO występuje React #418. Istniejący `PriceCalculator.tsx` wywołuje `toLocaleString()` bez języka. Lokalny Node generuje „5,000”, a norweski Chrome „5 000”. Porównanie z en-US potwierdziło zgodność przy identycznym formacie. Problem nie wystąpił na pięciu lokalnych stronach ani przy testowanych przejściach do kalkulatorów z tych stron. Ze względu na ochronę kalkulatorów nie zmieniałem ich kodu. Warto osobno ujednolicić formatowanie przy przyszłych pracach nad kalkulatorem.
- Przy dłuższym postoju na stronie Chrome potrafi ostrzec o wcześniejszym wczytaniu nieużywanego jeszcze arkusza CSS z `/priser`. Potwierdziłem to na Bærum i stronie ogólnej. Arkusz jest dostępny. Nie zmieniałem mechanizmu nawigacji Next.
- Nie sprawdzałem fizycznych telefonów, Safari, prawdziwej poczty, połączeń telefonicznych, ruchu produkcyjnego ani indeksacji. Przed publikacją warto przejrzeć podpisy zdjęć, lokalne wskazówki i przejście z własnym parkietem do wyceny pracy na telefonie. Nie wysyłać testu z normalnej przeglądarki do rzeczywistej skrzynki.
- Po publikacji przez właściciela warto sprawdzić w Search Console wykrycie adresów i wybrane canonicale. Po 28 pełnych dniach porównać z poprzednimi 28 dniami łączne kliknięcia dla zapytań dotyczących każdej gminy na całej domenie, także na `/` i `/gulvlegging`. Zestawić je z rozmowami, wartościowymi zapytaniami, wycenami i zleceniami. Samo kliknięcie numeru nie potwierdza rozmowy.

### Dokładny wykaz zmian

10 nowych plików

- `app/gulvlegging-asker/page.tsx`
- `app/gulvlegging-baerum/page.tsx`
- `app/gulvlegging-drammen/page.tsx`
- `app/gulvlegging-lillestrom/page.tsx`
- `app/gulvlegging-lorenskog/page.tsx`
- `components/LocalFlooringPage.tsx`
- `components/ServiceAreaLinks.tsx`
- `docs/local-seo-4.md`
- `lib/localFlooring.ts`
- `tests/local-seo.test.mjs`

16 zmodyfikowanych plików

- `app/LocalSeo.tsx`
- `app/fiskebensparkett/page.tsx`
- `app/gulvlegging/page.tsx`
- `app/layout.tsx`
- `app/parkett-med-montering/page.tsx`
- `app/priser/page.tsx`
- `app/sitemap.ts`
- `components/FAQ.tsx`
- `components/Footer.tsx`
- `components/Hero.tsx`
- `components/HomePackageOffers.tsx`
- `components/ProjectDetail.tsx`
- `components/StickyMobileCTA.tsx`
- `lib/faqItems.ts`
- `lib/packageProducts.ts`
- `lib/siteConfig.ts`

Sumy kontrolne 145 pozostałych śledzonych plików, w tym wszystkich 82 plików publicznych, są zgodne ze stanem początkowym. Porównanie pliku produktów wykazało wyłącznie import i podpięcie listy gmin. Brief dodany przez właściciela w trakcie pracy pozostaje nieśledzony i niezmieniony. Niczego nie dodano do indeksu Git. Skrypty QA, zrzuty i pomiary lokalne są poza repozytorium w `C:/Users/ddlas/.codex/visualizations/2026/12/24/01a2a8c4-54b1-73b0-8b1e-b9c1984db80d/`. Nie dodano zależności, commitów ani zmian w usługach zewnętrznych.

<a id="etap-f"></a>

## F · Hydratacja i kontrola przed wydaniem — zakończone 28.12.2026

**Rekomendacja** — wersja gotowa do odbioru przed publikacją. Oba źródła React #418 usunięto w sprawdzonych scenariuszach. Działający [podgląd lokalny](http://127.0.0.1:3040/) i [cennik](http://127.0.0.1:3040/priser) korzystają z produkcyjnego buildu Next.js. Nie wykonano publikacji.

### Odtworzenie i przyczyna

Przed zmianami porównałem stan roboczy z etapami A–E i zapisałem sumy SHA-256 172 plików. Na lokalnym buildzie sprzed poprawki zatrzymałem skrypty do odczytu HTML i początkowego DOM, po czym porównałem tekst całego kalkulatora, referencję do elementu sumy oraz błędy konsoli i Reacta. Wymusiłem też przeładowanie z pominięciem pamięci podręcznej oraz nawigację wewnętrzną z Lørenskog bez zmiany dokumentu.

Przy 45 m² laminatu z VAT serwer Node 26.13.1 (domyślnie `en-150`) używał przecinków. Przeglądarka wybierała własny język. Wartości liczbowe były równe. Przed poprawką na obu adresach wystąpiło łącznie osiem błędów #418 przy wejściu bezpośrednim i twardym odświeżeniu. Przy przejściu wewnętrznym w nb-NO i pl-PL ceny różniły się od HTML serwera bez błędu hydratacji.

| Środowisko | Minimum przed | Suma przed | Minimum po | Suma po |
| --- | --- | --- | --- | --- |
| Serwer | `5,000 kr` | `11,813 kr` | `5 000 kr` | `11 813 kr` |
| nb-NO | `5 000 kr` | `11 813 kr` | `5 000 kr` | `11 813 kr` |
| en-US | `5,000 kr` | `11,813 kr` | `5 000 kr` | `11 813 kr` |
| pl-PL | `5000 kr` | `11 813 kr` | `5 000 kr` | `11 813 kr` |

W `components/PriceCalculator.tsx` wywołania `toLocaleString()` bez języka wpływały na minimum i sumę (wiersze 122 i 360 przed zmianą) oraz warunkowo na koszt odpadów i informację o minimum (371 i 377). W `components/HomeClient.tsx` takie same wywołania w wierszach 30 i 33 działały dopiero przy przekazaniu wyceny do formularza. Wszystkie te miejsca korzystają teraz z `lib/formatPriceNumber.ts` i jednej instancji `Intl.NumberFormat("nb-NO")`. Potwierdziłem U+00A0 między grupami cyfr i U+0020 przed `kr`. Zachowano etykiety, precyzję, zaokrąglenia, VAT, cenę jednostkową `263 kr/m²` i strukturę wiadomości. Funkcja pakietowa dodaje walutę i służy do prezentacji pełnych koron, dlatego pozostała osobna.

Po poprawce samych liczb odtworzyłem drugie #418 na `/` w nb-NO, przy zgodnych cenach. Wieczorny HTML zawierał „Svar neste arbeidsdag”, a zegar klienta o 08:00 i 16:59 w dzień roboczy dawał „Raskt svar i dag”. Oba wejścia i oba przeładowania zakończyły się błędem. Wcześniej `components/StickyMobileCTA.tsx` (wiersz 23) ustalał pierwszy komunikat niezależnie po obu stronach. Teraz `app/page.tsx` przekazuje wyrenderowaną wartość do `useSyncExternalStore`. Przeglądarka po hydratacji sprawdza własny zegar i zachowuje pięciominutowy interwał. `lib/responseLine.ts` zawiera te same teksty, dni i godziny. Cała treść pozostaje w statycznym HTML.

### Wyniki końcowe

Każdy wynik 6/6 obejmuje `/` i `/priser` oraz po trzy sposoby wejścia. Dla każdej próby sprawdziłem tekst bez normalizacji spacji. Przy ładowaniu dokumentu React zachował pierwotny element ceny. Przy przejściu wewnętrznym porównałem widok z zapisanym stanem SSR.

| Język | #418 przed, Chrome produkcyjny | Chrome produkcyjny po | Edge produkcyjny po | Chrome deweloperski po |
| --- | --- | --- | --- | --- |
| nb-NO | 4 | 6/6 | 6/6 | 6/6 |
| en-US | 0 | 6/6 | 6/6 | 6/6 |
| pl-PL | 4 | 6/6 | 6/6 | 6/6 |

- Chrome i Edge 159 w trybie bezokienkowym. W 54 próbach po poprawkach brak błędów hydratacji. Dodatkowo po 12 prób z kontrolowanym zegarem w trybie produkcyjnym i deweloperskim w strefie Europe/Oslo. Trzy symulacje upływu pięciu minut potwierdziły zmianę komunikatu w otwartej karcie.
- Robocizna — 68 stanów i 7 pełnych porównań treści zapytania dla każdej z sześciu par język–adres, łącznie 408 i 42. Minimum 5 000 kr brutto i 4 000 kr netto, przełączanie VAT, 10–300 m² z granicami 69/70 i 119/120, pięć rodzajów podłóg, dozwolone wzory, ramka i jej reset, cztery dodatki, demontaż i odpady osobno, opakowania i limit opłaty. Przy 46 m² parkietu na klik sam demontaż dał 21 850 kr, sam wywóz 18 948 kr.
- Pakiety — 32 próby MEISTER i Bjelin na czterech szerokościach, z metrażami 9, 10, 10,5 i 35 m². Sprawdzono minimum, odrzucanie ułamków, przełączanie produktu, treść wyceny i zachowanie notatki. Osiem wysyłek testowych trafiło do atrap. Przechwycono kontakt i analitykę, zablokowano ruch zewnętrzny. W zwykłej przeglądarce podgląd używa oryginalnego API.
- HTTP 200 dla wszystkich 25 adresów z sitemap, w tym 20 wcześniejszych i pięciu lokalnych. Sprawdzono 864 odnośniki, 423 z fragmentem, 72 zasoby źródłowe i 71 wariantów zoptymalizowanych obrazów. Porównanie 502 elementów obejmujących H1, metadane, canonicale i JSON-LD wykazało pełną zgodność ze stanem przed F. Układ 100/100 przy 320, 375, 768 i 1440 px. Przeszły też testy klawiatury, menu mobilnego, powrotów z pięciu realizacji i przywracania przewinięcia. Przy 320 i 1440 px pozycja po powrocie była identyczna.
- `node --test` 16/16, w tym trzy dodane testy i dokładniejsze porównanie wiadomości. `tests/package-offers.test.mjs` sprawdza liczby, HTML kalkulatora i przekazanie wyceny. `tests/local-seo.test.mjs` sprawdza komunikat paska i granice godzin pracy. TypeScript, ESLint, `git diff --check` i `npm.cmd run build` zakończone pomyślnie. Next.js 16.1.6 wygenerował 34/34 statyczne wyniki.

### Ostrzeżenia i ograniczenia

- Na `/gulvlegging` i `/gulvlegging-baerum` odtworzyłem ostrzeżenie Chrome o preloadzie CSS. Prefetch Next dla `/priser` pobiera moduł `app/priser/pricing.module.css` (HTTP 200). Po kliknięciu „Pris” ten sam plik jest aktywnym arkuszem. Przy bezpośrednim wejściu na `/priser` arkusz działa od razu. Podczas dłuższego testu na `/` Chrome także ostrzegł o tym samym pliku. Brak ręcznego preloadu do usunięcia. Zachowałem zachowanie nawigacji.
- Node zgłosił DEP0205 dla `module.register()`. Git ostrzega o przyszłej konwersji LF na CRLF. Brak zmian zależności i ustawień Git. Testy oparto na Chromium, bez Safari, urządzeń fizycznych, rzeczywistej poczty i usług zewnętrznych. Lokalne pomiary i skrypty QA znajdują się poza repozytorium w podkatalogu `phase4f/` katalogu dowodów z E.

### Manifest 4.0 A–F i propozycja selektywnego dodania do indeksu

Pełny zakres F to sześć plików aplikacji opisanych wyżej, dwa pliki testowe i `docs/local-seo-4.md`. Sumy kontrolne 165 z 172 plików sprzed F pozostały bez zmian. Przybyły dwa moduły. Kod wyliczeń, stawki, pakiety, obsługa kontaktu i analityki, projekty, zdjęcia oraz treści SEO pozostały bez zmian względem A–E.

Stan łączny względem `9b8e908` obejmuje 20 zmodyfikowanych plików w pierwszej grupie i 12 nowych w drugiej. Zweryfikowałem listę względem Git i sumy kontrolne 141 pozostałych śledzonych plików, w tym wszystkich 82 z `public/`. Brief właściciela `Parkettlegging-SEO-4.0.md` pozostaje bez zmian poza manifestem. Indeks jest pusty. Poniższe polecenia są propozycją do użycia w katalogu repozytorium. Nie uruchomiono `git add`, commitu, push ani wdrożenia.

```powershell
git add -- app/LocalSeo.tsx app/layout.tsx app/page.tsx app/sitemap.ts
git add -- app/fiskebensparkett/page.tsx app/gulvlegging/page.tsx app/parkett-med-montering/page.tsx app/priser/page.tsx
git add -- components/FAQ.tsx components/Footer.tsx components/Hero.tsx components/HomeClient.tsx
git add -- components/HomePackageOffers.tsx components/PriceCalculator.tsx components/ProjectDetail.tsx components/StickyMobileCTA.tsx
git add -- lib/faqItems.ts lib/packageProducts.ts lib/siteConfig.ts tests/package-offers.test.mjs

git add -- app/gulvlegging-asker/page.tsx app/gulvlegging-baerum/page.tsx app/gulvlegging-drammen/page.tsx
git add -- app/gulvlegging-lillestrom/page.tsx app/gulvlegging-lorenskog/page.tsx
git add -- components/LocalFlooringPage.tsx components/ServiceAreaLinks.tsx
git add -- lib/formatPriceNumber.ts lib/localFlooring.ts lib/responseLine.ts tests/local-seo.test.mjs docs/local-seo-4.md

git diff --cached --check
git diff --cached --stat
```
