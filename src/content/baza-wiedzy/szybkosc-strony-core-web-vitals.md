---
title: "Szybkość strony i Core Web Vitals: jak sprawdzić i co poprawić?"
description: "Czym są Core Web Vitals (LCP, INP, CLS), jakie wartości uznaje Google za dobre, jak je sprawdzić i które poprawki dają największy efekt na stronie firmowej."
category: "Technologia"
date: 2026-11-17
readingTime: 7
image: "/img/kb/szybkosc-strony-core-web-vitals.webp"
imageAlt: "Ilustracja wskaźnika prędkości w ekranie laptopa"
order: 9
tldr:
  - "co oznaczają LCP, INP i CLS i jakie wartości są dobre,"
  - "czym różnią się dane z laboratorium od danych od prawdziwych użytkowników,"
  - "jak sprawdzić swoją stronę w 10 minut,"
  - "które poprawki zwykle dają najwięcej."
faq:
  - q: "Czy wynik 100 w PageSpeed Insights jest konieczny?"
    a: "Nie. Liczy się przede wszystkim to, czy wskaźniki Core Web Vitals od prawdziwych użytkowników mieszczą się w progach „dobrych”. Wynik punktowy z testu laboratoryjnego jest pomocny przy szukaniu problemów, ale nie jest celem samym w sobie."
  - q: "Czy szybkość strony wpływa na pozycje w Google?"
    a: "Jest jednym z sygnałów doświadczenia na stronie, ale nie zastąpi dobrej treści. Bardziej niż na pozycje wpływa na to, czy klient zostanie na stronie i wyśle zapytanie."
  - q: "Dlaczego w Search Console nie widzę danych Core Web Vitals?"
    a: "Raport korzysta z danych od prawdziwych użytkowników Chrome. Jeśli strona ma mały ruch, Google może nie mieć wystarczającej liczby pomiarów. Wtedy opieraj się na testach w PageSpeed Insights."
---

**Krótko:** Core Web Vitals to trzy wskaźniki Google: LCP (wczytanie głównej treści, dobrze poniżej 2,5 s), INP (reakcja na kliknięcie, poniżej 200 ms) i CLS (skakanie układu, poniżej 0,1). Sprawdzisz je w PageSpeed Insights, a najwięcej dają lżejsze zdjęcia, mniej skryptów i szybki hosting.

Klient, który czeka kilka sekund na załadowanie strony na telefonie, często po prostu wraca do wyników i wybiera konkurencję. **Szybkość to nie kwestia ambicji programisty, tylko liczby zapytań.** Google mierzy ją trzema wskaźnikami, które nazywa Core Web Vitals.

## Co oznaczają LCP, INP i CLS?

Każdy wskaźnik opisuje inne wrażenie użytkownika:

| Wskaźnik | Co mierzy | Dobry wynik |
|---|---|---|
| LCP (Largest Contentful Paint) | jak szybko pojawia się główna treść, np. zdjęcie w nagłówku | do 2,5 s |
| INP (Interaction to Next Paint) | jak szybko strona reaguje na kliknięcie lub dotknięcie | do 200 ms |
| CLS (Cumulative Layout Shift) | czy elementy „skaczą” podczas ładowania | do 0,1 |

INP zastąpił w 2024 roku wcześniejszy wskaźnik FID, więc jeśli trafisz na stary poradnik z FID, część zaleceń jest już nieaktualna. Google ocenia stronę na podstawie 75. percentyla wizyt, czyli wynik musi być dobry dla zdecydowanej większości użytkowników, a nie tylko w najlepszym przypadku.

## Dane laboratoryjne czy od użytkowników?

To najczęstsze źródło nieporozumień. PageSpeed Insights pokazuje dwie rzeczy naraz:

- **dane od prawdziwych użytkowników** (sekcja na górze), zbierane z przeglądarki Chrome przez ostatnie 28 dni,
- **test laboratoryjny** (wynik punktowy), wykonany jednorazowo na symulowanym, wolnym telefonie.

Google w ocenie strony patrzy na dane od użytkowników. Test laboratoryjny służy do szukania przyczyn. Dlatego wynik 70 punktów przy zielonych danych od użytkowników nie jest powodem do paniki.

<figure>
  <img src="/img/kb/szybkosc-strony-core-web-vitals-2.webp" alt="Telefon ładujący stronę internetową na ulicy wieczorem" width="1344" height="752" loading="lazy" />
  <figcaption>Większość klientów firm lokalnych odwiedza stronę z telefonu, często na słabszym zasięgu.</figcaption>
</figure>

## Jak sprawdzić swoją stronę w 10 minut?

1. Wejdź na PageSpeed Insights i wpisz adres strony głównej oraz jednej podstrony usługi.
2. Sprawdź zakładkę „Telefon”, bo ona zwykle wypada gorzej.
3. Zobacz, czy w sekcji danych od użytkowników wskaźniki są zielone.
4. W Google Search Console otwórz raport „Podstawowe wskaźniki internetowe” i sprawdź, które grupy adresów mają problemy.
5. Zapisz trzy najważniejsze zalecenia z sekcji „Diagnostyka” i zacznij od nich.

## Co zwykle daje najwięcej?

Przy stronach firmowych, które przejmujemy do poprawy, problemy prawie zawsze są te same:

- **Za duże zdjęcia.** Zdjęcie w nagłówku ważące kilka megabajtów. Konwersja do WebP lub AVIF i właściwy rozmiar potrafią skrócić LCP o połowę.
- **Za dużo wtyczek i skryptów.** Page buildery, czaty, widgety opinii, kilka narzędzi analitycznych naraz. Każdy skrypt spowalnia reakcję na kliknięcie, czyli INP.
- **Brak wymiarów obrazów i reklam.** Przeglądarka nie wie, ile miejsca zostawić, więc treść skacze. To główna przyczyna złego CLS.
- **Czcionki z zewnętrznych serwerów.** Lepiej hostować je razem ze stroną i ładować tylko potrzebne zestawy znaków.
- **Słaby hosting.** Długi czas odpowiedzi serwera opóźnia wszystko inne.

Strony statyczne, na przykład w Astro, mają tu przewagę, bo przeglądarka dostaje gotowy kod bez uruchamiania bazy danych. Na WordPressie też da się osiągnąć dobre wyniki, ale wymaga to dyscypliny we wtyczkach.

## Najczęstsze błędy

1. Optymalizacja tylko pod wynik punktowy, bez patrzenia na dane od użytkowników.
2. Testowanie wyłącznie wersji na komputer.
3. Instalowanie wtyczki do „przyspieszania”, która dokłada własne skrypty.
4. Lazy loading włączony również dla zdjęcia w nagłówku, przez co LCP się wydłuża.

## Podsumowanie

**Dobre Core Web Vitals to LCP do 2,5 s, INP do 200 ms i CLS do 0,1, mierzone na prawdziwych użytkownikach.** Najwięcej zwykle dają lżejsze zdjęcia, mniej skryptów i stałe wymiary elementów. Szybkość to element każdego naszego projektu [strony internetowej](/uslugi/strony-internetowe/). Jeśli Twoja strona wypada słabo, [wyślij nam adres](/kontakt/), a wskażemy, co poprawić najpierw.
