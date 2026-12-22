window.STORY = {
  "start": "iskra",
  "title": "Wróć przed ostatnim dzwonem",
  "nodes": {
    "iskra": {
      "scene": "school",
      "speaker": "Narrator",
      "text": "Sara wyciąga wtyczkę szkolnego radiowęzła. Głośnik gra dalej. Słychać krople, szybki oddech i jej własny głos.",
      "next": "ostrzezenie"
    },
    "ostrzezenie": {
      "scene": "school",
      "speaker": "Sara",
      "text": "Milan, posłuchaj mnie. Jeśli jutro wrócę mokra, nie otwieraj mi drzwi. Nawet jak będę płakać.",
      "next": "data"
    },
    "data": {
      "scene": "school",
      "speaker": "Narrator",
      "text": "W kieszeni odtwarzacza obraca się kaseta z naklejką „Piątek, 23:17”. Dzisiaj jest czwartek. Na odwrocie Sara rozpoznaje swój rysunek: kota z nierównymi uszami.",
      "next": "iga"
    },
    "iga": {
      "scene": "school",
      "speaker": "Iga",
      "text": "To nasz kot z matmy. Tylko ty zawsze rysujesz mu to lewe ucho jak naleśnik. Skąd ktoś ma tę kartkę?",
      "next": "milan"
    },
    "milan": {
      "scene": "school",
      "speaker": "Milan",
      "text": "Sara? Nie wyjmuj jeszcze kasety. Pod twoim głosem ktoś mówi. Daj mi chwilę.",
      "next": "pierwsza"
    },
    "pierwsza": {
      "scene": "school",
      "speaker": "Narrator",
      "text": "Milan przykłada ucho do głośnika. Z mankietu zwisa mu czerwona nitka. Sara zawiązała mu ją na festynie. Myślała, że dawno ją zdjął.",
      "choices": [
        {
          "label": "Zostań z Milanem i posłuchaj.",
          "next": "blisko",
          "effect": {
            "trust": 1
          }
        },
        {
          "label": "Zabierz Igę do archiwum.",
          "next": "archiwum",
          "effect": {
            "courage": 1
          }
        }
      ]
    },
    "blisko": {
      "scene": "school",
      "speaker": "Sara",
      "text": "No dobra. Słucham. Tylko nie rób tej miny, jakbyś już wiedział, jak umrę. Naprawdę kiepsko ci z nią do twarzy.",
      "next": "smiech"
    },
    "smiech": {
      "scene": "school",
      "speaker": "Milan",
      "text": "A ja ćwiczyłem przed lustrem. Żartuję. W lustrze i tak nic nie widzę. Przesuń się trochę. Słyszysz te trzy stuknięcia?",
      "next": "matka"
    },
    "matka": {
      "scene": "school",
      "speaker": "Narrator",
      "text": "Milan wystukuje ten sam rytm na blacie. Głośnik odpowiada. Jego palce drżą tak mocno, że Sara przytrzymuje mu rękę.",
      "next": "nina"
    },
    "nina": {
      "scene": "school",
      "speaker": "Milan",
      "text": "To Nina, moja siostra. Tak pukała przez ścianę, kiedy nie mogła zasnąć. Od roku nikt poza mną nie pamięta, że miałem siostrę. Ostatni raz grali w kaplicy. Chodźmy do niej.",
      "next": "droga"
    },
    "archiwum": {
      "scene": "library",
      "speaker": "Iga",
      "text": "Tu. Zdjęcie zespołu sprzed roku. Policz gitary. Cztery. A ludzi jest trzech. Ta czerwona na końcu wisi sobie w powietrzu?",
      "next": "dopis"
    },
    "dopis": {
      "scene": "library",
      "speaker": "Narrator",
      "text": "Pod zdjęciem są trzy imiona i wgłębienia po czwartym. Sara kładzie kartkę na podpisie. Iga przeciąga po niej bokiem ołówka. NINA.",
      "next": "fotka"
    },
    "fotka": {
      "scene": "library",
      "speaker": "Sara",
      "text": "Iga, ja z nią grałam. Ten czerwony pasek jest mój. Nawet pamiętam, jak mi się od niego farbował sweter. Czemu nie pamiętam jej twarzy?",
      "next": "dzwon"
    },
    "dzwon": {
      "scene": "library",
      "speaker": "Iga",
      "text": "Na odwrocie jest coś jeszcze. „Ostatnia próba. Kaplica nad jeziorem”. Weź zdjęcie. Jak zapomnimy nawet jej imię, przeczytamy je z kartki.",
      "next": "droga"
    },
    "droga": {
      "scene": "forest",
      "speaker": "Narrator",
      "text": "Do starej kaplicy idą we troje. Iga ma latarkę i kasetę, Milan klucz. Sara niesie szkolny magnetofon. Co kilkanaście kroków w środku odzywa się mokry dzwonek rowerowy.",
      "next": "rower"
    },
    "rower": {
      "scene": "forest",
      "speaker": "Milan",
      "text": "Nina miała taki przy kierownicy. Kiedyś zadzwoniła nim na własnym występie, bo nikt nie bił brawo. Nie znosiła niezręcznej ciszy.",
      "next": "pytaj"
    },
    "pytaj": {
      "scene": "forest",
      "speaker": "Sara",
      "text": "Milan, czemu słyszysz ją wyraźniej niż my? Nie pytam, żeby się z ciebie śmiać.",
      "next": "wyznanie"
    },
    "wyznanie": {
      "scene": "forest",
      "speaker": "Milan",
      "text": "Jestem wampirem. Wiem, fatalny moment na taką rozmowę. Nie słyszę własnego serca, więc słyszę tych, których zabrał dzwon. Niny nie potrafię wyciągnąć sam.",
      "next": "serce"
    },
    "serce": {
      "scene": "forest",
      "speaker": "Narrator",
      "text": "Na kładce Milan zatrzymuje się przed złamaną deską. Nie chwyta Sary za rękę. Czeka, choć latarka Igi już znika za zakrętem.",
      "choices": [
        {
          "label": "Podaj mu rękę.",
          "next": "reka",
          "effect": {
            "trust": 1
          }
        },
        {
          "label": "Zostań obok, ale zapytaj wprost.",
          "next": "granica",
          "effect": {
            "courage": 1
          }
        }
      ]
    },
    "reka": {
      "scene": "forest",
      "speaker": "Sara",
      "text": "Możesz mnie złapać. I nie tylko na tych dwóch deskach, jeśli chcesz.",
      "next": "nitka"
    },
    "nitka": {
      "scene": "forest",
      "speaker": "Milan",
      "text": "Chcę. Przez pół festynu wymyślałem, co powiedzieć, żebyś nie zabierała ręki. A potem poprosiłem cię o keczup.",
      "next": "cieplo"
    },
    "cieplo": {
      "scene": "forest",
      "speaker": "Sara",
      "text": "Wiem. Jedliśmy lody, Milan.",
      "next": "kaplica"
    },
    "granica": {
      "scene": "forest",
      "speaker": "Sara",
      "text": "Przejdę sama. Ale zostań obok. I powiedz: zaprosiłeś mnie wtedy na festyn dla mnie czy dlatego, że mogłam pomóc Ninie?",
      "next": "odpowiedz"
    },
    "odpowiedz": {
      "scene": "forest",
      "speaker": "Milan",
      "text": "Dla ciebie. Miałem dwa bilety na diabelski młyn i kompletnego pietra. Jeden wciąż mam. Jak stąd wrócimy, pokażę ci datę.",
      "next": "zgoda"
    },
    "zgoda": {
      "scene": "forest",
      "speaker": "Sara",
      "text": "Umowa stoi. Tylko drugi raz kup dwa świeże, bo tych nam już nie uznają.",
      "next": "kaplica"
    },
    "kaplica": {
      "scene": "chapel",
      "speaker": "Narrator",
      "text": "Kaplica pachnie mokrym tynkiem. Pod pustym mocowaniem dzwonu płoną trzy świece. Ich płomienie chylą się nie ku drzwiom, ale ku wodzie za oknem.",
      "next": "regula"
    },
    "regula": {
      "scene": "chapel",
      "speaker": "Iga",
      "text": "Mam zeszyt dzwonniczki. Posłuchajcie: „Dzwon wpadł do jeziora, lecz wciąż pożycza głosy. Przed ostatnim uderzeniem można oddać jeden. Kto odpowie zamiast niego, zostanie po drugiej stronie”.",
      "next": "rachunek"
    },
    "rachunek": {
      "scene": "chapel",
      "speaker": "Sara",
      "text": "Czyli Nina chciała oddać komuś głos. Odpowiedziała i została pod wodą. A teraz na tej kasecie mówię ja. Świetnie. Ktoś już za mnie wybrał.",
      "next": "przeciw"
    },
    "przeciw": {
      "scene": "chapel",
      "speaker": "Milan",
      "text": "Nie. To nagranie mówi tylko, co się stanie, jeśli niczego nie zmienimy. Najchętniej zamknąłbym te drzwi. Ale to twoje imię na kasecie, nie moje.",
      "next": "klucz"
    },
    "klucz": {
      "scene": "chapel",
      "speaker": "Iga",
      "text": "Akustyka, geniusze. Jest różnica między żywym głosem a nagraniem. Może dzwon o tym nie wie. Weźcie magnetofon. Będę na pomoście.",
      "next": "jezioro"
    },
    "jezioro": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "W jeziorze stoi dziewczyna w czerwonym pasku od gitary. Woda nie sięga jej do kolan. Sięga do szyi jej odbiciu. Milan stuka trzy razy. Dziewczyna odpowiada dwa. Trzeci stuk dobiega z magnetofonu.",
      "next": "przed"
    },
    "przed": {
      "scene": "lake",
      "speaker": "Milan",
      "text": "Nina. Pamiętam, jak grasz ostatni akord. Za wcześnie, zawsze za wcześnie. Nie musisz mi nic udowadniać.",
      "next": "glos"
    },
    "glos": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "Dziewczyna otwiera usta. Głosem Sary pyta: „Kto odpowie?”. Po wodzie idzie pierwsze uderzenie dzwonu. Potem drugie. Sara ma chwilę, żeby wybrać.",
      "choices": [
        {
          "label": "Oddaj nagrany głos zamiast własnego.",
          "next": "tasma",
          "effect": {
            "courage": 1
          }
        },
        {
          "label": "Wymyśl z Milanem wspólną odpowiedź.",
          "next": "duet",
          "effect": {
            "trust": 1
          }
        },
        {
          "label": "Nie odpowiadaj. Zmień pytanie.",
          "next": "pytanie",
          "effect": {
            "courage": 1
          }
        }
      ]
    },
    "tasma": {
      "scene": "lake",
      "speaker": "Sara",
      "text": "Iga! Puść to od miejsca, gdzie mówię jego imię. I zakryj mi usta, jakbym z rozpędu zaczęła gadać.",
      "next": "play"
    },
    "play": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "Iga wciska odtwarzanie. Gdy z głośnika pada „Milan”, Nina łapie brzeg pomostu. Sara podaje jej rękę. Szpulki stają. Na kasecie nie ma już ostrzeżenia.",
      "next": "end_tasma"
    },
    "end_tasma": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "Telefon Sary pokazuje zdjęcie sprzed minuty. Na pomoście stoją we czworo. W powiększeniu widać piątą osobę: mokrą Sarę, trzymającą palec na ustach. Właśnie oznaczyła się na zdjęciu.",
      "end": true,
      "ending": "Piąta osoba"
    },
    "duet": {
      "scene": "lake",
      "speaker": "Sara",
      "text": "Nie odpowiadaj słowami. Zagrajmy jej ten ostatni akord. No co? Ty na poręczy, ja na tym pudle. Na trzy. Właściwie na dwa, skoro to Nina.",
      "next": "rytm"
    },
    "rytm": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "Milan uderza w poręcz. Sara wybija takt na magnetofonie. O jedno uderzenie za wcześnie wchodzi gitara. Nina siada na pomoście, bosa, roześmiana. Milan patrzy na Sarę, lecz jej nie poznaje.",
      "next": "pyt_imie"
    },
    "pyt_imie": {
      "scene": "lake",
      "speaker": "Milan",
      "text": "Przepraszam. Skąd masz drugi koniec tej nitki? I czemu, jak na ciebie patrzę, mam straszną ochotę na lody?",
      "next": "end_duet"
    },
    "end_duet": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "Sara chce powiedzieć mu swoje imię. Z magnetofonu wyprzedza ją własny głos: „Nie przedstawiaj się drugi raz. Za pierwszym też się w tobie zakochał”.",
      "end": true,
      "ending": "Drugi pierwszy raz"
    },
    "pytanie": {
      "scene": "lake",
      "speaker": "Sara",
      "text": "A ciebie jak wołali? Zanim cię wrzucili do jeziora. Nie dziewczynę. Ciebie, dzwonie.",
      "next": "imie"
    },
    "imie": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "Po wodzie płynie jedno słowo: „Iga”. Przyjaciółka Sary upuszcza latarkę. Nina robi krok na pomost i obejmuje ją, jakby znały się od zawsze.",
      "next": "imie2"
    },
    "imie2": {
      "scene": "lake",
      "speaker": "Iga",
      "text": "Sara, pamiętasz nasz pierwszy dzień w szkole? Nie pamiętasz, prawda? Ja też nie. Pamiętam za to, jak wnosili mnie na wieżę.",
      "next": "end_imie"
    },
    "end_imie": {
      "scene": "lake",
      "speaker": "Narrator",
      "text": "Iga otwiera dłoń. Ma w niej klucz do kaplicy, choć Milan ani na chwilę nie puścił swojego. Z jeziora dobiegają następne imiona. Pierwsze trzy to ich własne.",
      "end": true,
      "ending": "Imię dzwonu"
    }
  }
};
