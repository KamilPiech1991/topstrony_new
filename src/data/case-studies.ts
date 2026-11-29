// Case studies w formie opowieści (wzorzec układu: wynik w nagłówku, liczby w kołach, wyzwanie, przebieg, efekty).
// Liczby wyłącznie od klienta / z naszych raportów. Nie dopisywać wyników bez potwierdzenia.

export interface CaseStudy {
  slug: string;
  name: string;
  result: string;
  tags: string[];
  metaTitle: string;
  metaDesc: string;
  live: string;
  realizacja: string;
  realizacjaT?: string;
  thumb: string;
  intro: string[];
  quote?: string;
  statsLead: string;
  stats: { v: string; l: string }[];
  challenge: string[];
  process: string[];
  processPts: string[];
  effects: string[];
  imgs: { src: string; alt: string }[];
  shot: { src: string; w: number; h: number; alt: string };
  comment: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'pure-rehab',
    name: 'Pure Rehab',
    result: 'Wzrost liczby wizyt o 63% w dwa miesiące',
    tags: ['SEO lokalne', 'Profil Firmy w Google', 'Treści', 'Social media', 'Google Ads'],
    metaTitle: 'Pure Rehab: +63% wizyt w dwa miesiące | case study',
    metaDesc: 'Jak uporządkowaliśmy SEO, wizytówkę Google i treści kliniki fizjoterapii Pure Rehab i w dwa miesiące zwiększyliśmy liczbę wizyt o 63%.',
    live: 'https://purerehab.pl/',
    realizacja: '/realizacje/pure-rehab/',
    thumb: '/img/realizacja-pure-rehab.webp',
    intro: [
      'Pure Rehab to klinika fizjoterapii i rehabilitacji z Nowej Iwicznej, kilka minut od Piaseczna. Przyjmuje prywatnie, bez skierowania: fizjoterapia, terapia manualna, osteopatia, fizjoterapia uroginekologiczna, dzieci i niemowlęta, masaże, TECAR, a od 2026 roku także onkorehabilitacja i konsultacje onkologiczne.',
      'Pacjenci przychodzą głównie z Piaseczna, Lesznowoli i południowej Warszawy. W październiku 2026 klinika otworzyła drugą placówkę, na Saskiej Kępie. W tym samym roku dostała wyróżnienie Orły Medycyny, przyznawane na podstawie opinii pacjentów.',
      'Prowadzimy Pure Rehab od samego początku: stronę, SEO lokalne, wizytówki w Google, social media i kampanie reklamowe.',
    ],
    statsLead: 'Po uporządkowaniu strony i wizytówki w dwa miesiące osiągnęliśmy:',
    stats: [
      { v: '+63%', l: 'więcej wizyt w dwa miesiące' },
      { v: '5,0', l: 'średnia ocena w Google' },
      { v: '2', l: 'placówki widoczne w Mapach Google' },
    ],
    challenge: [
      'Strona działała, ale miała sporo ukrytych usterek. Audyt SEO dał jej 57 na 100 punktów. Część adresów została w połowie migracji z /zabieg/ na /uslugi/, przez co w menu mobilnym było 13 linków prowadzących do błędu 404. W stopce na każdej podstronie był zły link do telefonu, a dwie podstrony o fizjoterapii walczyły w Google o te same frazy.',
      'Wizytówka w Google też potrzebowała porządków. Nazwa była dopchana frazami, usługi wisiały pod jedną kategorią, a godziny weekendowe różniły się od tych na stronie. Do tego meta opis strony głównej obiecywał trzy lokalizacje, choć klinika miała wtedy jedną.',
      'Cel był prosty: więcej osób z okolicy ma trafiać na stronę i dzwonić albo zapisywać się na wizytę, a nie tylko ją oglądać.',
    ],
    process: [
      'Zaczęliśmy od techniki: dokończyliśmy przekierowania, poprawiliśmy menu i numer telefonu, usunęliśmy nieprawdziwe informacje i rozdzieliliśmy podstrony, które sobie przeszkadzały. Dopiero wtedy był sens dokładać nowe treści.',
      'Potem wzięliśmy się za wizytówkę w Google. Nazwa wróciła do samego „Pure Rehab”, usługi trafiły pod właściwe kategorie, uzupełniliśmy opis i godziny. Gdy ruszyła placówka na Saskiej Kępie, założyliśmy jej osobny profil i podpięliśmy go do własnej podstrony.',
      'Równolegle rozbudowywaliśmy treści. Każda ważna usługa dostała osobną stronę z odpowiedzią na pytanie pacjenta w pierwszym akapicie, FAQ i danymi strukturalnymi. W social mediach ruszyła seria „Hit czy Kit”, w której fizjoterapeuci oceniają popularne metody, od kinesiotapingu po bańki.',
    ],
    processPts: [
      'naprawa przekierowań, menu mobilnego i linków telefonicznych',
      'koniec kanibalizacji fraz między podstronami',
      'uporządkowany Profil Firmy w Google i druga wizytówka dla Saskiej Kępy',
      'nowe strony usług: TENS, TECAR, drenaż limfatyczny, onkorehabilitacja',
      'seria edukacyjna „Hit czy Kit” na Instagramie i Facebooku',
      'kampanie Google Ads kierowane na telefon i zapis na wizytę',
    ],
    effects: [
      'W ciągu dwóch miesięcy liczba wizyt wzrosła o 63%. Klinika utrzymuje średnią 5,0 w opiniach Google i jest widoczna w Mapach w obu lokalizacjach.',
      'Wzrost nie wziął się z jednej sztuczki. Najwięcej dała kolejność: najpierw naprawić to, co psuło stronę, potem uporządkować wizytówkę, a dopiero na końcu dokładać treści i reklamy.',
    ],
    imgs: [
      { src: '/img/case/pure-rehab-1.webp', alt: 'Fizjoterapeuta podczas terapii przedramienia w jasnym gabinecie' },
      { src: '/img/case/pure-rehab-2.webp', alt: 'Wyszukiwanie gabinetu fizjoterapii w Mapach Google na telefonie' },
    ],
    shot: { src: '/img/realizacje/pure-rehab/hero.webp', w: 1200, h: 750, alt: 'Strona główna purerehab.pl' },
    comment: 'Przy lokalnej klinice najczęściej nie brakuje nowych tekstów, tylko porządku. Pure Rehab miał świetne opinie pacjentów, a strona i wizytówka tego nie pokazywały.',
  },
  {
    slug: 'sahra-art',
    name: 'Sahra Art',
    result: 'Wzrost liczby wizyt o 290% w trzy miesiące',
    tags: ['Sklep WooCommerce', 'SEO', 'Google Ads', 'Pinterest'],
    metaTitle: 'Sahra Art: +290% wizyt w trzy miesiące | case study',
    metaDesc: 'Nowy sklep z dywanami marokańskimi bez historii w Google. Strategia SEO, poradnik, Pinterest i reklamy produktowe dały +290% wizyt w trzy miesiące.',
    live: 'https://www.sahraart.pl/',
    realizacja: '/realizacje/sahra-art/',
    thumb: '/img/realizacja-sahra-art.webp',
    intro: [
      'Sahra Art sprzedaje ręcznie tkane dywany marokańskie z owczej wełny. Powstają w pracowniach tkaczek z gór Atlas, a każdy egzemplarz jest jedyny w swoim rodzaju. Poza gotowymi dywanami marka przyjmuje zamówienia na dywany tkane według rozmiaru, kolorów i wzoru klienta.',
      'Sklep wystartował w czerwcu 2026 roku. Zaprojektowaliśmy go od zera na WooCommerce, z własnym motywem w stylu magazynu wnętrzarskiego.',
    ],
    quote: '„Każdy dywan ma swoją historię, a my chcemy, żeby klient poznał ją przed zakupem.”',
    statsLead: 'W pierwszych trzech miesiącach po wdrożeniu strategii osiągnęliśmy:',
    stats: [
      { v: '+290%', l: 'więcej wizyt w trzy miesiące' },
      { v: '100%', l: 'sprzedaży przez sklep online' },
      { v: '0 → 1', l: 'od pustej domeny do własnego miejsca w Google' },
    ],
    challenge: [
      'Nowy sklep to nowa domena: zero historii, zero linków i zero zaufania Google. Tymczasem konkurencja w dywanach berberyjskich jest konkretna. Sklepy takie jak berbere.pl czy nomadwarsaw.com mają za sobą lata treści i opinii.',
      'Do tego produkt jest drogi i kupowany z namysłem. Klient chce zrozumieć, czym różni się Beni Mrirt od Azilala, jak dbać o wełnę i czy dywan zmieści się w salonie. Sama karta produktu z ceną tego nie załatwi.',
    ],
    process: [
      'Zaczęliśmy od strategii SEO, AEO i GEO: mapy fraz, audytu trzech głównych konkurentów i architektury kategorii. Od razu zaplanowaliśmy też, jak sklep ma odpowiadać na pytania w ChatGPT i AI Overviews, bo przy produktach premium ludzie coraz częściej pytają najpierw AI.',
      'Kluczowy okazał się poradnik na blogu. Każdy wpis odpowiada na jedno konkretne pytanie kupującego, od pielęgnacji wełny po dobór rozmiaru, i prowadzi do pasujących dywanów. Równolegle założyliśmy Profil Firmy w Google i profil firmowy na Pintereście, gdzie wnętrza z dywanami żyją dłużej niż na Instagramie.',
      'Na koniec podpięliśmy katalog do Google Merchant Center i uruchomiliśmy kampanię produktową, żeby dywany pokazywały się ze zdjęciem i ceną już w wynikach wyszukiwania.',
    ],
    processPts: [
      'strategia SEO, AEO i GEO z mapą fraz i analizą konkurencji',
      'architektura kategorii pod kolekcje i rozmiary',
      'poradnik o dywanach marokańskich w stałej strukturze',
      'Profil Firmy w Google od podstaw',
      'Pinterest: tablice tematyczne i katalog produktów z WooCommerce',
      'Google Merchant Center i kampania produktowa',
    ],
    effects: [
      'W trzy miesiące liczba wizyt w sklepie wzrosła o 290%. Cała sprzedaż odbywa się online, bez salonu stacjonarnego.',
      'Najwięcej nowego ruchu przyniosły wpisy poradnikowe, które łapią pytania zadawane przed zakupem. To ruch, którego nie da się kupić reklamą tak tanio.',
    ],
    imgs: [
      { src: '/img/case/sahra-art-1.webp', alt: 'Kremowy dywan marokański z wełny w jasnym salonie' },
      { src: '/img/case/sahra-art-2.webp', alt: 'Dłonie tkaczki wiążące wełnę na tradycyjnym krośnie' },
    ],
    shot: { src: '/img/realizacje/sahra-art/hero.webp', w: 1200, h: 750, alt: 'Strona główna sahraart.pl' },
    comment: 'Przy nowym sklepie kusi, żeby od razu wydać cały budżet na reklamy. My zaczęliśmy od treści, bo one pracują na sklep także wtedy, gdy kampania jest wyłączona.',
  },
  {
    slug: 'marmostyl',
    name: 'Marmostyl',
    result: '27 nowych zapytań już po drugim miesiącu',
    tags: ['Strona firmowa', 'SEO lokalne'],
    metaTitle: 'Marmostyl: +27 zapytań po 2. miesiącu | case study',
    metaDesc: 'Pracownia kamienia naturalnego spod Warszawy: nowa strona z galerią realizacji i SEO lokalne. Efekt: 27 nowych zapytań już po drugim miesiącu.',
    live: 'https://www.marmostyl.pl/',
    realizacja: '/realizacje/marmostyl/',
    thumb: '/img/realizacja-marmostyl.webp',
    intro: [
      'Marmostyl to pracownia kamienia naturalnego ze Starej Iwicznej pod Warszawą, z ponad 12-letnim doświadczeniem. Importuje marmury, granity, trawertyny, kwarcyty i onyksy, a do tego jest autoryzowanym dystrybutorem konglomeratów i spieków kwarcowych.',
      'Z kamienia robi na zamówienie blaty kuchenne i łazienkowe, schody, parapety i zabudowy kominkowe. Zajmuje się wszystkim, od pomiaru przez cięcie po montaż.',
    ],
    statsLead: 'Po starcie nowej strony i pozycjonowania lokalnego:',
    stats: [
      { v: '+27', l: 'zapytań od klientów po 2. miesiącu' },
      { v: '4', l: 'kategorie galerii realizacji' },
      { v: '12+', l: 'lat doświadczenia pracowni pokazanych na stronie' },
    ],
    challenge: [
      'Kamień trzeba zobaczyć. Klient, który wybiera blat do kuchni za kilkanaście tysięcy złotych, chce obejrzeć gotowe realizacje i porównać materiały, zanim w ogóle zadzwoni.',
      'Stara obecność w sieci tego nie dawała. Oferta była szeroka, ale nieuporządkowana, a firma praktycznie nie pojawiała się na lokalne zapytania typu „blaty kamienne Warszawa” czy „schody z granitu Piaseczno”. Zapytania przychodziły głównie z polecenia.',
    ],
    process: [
      'Zaprojektowaliśmy stronę w ciemnej, eleganckiej kolorystyce, na której kolory i faktura kamienia wyglądają dobrze na zdjęciach. Pełnoekranowy slider prowadzi do trzech głównych grup materiałów: granitów, marmurów i kwarcytów.',
      'Galerię realizacji podzieliliśmy na blaty kuchenne, blaty łazienkowe, kominki i schody, żeby klient od razu trafiał na to, czego szuka. Pokazaliśmy też logotypy producentów, z którymi pracownia współpracuje, bo przy drogich materiałach to mocny argument.',
      'Kontakt jest zawsze pod ręką: formularz w stopce oraz pływające przyciski telefonu i social mediów. Na tym zbudowaliśmy pozycjonowanie lokalne pod frazy z nazwami materiałów, produktów i okolicznych miejscowości.',
    ],
    processPts: [
      'nowa strona z podziałem na granity, marmury i kwarcyty',
      'galeria realizacji w czterech kategoriach',
      'sekcja partnerów handlowych z logotypami producentów',
      'formularz i pływające przyciski kontaktu',
      'pozycjonowanie lokalne pod materiały, produkty i miejscowości',
    ],
    effects: [
      'Już po drugim miesiącu pozycjonowania pracownia dostała 27 zapytań od nowych klientów przez stronę.',
      'Przy usługach za kilkanaście tysięcy złotych to dużo. Kilka podpisanych zleceń zwraca koszt strony i SEO z nawiązką.',
    ],
    imgs: [
      { src: '/img/case/marmostyl-1.webp', alt: 'Kuchnia z blatem i wyspą z białego marmuru' },
      { src: '/img/case/marmostyl-2.webp', alt: 'Płyty granitu i marmuru w hali pracowni kamieniarskiej' },
    ],
    shot: { src: '/img/realizacje/marmostyl/hero.webp', w: 1200, h: 750, alt: 'Strona główna marmostyl.pl' },
    comment: 'W branżach, gdzie klient kupuje oczami, galeria realizacji robi więcej niż najlepszy tekst. Nasza robota to sprawić, żeby ktoś szukający blatu w okolicy w ogóle do niej trafił.',
  },
  {
    slug: 'domexpert24',
    name: 'DomExpert24',
    result: 'Wzrost konwersji o 110% w trzy miesiące',
    tags: ['Google Ads', 'Kampanie w wyszukiwarce', 'Strona docelowa'],
    metaTitle: 'DomExpert24: +110% konwersji z Google Ads | case study',
    metaDesc: 'Kampania Google Ads na osuszanie domów i mieszkań dla DomExpert24. Po trzech miesiącach współpracy liczba konwersji wzrosła o 110%.',
    live: 'https://domexpert24.pl/',
    realizacja: '/uslugi/google-ads/',
    realizacjaT: 'Zobacz, jak prowadzimy kampanie Google Ads →',
    thumb: '/img/realizacja-domexpert24.webp',
    intro: [
      'DomExpert24 to firma z Warszawy, która od ponad 10 lat osusza domy i mieszkania. Przyjeżdża po zalaniu, suszy nowe tynki i wylewki, robi pomiary wilgotności i rozlicza szkody z ubezpieczycielami. Działa w Warszawie i na całym Mazowszu.',
      'To branża, w której klient szuka pomocy tu i teraz. Woda stoi na podłodze, sąsiad z góry nie odbiera telefonu, a w Google czeka kilkanaście firm z prawie identyczną ofertą. Wygrywa ta, która wyświetli się wysoko i odbierze telefon jako pierwsza.',
      'Dla DomExpert24 była to pierwsza kampania Google Ads w historii firmy. Prowadzimy ją od startu.',
    ],
    statsLead: 'Po trzech miesiącach pracy nad kampanią osuszania domów i mieszkań:',
    stats: [
      { v: '+110%', l: 'więcej konwersji w trzy miesiące' },
      { v: '1 h', l: 'dojazd do klienta, na którym oparliśmy reklamy' },
      { v: '8–20', l: 'reklamy tylko w godzinach, gdy firma odbiera telefon' },
    ],
    challenge: [
      'Konto startowało od zera, z rozsądnym, ale ograniczonym budżetem. Pierwsze tygodnie pokazały, gdzie uciekają pieniądze: większość budżetu zjadało ozonowanie, a do tego część kliknięć szła z zapytań o wynajem sprzętu i ceny, które nie kończyły się telefonem.',
      'Drugi problem siedział poza samymi reklamami. Wynik jakości wielu ważnych fraz był niski, a Google w 9 na 13 ocenionych słowach wskazywał stronę docelową jako słabszą od konkurencji. Do tego numer telefonu był wpisany w treść reklam, przez co część z nich była ograniczana.',
      'Cel ustaliliśmy prosto: jak najwięcej telefonów i zapytań o osuszanie po zalaniu, bo to najbardziej pilna i najlepiej płatna usługa.',
    ],
    process: [
      'Zaczęliśmy od cięcia strat. Dodaliśmy ponad 50 wykluczających słów kluczowych: wynajem, sklepy, miasta spoza Mazowsza i zapytania czysto cenowe. Ograniczyliśmy emisję do Warszawy i Mazowsza oraz do godzin, w których firma faktycznie odbiera telefon.',
      'Potem przebudowaliśmy same reklamy. Telefon trafił do rozszerzenia połączeń, gdzie klient dzwoni jednym kliknięciem z wyników Google. Dodaliśmy linki do podstron, objaśnienia i fragmenty strukturalne, a teksty oparliśmy na tym, co naprawdę przekonuje: dojazd w godzinę, bezpłatne pomiary i rozliczenie szkody z polisy ubezpieczyciela.',
      'Na koniec przesunęliśmy budżet tam, gdzie były telefony. Ozonowanie wyłączyliśmy całkowicie, a osuszanie po zalaniu dostało osobną kampanię z największym budżetem. Równolegle poprawiamy strony docelowe, bo to one najmocniej ciągnęły w dół wynik jakości.',
    ],
    processPts: [
      'ponad 50 wykluczeń: wynajem, sklepy, regiony spoza zasięgu, frazy cenowe',
      'kierowanie tylko na Warszawę i Mazowsze',
      'emisja reklam w godzinach pracy firmy',
      'rozszerzenie połączeń zamiast numeru w treści reklamy',
      'linki do podstron, objaśnienia i fragmenty strukturalne',
      'osobna kampania „Osuszanie po zalaniu” z największym budżetem',
      'audyt konta co dwa dni i bieżące korekty',
    ],
    effects: [
      'Po trzech miesiącach współpracy kampania osuszania domów i mieszkań przynosi o 110% więcej konwersji niż na starcie. Budżet pracuje teraz na zapytania o osuszanie, a nie na kliknięcia ludzi, którzy szukali ceny ozonowania albo chcieli kupić osuszacz.',
      'Najwięcej dało nie podnoszenie stawek, tylko sprzątanie: wykluczenia, godziny emisji i przesunięcie budżetu na usługę, po którą ludzie dzwonią od razu.',
    ],
    imgs: [
      { src: '/img/case/domexpert24-1.webp', alt: 'Osuszacz kondensacyjny i wentylator osuszający mieszkanie po zalaniu' },
      { src: '/img/case/domexpert24-2.webp', alt: 'Technik mierzy wilgotność ściany miernikiem elektronicznym' },
    ],
    shot: { src: '/img/realizacje/domexpert24/hero.webp', w: 1200, h: 750, alt: 'Strona główna domexpert24.pl' },
    comment: 'W usługach awaryjnych reklama ma jedno zadanie: sprawić, żeby zadzwonił telefon. Wszystko, co nie prowadzi do rozmowy, wycinamy z konta.',
  },
  {
    slug: 'fastclean',
    name: 'Fastclean',
    result: 'Z 2 do 23 fraz w TOP 10 Google w rok',
    tags: ['Strona internetowa', 'SEO', 'AEO', 'GEO'],
    metaTitle: 'Fastclean: z 2 do 23 fraz w TOP 10 Google | case study',
    metaDesc: 'Nowa strona i rok pozycjonowania SEO, AEO i GEO dla Fastclean (Fastpol). Frazy w TOP 10 wzrosły z 2 do 23, a w TOP 50 jest już 78 fraz ustalonych z klientem.',
    live: 'https://www.fastclean.pl/',
    realizacja: '/realizacje/fastpol/',
    thumb: '/img/realizacja-fastpol-fastclean.webp',
    intro: [
      'Fastclean to marka firmy Fastpol, która od 1991 roku czyści i dezynfekuje instalacje wentylacyjne. Obsługuje domy, biura, hotele, zakłady przemysłowe i gastronomię: czyści kanały wentylacyjne, centrale, okapy kuchenne, robi inspekcje kamerą i dezynfekcję. Pracuje na sprzęcie fińskiej firmy Pressovac.',
      'Firma ma bazę w Warszawie, ale przyjmuje zlecenia z całej Polski i innych krajów Unii. Jej klienci to w dużej części firmy, które muszą regularnie czyścić wentylację, bo wymagają tego przepisy.',
      'Współpracę zaczęliśmy od zbudowania nowej strony od podstaw. Od roku prowadzimy jej pozycjonowanie w Google i w wynikach AI.',
    ],
    statsLead: 'Po roku pozycjonowania SEO, AEO i GEO, na frazach ustalonych z klientem:',
    stats: [
      { v: '2 → 23', l: 'frazy w TOP 10 Google' },
      { v: '78', l: 'fraz w TOP 50' },
      { v: '12', l: 'miesięcy pracy nad widocznością' },
    ],
    challenge: [
      'Czyszczenie wentylacji to branża, w której klient szuka konkretnej usługi: „czyszczenie wentylacji kuchennej”, „czyszczenie central wentylacyjnych”, „dezynfekcja wentylacji”. Kto nie ma osobnej, dobrze opisanej podstrony pod każdą z nich, praktycznie nie istnieje w wynikach.',
      'Na starcie Fastclean miał w TOP 10 tylko 2 frazy z listy, którą ustaliliśmy z klientem. Konkurencja to zarówno lokalne firmy z Warszawy, jak i ogólnopolskie serwisy. Do tego klienci, zwłaszcza firmy, coraz częściej zadają pytania o przepisy i częstotliwość czyszczenia w ChatGPT czy w trybie AI w Google.',
      'Cel był jasny: wejść do pierwszej dziesiątki na możliwie wiele fraz usługowych i być źródłem odpowiedzi tam, gdzie klienci pytają o przepisy i zasady.',
    ],
    process: [
      'Zaczęliśmy od nowej strony na WordPressie. Każda usługa dostała osobną podstronę z opisem procesu, sprzętu i zakresu prac, a na stronie głównej pokazaliśmy to, co buduje zaufanie: historię firmy od 1991 roku, logotypy klientów, opinie z Google i zasięg działania.',
      'Potem przyszło pozycjonowanie. Z klientem ustaliliśmy listę fraz, na których mu zależy, i każdą przypisaliśmy do jednej podstrony, żeby nie konkurowały ze sobą. Rozbudowaliśmy treści usługowe i dopisaliśmy obszerne FAQ, pogrupowane tematycznie: podstawy, przepisy prawne, częstotliwość czyszczenia, gastronomia i przebieg usługi.',
      'To FAQ pracuje na AEO i GEO. Krótkie, rzeczowe odpowiedzi na pytania w rodzaju „jak często czyścić wentylację mechaniczną” albo „jakie przepisy dotyczą wentylacji” to dokładnie ten format, który Google pokazuje w wyróżnionych fragmentach, a asystenci AI cytują w odpowiedziach.',
    ],
    processPts: [
      'nowa strona z osobną podstroną dla każdej usługi',
      'lista fraz ustalona z klientem i przypisana do konkretnych podstron',
      'rozbudowane treści usługowe i opisy procesu',
      'FAQ o przepisach, częstotliwości czyszczenia i gastronomii',
      'dane strukturalne i optymalizacja pod wyniki AI',
      'opinie z Google na stronie i comiesięczne raporty pozycji',
    ],
    effects: [
      'Po roku pracy liczba fraz z listy klienta w TOP 10 Google wzrosła z 2 do 23. W TOP 50 jest już 78 fraz, więc kolejne mają dobry punkt wyjścia do wejścia na pierwszą stronę.',
      'Najwięcej dało połączenie dwóch rzeczy: strony zbudowanej od początku pod konkretne usługi i treści, które odpowiadają na prawdziwe pytania klientów. Gdy strona i pozycjonowanie są robione przez ten sam zespół, nie trzeba niczego przerabiać po drodze.',
    ],
    imgs: [
      { src: '/img/case/fastclean-1.webp', alt: 'Technik czyści kanał wentylacyjny szczotką rotacyjną' },
      { src: '/img/case/fastclean-2.webp', alt: 'Czysty okap w kuchni restauracyjnej po czyszczeniu' },
    ],
    shot: { src: '/img/realizacje/fastpol/hero.webp', w: 1200, h: 750, alt: 'Strona główna fastclean.pl' },
    comment: 'Fastclean to dobry przykład, że pozycjonowanie zaczyna się już przy projekcie strony. Gdy struktura jest od razu ułożona pod usługi, których szukają klienci, każdy kolejny miesiąc SEO buduje na solidnej podstawie.',
  },
];
