---
title: "Jak mierzyć efekty marketingu w GA4, żeby wiedzieć, co przynosi klientów?"
description: "Jak ustawić w Google Analytics 4 zdarzenia kluczowe, śledzić telefony i formularze oraz oznaczać kampanie, żeby widzieć, które działania marketingowe zarabiają."
category: "Analityka"
date: 2026-11-17
readingTime: 7
image: "/img/kb/jak-mierzyc-efekty-marketingu-ga4.webp"
imageAlt: "Ilustracja lejka i wykresów analitycznych"
order: 6
tldr:
  - "które zdarzenia warto mierzyć w firmie usługowej,"
  - "czym są zdarzenia kluczowe w GA4 i jak ma się to do konwersji w Google Ads,"
  - "jak oznaczać linki w kampaniach, żeby ruch nie wpadał do „direct”,"
  - "dlaczego bez trybu zgody część danych po prostu znika."
faq:
  - q: "Czym różni się zdarzenie kluczowe od konwersji?"
    a: "W GA4 Google zmieniło nazwę konwersji na zdarzenia kluczowe. Słowo „konwersja” zostało w Google Ads. W praktyce oznaczasz w GA4 najważniejsze zdarzenia jako kluczowe, a potem importujesz je do Google Ads jako konwersje."
  - q: "Czy wystarczy sam Google Analytics?"
    a: "Do podstawowej oceny tak. Przy większych budżetach reklamowych przydaje się Google Tag Manager do zarządzania tagami i Search Console do danych z wyszukiwarki. Telefony warto dodatkowo liczyć w samej firmie, bo nie każdy dzwoni ze strony."
  - q: "Dlaczego liczba zapytań w GA4 nie zgadza się z liczbą maili?"
    a: "Najczęściej przez brak zgody na cookies, blokery reklam albo błędnie ustawione zdarzenie. Różnica kilkunastu procent jest normalna. Jeśli jest dużo większa, trzeba sprawdzić konfigurację."
---

**Krótko:** w GA4 ustaw jako zdarzenia kluczowe kliknięcia w telefon i e-mail, wysłane formularze oraz zakupy, a linki z kampanii oznaczaj parametrami UTM. Wtedy w raporcie zobaczysz, ile zapytań przyszło z każdego źródła i ile kosztowało jedno zapytanie.

Najczęściej słyszę od klientów jedno zdanie: „płacę za reklamy i SEO, ale nie wiem, co z tego działa”. **Zwykle problemem nie jest marketing, tylko to, że nikt nie ustawił mierzenia.** Google Analytics 4 jest zainstalowany, pokazuje odwiedziny, ale nie liczy telefonów ani formularzy.

## Co powinna mierzyć strona firmy usługowej?

Liczba odwiedzin mówi niewiele. Firma usługowa potrzebuje przede wszystkim informacji o zapytaniach. Na stronach, które prowadzimy, mierzymy zawsze:

- **wysłanie formularza kontaktowego**, liczone dopiero po poprawnym wysłaniu, a nie po kliknięciu przycisku,
- **kliknięcie numeru telefonu** (link `tel:`), szczególnie na telefonach,
- **kliknięcie adresu e-mail** i przycisków WhatsApp lub Messenger, jeśli są na stronie,
- **pobranie cennika lub oferty PDF**, jeśli ją udostępniasz.

Te zdarzenia oznaczasz w GA4 jako kluczowe. Od tego momentu raporty pokazują nie tylko, skąd przyszli ludzie, ale też, skąd przyszli ci, którzy się odezwali.

## Jak ustawić zdarzenia kluczowe w GA4?

1. **Sprawdź, co GA4 liczy samo.** Pomiar zaawansowany zbiera część kliknięć i interakcji z formularzami, ale nie zawsze poprawnie wykrywa wysłanie.
2. **Skonfiguruj zdarzenia w Google Tag Manager.** Kliknięcie w link `tel:` to prosty wyzwalacz. Wysłanie formularza najlepiej oprzeć na stronie podziękowania albo zdarzeniu wysyłanym przez sam formularz.
3. **Przetestuj w trybie podglądu** i w raporcie „Czas rzeczywisty”. Wyślij formularz sam i zobacz, czy zdarzenie się pojawiło.
4. **Oznacz zdarzenia jako kluczowe** w ustawieniach usługi GA4.
5. **Zaimportuj je do Google Ads**, jeśli prowadzisz kampanie. Bez tego system reklamowy optymalizuje się na kliknięcia, a nie na zapytania.

<figure>
  <img src="/img/kb/jak-mierzyc-efekty-marketingu-ga4-2.webp" alt="Laptop z wykresem analitycznym na biurku" width="1344" height="752" loading="lazy" />
  <figcaption>Raport zaczyna mieć sens dopiero wtedy, gdy liczy zapytania, a nie tylko odwiedziny.</figcaption>
</figure>

## Jak oznaczać kampanie, żeby wiedzieć, skąd jest ruch?

Ruch z newslettera, posta na Facebooku czy kodu QR na ulotce trafia często do kategorii „direct”, czyli wejść bez źródła. Rozwiązaniem są parametry UTM dopisane do linku. Wystarczą trzy:

| Parametr | Co oznacza | Przykład |
|---|---|---|
| utm_source | skąd jest ruch | facebook, newsletter, ulotka |
| utm_medium | rodzaj kanału | social, email, print |
| utm_campaign | nazwa akcji | promocja-listopad |

Ważna jest konsekwencja. Jeśli raz wpiszesz „Facebook”, a raz „facebook”, GA4 pokaże dwa osobne źródła. Najprościej prowadzić jedną tabelę z linkami dla całej firmy.

## Tryb zgody i brakujące dane

W Europejskim Obszarze Gospodarczym Google wymaga przekazywania informacji o zgodzie użytkownika (Consent Mode v2), jeśli korzystasz z Google Ads. Bez poprawnie wdrożonego banera i trybu zgody część danych o konwersjach po prostu nie trafia do systemu, a remarketing przestaje działać. To jedna z pierwszych rzeczy, które sprawdzamy przy audycie konta.

## Których wskaźników nie przeceniać?

Współczynnik odrzuceń, czas na stronie czy liczba odsłon dobrze wyglądają w raportach, ale rzadko pomagają w decyzjach. Firma usługowa powinna patrzeć głównie na trzy rzeczy: ile było zapytań, z jakich źródeł przyszły i ile kosztowało jedno zapytanie w kanałach płatnych. Resztę traktuj jako tło.

## Najczęstsze błędy

1. Liczenie kliknięcia przycisku „Wyślij” zamiast faktycznego wysłania formularza.
2. Brak zdarzenia dla kliknięcia w numer telefonu.
3. Linki z kampanii bez UTM.
4. Brak importu zdarzeń kluczowych do Google Ads.
5. Baner cookies bez trybu zgody, przez który znikają dane.

## Podsumowanie

**Dobrze ustawiony GA4 odpowiada na jedno pytanie: skąd przychodzą klienci, którzy się odzywają.** Do tego wystarczą zdarzenia kluczowe dla formularzy i telefonów, oznaczone kampanie i poprawny tryb zgody. Mierzenie konfigurujemy przy każdej kampanii [Google Ads i Meta Ads](/uslugi/kampanie-google-meta-ads/). Jeśli chcesz sprawdzić swoje konto, [napisz do nas](/kontakt/).
