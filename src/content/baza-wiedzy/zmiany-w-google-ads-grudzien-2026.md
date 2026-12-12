---
title: "Zmiany w Google Ads (26.11–9.12.2026): co się zmienia i co sprawdzić na koncie"
description: "Performance Max sam pobiera zdjęcia ze strony, dopasowanie ścisłe trafia do AI Overviews, konwersje dodatkowe wpływają na stawki, a od lutego Google Ads dostanie adresy IP z Analytics. Co to oznacza dla Twoich kampanii."
category: "Reklamy"
date: 2026-12-12
readingTime: 9
image: "/img/kb/zmiany-w-google-ads-grudzien-2026.webp"
imageAlt: "Specjalista sprawdza panel kampanii reklamowych na laptopie przy biurku z grudniowym kalendarzem"
order: 20
tldr:
  - "które z dziewięciu najważniejszych zmian z przełomu listopada i grudnia 2026 dotyczą Twojego konta,"
  - "co trzeba zrobić od razu: Performance Max, Demand Gen i zbiorcza zmiana adresów URL,"
  - "co zmienia się w pomiarze: konwersje dodatkowe, Google tag gateway i adresy IP z Analytics,"
  - "jak reklamy z dopasowaniem ścisłym trafiają do AI Overviews i trybu AI."
faq:
  - q: "Czy nowe kampanie Performance Max same biorą zdjęcia z mojej strony?"
    a: "Tak. Od 4 grudnia 2026 r. każda nowo utworzona kampania Performance Max ma domyślnie włączone pobieranie obrazów ze strony docelowej, nawet jeśli na poziomie konta ta opcja jest wyłączona. Działające kampanie się nie zmieniają. Jeśli nie chcesz, żeby Google sam wybierał zdjęcia, wyłącz to w ustawieniach automatyzacji zasobów każdej nowej kampanii."
  - q: "Czy reklamy z dopasowaniem ścisłym mogą pojawiać się w AI Overviews?"
    a: "Tak. Google zapisał w pomocy, że słowa kluczowe z dopasowaniem ścisłym i do wyrażenia mogą wyświetlać reklamy w AI Overviews i w trybie AI, ale tylko wtedy, gdy zapytanie ma wyraźną intencję zakupową. Na dłuższe, ogólne pytania kwalifikują się tylko dopasowanie przybliżone, AI Max, kampanie produktowe i Performance Max. Nie da się z tego zrezygnować osobnym ustawieniem."
  - q: "Czy konwersje dodatkowe wpływają teraz na stawki?"
    a: "Tak, pośrednio. Funkcja Search Journey Awareness pozwala Smart Biddingowi uczyć się na konwersjach dodatkowych, na przykład rejestracji czy dodaniu do koszyka, mimo że kampania na nie nie licytuje. Działa automatycznie w kampaniach w sieci wyszukiwania i w Performance Max ze strategiami opartymi na konwersjach. Kolumna „Konwersje” się nie zmienia."
  - q: "Jaki jest minimalny budżet kampanii Demand Gen?"
    a: "Google wpisał do pomocy minimalny budżet dzienny 5 USD. Nowej kampanii z niższym budżetem nie da się opublikować, a w działającej nie zapiszesz zmiany budżetu poniżej tego progu. Google nie podał oficjalnego odpowiednika w złotówkach."
  - q: "Czy muszę coś zrobić z adresami IP z Google Analytics?"
    a: "Od 1 lutego 2027 r. Google Ads będzie mógł używać zaszyfrowanych adresów IP zebranych przez tag Google Analytics, jeśli usługa jest połączona z kontem reklamowym. Warto do tego czasu sprawdzić baner zgód, tryb zgody i politykę prywatności. Jeśli nie chcesz przekazywać tych danych, jedyną prostą drogą jest rozłączenie Analytics i Google Ads."
---

**Krótko:** Na przełomie listopada i grudnia 2026 Google wprowadził kilka zmian, które wymagają działania. Nowe kampanie Performance Max same pobierają zdjęcia ze strony. Demand Gen ma minimalny budżet 5 USD dziennie. Zbiorcza zmiana adresów na nową domenę wymaga weryfikacji tożsamości. Reklamy z dopasowaniem ścisłym i do wyrażenia mogą się wyświetlać w AI Overviews. Konwersje dodatkowe zaczęły wpływać na stawki. Od 1 lutego 2027 r. Google Ads będzie mógł korzystać z adresów IP z Google Analytics.

Co dwa tygodnie przeglądam nowości w Google Ads i sprawdzam, co z nich dotyczy kont naszych klientów. Tym razem lista była długa, bo grudzień to dla Google czas porządków przed nowym rokiem. Poniżej zostawiłem tylko to, co ma realny wpływ na kampanie małych i średnich firm, i do każdej zmiany dopisałem, co bym zrobił na Twoim miejscu.

## Które zmiany są najważniejsze?

| Zmiana | Kogo dotyczy | Co zrobić |
|---|---|---|
| Performance Max pobiera zdjęcia ze strony | nowe kampanie PMax | sprawdzić ustawienie w każdej nowej kampanii |
| Dopasowanie ścisłe i do wyrażenia w AI Overviews | kampanie w sieci wyszukiwania | przejrzeć wykluczenia i treść reklam |
| Konwersje dodatkowe w Smart Biddingu | Search i PMax ze strategiami na konwersje | uporządkować cele konwersji |
| Adresy IP z Analytics w Google Ads | połączone konta GA4 i Ads | sprawdzić zgody i politykę prywatności do lutego |
| Diagnostyka Google tag gateway | konta z tag gateway | sprawdzić dwa nowe komunikaty |
| Karuzela produktowa w rękach porównywarek | sklepy reklamujące się w EOG | porozmawiać z dostawcą CSS |
| Wycofanie reklam produktowych we Włoszech | sklepy sprzedające do Włoch | przesunąć budżet przed 16 grudnia |
| Weryfikacja przy zmianie domeny | konta zmieniające adresy URL zbiorczo | mieć pod ręką 2FA lub klucz dostępu |
| Minimalny budżet Demand Gen | kampanie Demand Gen | ustawić co najmniej 5 USD dziennie |

## Co zmienia się w Performance Max od 4 grudnia?

Od 4 grudnia 2026 r. każda **nowa** kampania Performance Max ma domyślnie włączone pobieranie obrazów ze strony docelowej. Google przegląda stronę, wybiera zdjęcia w dobrej rozdzielczości i dokłada je do zasobów kampanii.

Najważniejszy szczegół: ustawienie na poziomie konta przestało tu działać. Nawet jeśli kiedyś wyłączyłeś obrazy dynamiczne dla całego konta, nowa kampania i tak będzie je pobierać. Działające kampanie zostają bez zmian.

Kiedy to przeszkadza? Gdy na stronie są zdjęcia, których nie chcesz w reklamie: zdjęcia zespołu, stare realizacje, grafiki z cenami, które się zmieniły, banery z innymi promocjami. Przy zakładaniu kampanii PMax wyłącz pobieranie obrazów w ustawieniach automatyzacji zasobów albo przynajmniej przejrzyj, co Google wybrał, zanim kampania wystartuje.

## Czy reklamy z dopasowaniem ścisłym trafią do AI Overviews?

Tak. 4 grudnia Google potwierdził, że to już stała zasada, a nie test. Według pomocy Google słowa kluczowe z dopasowaniem ścisłym i do wyrażenia mogą wyświetlać reklamy w AI Overviews i w trybie AI, gdy zapytanie ma **bezpośrednią intencję zakupową**. Google podaje przykład „odkurzacze do basenu”.

Na długie, rozbudowane pytania, przy których AI składa odpowiedź z wielu źródeł, nadal kwalifikują się tylko dopasowanie przybliżone, AI Max, kampanie produktowe i Performance Max.

Co to znaczy w praktyce:

- kampania, którą trzymałeś „pod kontrolą” na dopasowaniu ścisłym, może się pokazać w nowym miejscu,
- nie ma osobnego ustawienia, żeby z tego zrezygnować,
- raporty nie pokazują osobno, ile kliknięć przyszło z odpowiedzi AI.

Dla firm lokalnych to raczej dobra wiadomość, bo zapytania typu „hydraulik Piaseczno” mają jasną intencję. Warto jednak raz jeszcze przejrzeć wykluczające słowa kluczowe i upewnić się, że reklama brzmi dobrze także obok odpowiedzi AI. Więcej o tym, jak wyszukiwarka z AI zmienia widoczność firm, piszę w artykule [SEO, AEO i GEO: co działa w 2026 roku](/baza-wiedzy/seo-aeo-geo-co-dziala-w-2026/).

<figure>
  <img src="/img/kb/zmiany-w-google-ads-grudzien-2026-2.webp" alt="Telefon z wynikami wyszukiwania, odpowiedzią AI i reklamami produktów nad biurkiem z laptopem" width="1344" height="752" loading="lazy" />
  <figcaption>Reklamy z dopasowaniem ścisłym mogą się teraz pojawić także przy odpowiedziach AI, jeśli zapytanie ma wyraźną intencję zakupową.</figcaption>
</figure>

## Jak konwersje dodatkowe wpływają teraz na stawki?

Google opisał funkcję **Search Journey Awareness**. Smart Bidding uczy się z niej na konwersjach, na które kampania wcale nie licytuje, czyli na konwersjach dodatkowych: rejestracji, dodaniu do koszyka, kliknięciu w numer telefonu. Traktuje je jako sygnały, które pomagają przewidzieć, kto dojdzie do konwersji głównej.

Kilka faktów z pomocy Google:

- działa automatycznie, nie ma przełącznika,
- obejmuje kampanie w sieci wyszukiwania (także z AI Max) i ruch z wyszukiwarki w Performance Max,
- dotyczy strategii: docelowy CPA, docelowy ROAS, maksymalizacja liczby konwersji i maksymalizacja wartości konwersji,
- system sam pomija sygnały, które uzna za bezużyteczne,
- kolumna „Konwersje” się nie zmienia, zmienia się tylko „Wszystkie konwersje”.

Moja rada: to dobry moment, żeby uporządkować cele konwersji. Jako główną ustaw tę najgłębszą, która naprawdę daje pieniądze (zapytanie, sprzedaż, zakwalifikowany lead). Wcześniejsze kroki zostaw jako dodatkowe, ale ich nie usuwaj. Każdej akcji nadaj właściwą kategorię, bo kategoria domyślna nie jest obsługiwana. O tym, jak dobrze ustawić pomiar, piszę w poradniku [jak mierzyć efekty marketingu w GA4](/baza-wiedzy/jak-mierzyc-efekty-marketingu-ga4/).

## Co z adresami IP z Google Analytics?

Od **1 lutego 2027 r.** Google Ads będzie mógł używać adresów IP zebranych przez tag Google Analytics, jeśli usługa Analytics jest połączona z kontem reklamowym. Adresy mają być szyfrowane i wykorzystywane do pomiaru skuteczności i personalizacji reklam.

Sam Google Analytics dalej nie zapisuje adresów IP. Zmienia się to, że dane trafiają dalej, do reklam. Jeśli Twoja usługa nie jest połączona z Google Ads, ta zmiana Cię nie dotyczy. Rozłączenie usług zatrzymuje przekazywanie danych.

Do lutego sprawdziłbym trzy rzeczy: czy baner zgód działa poprawnie, czy w trybie zgody Google zgody reklamowe są przyznawane tylko po akceptacji użytkownika i czy polityka prywatności opisuje przekazywanie danych do Google Ads. To kwestia zgodności z RODO, więc przy wątpliwościach warto skonsultować zapisy z prawnikiem.

## Co pokaże nowa diagnostyka tagów?

Jeśli korzystasz z **Google tag gateway**, czyli ładujesz tagi Google przez własną domenę, w diagnostyce tagów pojawiły się dwa nowe komunikaty:

1. niektóre tagi nie ładują się przez Twoją domenę, więc część konwersji może przepadać,
2. brakuje danych o lokalizacji, więc raporty geograficzne w Google Ads i Analytics mogą być niedokładne.

Jeśli nie używasz tag gateway, możesz to pominąć. Jeśli używasz, sprawdź diagnostykę po każdej większej zmianie na stronie, bo nowe podstrony i formularze często ładują tagi po staremu.

## Co zmienia się w reklamach produktowych w Europie?

Dwie zmiany dotyczą sklepów.

**Karuzela produktowa.** Od 7 grudnia Google zaczął wdrażać w Europejskim Obszarze Gospodarczym nowy układ reklam produktowych (bez Wielkiej Brytanii i Szwajcarii). Porównywarki cen (CSS) nie walczą już o pojedyncze miejsca, tylko o całą karuzelę. Zwycięska porównywarka dostaje swoje logo nad karuzelą i pierwszą pozycję. Domyślnie karuzela jest współdzielona z jednym zarezerwowanym miejscem. Ustawienia mają się pojawić w Google Ads na początku stycznia 2027 r. Jeśli prowadzisz sklep, zapytaj swojego dostawcę CSS, jak zamierza to ustawić.

**Włochy.** Google wycofuje reklamy produktowe, reklamy CSS i reklamy lokalnego asortymentu we Włoszech do rana 16 grudnia 2026 r. To skutek wniosku o zabezpieczenie złożonego w sądzie. Zostają bezpłatne informacje o produktach, reklamy tekstowe, YouTube i sieć reklamowa. Jeśli sprzedajesz do Włoch, przenieś budżet na reklamy tekstowe przed świętami.

## Co trzeba wiedzieć o zmianie domeny i budżecie Demand Gen?

**Zmiana domeny.** Jeśli zbiorczo zmieniasz końcowe adresy URL albo wgrywasz arkusz z adresami, a nowe adresy prowadzą do domeny, której to konto nigdy wcześniej nie używało, Google poprosi o potwierdzenie tożsamości: weryfikację dwuetapową albo klucz dostępu. Weryfikacja działa przez godzinę. Zaplanowane, automatyczne przesyłanie arkuszy z nową domeną zostanie wstrzymane, dopóki ktoś się nie zaloguje i tego nie potwierdzi. Przy przenosinach strony na nową domenę zaplanuj ten krok, żeby reklamy nie stanęły na nocnym imporcie.

**Demand Gen.** Google wpisał do pomocy minimalny budżet dzienny **5 USD**. Kampanii z niższym budżetem nie opublikujesz, a w działającej nie zapiszesz zmiany budżetu poniżej progu. Google nie podał odpowiednika w złotówkach. Szczerze: przy 5 USD dziennie Demand Gen i tak niewiele się nauczy, Google zaleca budżet co najmniej dziesięć razy wyższy niż docelowy koszt konwersji.

## Co jeszcze warto wiedzieć?

- **Wiersz „Google AI” w statystykach wyszukiwania**: ruch, który przyniosły funkcje AI w AI Max i Performance Max, widać teraz osobno.
- **Oznaczenie reklam tworzonych z AI**: w Centrum reklam pojawia się informacja „reklama utworzona lub edytowana przez AI” przy reklamach z zasobami oznaczonymi jako wygenerowane przez AI.
- **Środki promocyjne**: czas na przyznanie kuponu po spełnieniu warunku wydatków wydłużył się z 35 do 42 dni.
- **Pageburst**: Google opisał bota, który sprawdza strony docelowe reklam i nie stosuje się do pliku robots.txt. Jeśli firewall blokuje boty, nie blokuj go przypadkiem.
- **Weryfikacja partnerów**: agencje w programie Google Partners muszą potwierdzić, że faktycznie zarządzają kontami klientów. Odrzucenie weryfikacji oznacza utratę statusu.
- **Reklamy w Gemini**: Google szuka osób do zespołu, który ma wprowadzić reklamy do aplikacji Gemini. To na razie zapowiedź kierunku, a nie nowa funkcja.
- **Ask Advisor**: asystent AI w Google Ads ma wkrótce za Twoją zgodą wykrywać i naprawiać zepsute śledzenie konwersji.

## Co z tego wynika dla małej firmy?

Widzę jeden wyraźny kierunek: Google coraz więcej decyduje sam. Sam wybiera zdjęcia, sam decyduje, kiedy pokazać reklamę w odpowiedzi AI, sam korzysta z konwersji, na które nie licytujesz. To nie jest złe, ale wymaga dwóch rzeczy, bez których automatyzacja działa po omacku:

- **dobrego pomiaru**: poprawnie ustawionych konwersji, zgód i tagów,
- **regularnej kontroli**: przeglądu tego, co system dodał od siebie.

Jeśli prowadzisz kampanie samodzielnie, przejdź przez listę poniżej. Jeśli wolisz, żeby ktoś zrobił to za Ciebie, zajrzyj do naszej oferty [kampanii Google Ads](/uslugi/google-ads/). A jeśli dopiero wybierasz kanał, pomoże artykuł [Google Ads czy Meta Ads](/baza-wiedzy/google-ads-czy-meta-ads/).

### Lista kontrolna na grudzień

1. W każdej nowej kampanii Performance Max sprawdź pobieranie obrazów ze strony.
2. Przejrzyj wykluczające słowa kluczowe w kampaniach z dopasowaniem ścisłym.
3. Ustaw jedną główną konwersję, resztę zostaw jako dodatkowe z właściwą kategorią.
4. Sprawdź baner zgód, tryb zgody i politykę prywatności przed 1 lutego 2027 r.
5. Jeśli używasz tag gateway, przejrzyj diagnostykę tagów.
6. Przed zmianą domeny upewnij się, że osoba z dostępem ma włączone 2FA lub klucz dostępu.
7. Ustaw w Demand Gen co najmniej 5 USD dziennie.

### Źródła

- [Ads in AI-powered experiences in Google Search](https://support.google.com/google-ads/answer/18826097), Pomoc Google Ads
- [About Search Journey Awareness](https://support.google.com/google-ads/answer/18867814), Pomoc Google Ads
- [Identity verification and passkey requirements for bulk URL edits](https://support.google.com/google-ads/answer/18936781), Pomoc Google Ads
- [Troubleshoot tag issues with Tag Diagnostics](https://support.google.com/google-ads/answer/14681508), Pomoc Google Ads
- [Google Ads Exact & Phrase Match Eligible For AI Overviews & AI Mode](https://www.seroundtable.com/google-ads-exact-phrase-match-ai-42680.html), Search Engine Roundtable
- [Google overhauls Shopping ads carousel in Europe](https://searchengineland.com/google-overhauls-shopping-ads-carousel-in-europe-503695), Search Engine Land
- [Google Ads introduces $5 daily minimum for Demand Gen campaigns](https://searchengineland.com/google-ads-introduces-5-daily-minimum-for-demand-gen-campaigns-503169), Search Engine Land
- [Google to halt Shopping ads in Italy nine days before Christmas](https://ppc.land/google-to-halt-shopping-ads-in-italy-nine-days-before-christmas/), PPC Land
- [Nowości i zmiany w Google Ads (26.11.2026 – 09.12.2026)](https://www.marcinwsol.pl/blog/nowosci-i-zmiany-w-google-ads-26-11-2026-09-12-2026/), Marcin Wsół
