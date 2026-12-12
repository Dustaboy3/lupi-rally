import type { Block, Member, TeamEvent } from "@/lib/types";

const p = (text: string, href?: string, label?: string): Block =>
  href && label
    ? {
        type: "p",
        spans: [
          { text },
          { text: label, href },
        ],
      }
    : { type: "p", spans: [{ text }] };

export const rally = {
  title: "Lupi Rally Team",
  lede: "Ekipa rally entuziastov z več kot 20-letno tradicijo.",
  hero: "portfolio/Rally/2025/IMG_1915.jpg",
  heroAlt: "Voznik in sovoznik v čeladi v rally avtomobilu",
  heroPosition: "center 70%",
  side: "portfolio/Rally/2024/IMG_8268.jpg",
  sideAlt: "Rally avto ekipe v servisnem parku na Rallyju Železniki",
  about: [
    p(
      "Lupi Rally Team je ekipa entuziastov, ki se ukvarja s klasičnim rally tekmovanjem. V sestavi voznik Gašper Kos iz kluba Omikron in izkušen sovoznik Aleksander Zevnik iz AMD Gorica nastopamo na različnih rally tekmovanjih v Sloveniji in tujini.",
    ),
    p(
      "Rally predstavlja strast, adrenalin in nepopisno veselje do hitrostnega dirkanja po raznolikih terenih. V naši ekipi se posvečamo predvsem klasičnemu rallyu, kjer je pomembna tako hitrost kot tudi zanesljivost in tehnična dovršenost vozila.",
    ),
    p("Ljubljana, Slovenija."),
    p(
      "Z večletnimi izkušnjami in nenehnim izpopolnjevanjem smo zgradili močno ekipo, ki je pripravljena na vse izzive, ki jih prinašajo rally tekmovanja. Naša predanost športu in vztrajnost pri doseganju ciljev sta ključni vrednoti, ki nas vodita na vsakem rallyu.",
    ),
    {
      type: "p" as const,
      spans: [
        { text: "Naša ekipa združuje izkušnje iz dveh uglednih avtomobilističnih klubov. Voznik Gašper Kos prihaja iz " },
        { text: "kluba Omikron", href: "https://www.omikronplus.si/" },
        { text: ", sovoznik Aleksander Zevnik pa je aktiven član " },
        { text: "AMD Gorica", href: "https://amdgorica.si/moto-klub" },
        { text: ", s katerim sodelujemo pri organizaciji in izvedbi različnih avtomobilističnih dogodkov." },
      ],
    },
  ] satisfies Block[],
  members: [
    {
      name: "Gašper Kos",
      role: "Voznik",
      bio: "Nadarjen rally voznik z veliko strasti do hitrosti in natančnosti.",
      image: "portfolio/Rally/gasper_kos.jpg",
      alt: "Voznik ekipe Gašper Kos",
    },
    {
      name: "Aleksander Zevnik",
      role: "Sovoznik",
      bio: "Izkušen rally sovoznik z dolgoletno kariero v avtomobilističnem športu.",
      image: "team/sas_zevnik.jpg",
      alt: "Sovoznik ekipe Aleksander Zevnik",
      social: {
        href: "https://www.facebook.com/aleksander.zevnik.7?locale=sl_SI",
        label: "Facebook",
      },
    },
  ] satisfies Member[],
  events: [
    {
      title: "4. Rally Dolina zelenega zlata",
      when: "21. – 22. avgust 2026, Žalec",
      image: "portfolio/Rally/2026/dolina-zelenega-zlata/dzz-2026-incident.jpg",
      alt: "Rally Dolina zelenega zlata 2026",
      blocks: [
        p(
          "Po julijski zmagi v Diviziji 2 v Železnikih sta Gašper Kos in Aleksander Zevnik nastopila na 4. Rallyju Dolina zelenega zlata. Na zahtevni asfaltni progi Savinjske doline je žal prišlo do nesreče — dirkalnik je zapeljal s proge in posadka je morala odstopiti.",
        ),
        p(
          "Voznika in sovoznika sta varno zapustila avto; kljub kratkemu nastopu ekipa zbira izkušnje in pripravlja popravilo za nadaljevanje sezone.",
        ),
      ],
    },
    {
      title: "13. Rally Železniki",
      when: "4. – 5. julij 2026, Železniki",
      image: "portfolio/Rally/2026/zelezniki/zelezniki-2026-victory.jpg",
      alt: "13. Rally Železniki – zmaga v Diviziji 2",
      blocks: [
        p(
          "Posadka Gašper Kos in Aleksander Zevnik je s Peugeotom 208 Rally4 na domačem reliju dosegla najboljši skupni rezultat doslej: 6. mesto v absolutni razvrstitvi in zmago v Diviziji 2.",
        ),
        p(
          "Na desetih asfaltnih hitrostnih preizkušnjah je posadka z zbrano vožnjo, pravo taktiko in odlično servisno podporo tekmovanje zaključila med 47 uvrščenimi ekipami. Med slovenskimi posadkami je bila na 5. mestu.",
        ),
      ],
    },
    {
      title: "Utrinki s 12. Rally Železniki",
      when: "2025, Železniki",
      image: "portfolio/Rally/2025/IMG_1915.jpg",
      alt: "Utrinki s 12. Rally Železniki",
      blocks: [
        p(
          "Naša posadka je vozila odlično in prikazala zelo hiter ritem, a je po manjši napaki žal prišlo do izpada. Avtomobil je bil poškodovan in tekmovanja je bilo konec.",
        ),
        p(
          "Kljub odstopu smo z dogodka odnesli veliko pozitivnega: tempo, uigranost in prave občutke za nadaljevanje sezone. Hvala vsem navijačem za podporo.",
        ),
      ],
    },
    {
      title: "Priprave na 12. Rally Železniki",
      when: "28. in 29. junij 2025, Železniki",
      image: "portfolio/Rally/2024/IMG_8307.JPG",
      alt: "Rally Železniki",
      blocks: [
        p(
          "12. Rally Železniki bo potekal v soboto, 28. junija, in nedeljo, 29. junija 2025, na asfaltnih cestah okoli mesta Železniki. Organizator ŠD Omikron Plus pričakuje več kot 50 posadk iz Slovenije in tujine, rally pa bo del prvenstev Alpe Adria Cup #4, CEZ #7, Alpe Adria Trophy #4 ter državnih serij Slovenia, Slovenia Junior, Slovenia Historic in Slovenia Masters.",
        ),
        p(
          "Tekmovalci se bodo pomerili na šest hitrostnih preizkušenj, ki skupaj obsegajo približno 70 km zahtevnih ovinkov in strmih klancev. Prve preizkušnje bodo na sporedu v soboto dopoldne, zaključni dve pa v nedeljo popoldne, ko bodo merili končne čase v ciljnih merjenjih na Trgu svobode.",
        ),
        {
          type: "quote",
          text: "Našo ekipo čaka nova tehnična in taktična preizkušnja ter dokazovanje pred domačim občinstvom. Veselimo se bučne podpore navijačev ob progi.",
        },
        p("Vodja organizacije Marko Kos."),
        p(
          "Gledalcem bo zagotovljen urejen servisni park in označene navijaške cone ob preizkušnjah. Poleg tekmovalnega dela bo na voljo še spremljevalni program z družinskimi aktivnostmi in predstavitvijo zgodovinskih vozil.",
        ),
        {
          type: "p",
          spans: [
            { text: "Več informacij, vključno z urnikom, zemljevidom etap in prijavami, najdete na " },
            { text: "uradni spletni strani Rally Železniki", href: "https://rally.omikronplus.si" },
            { text: "." },
          ],
        },
      ],
    },
    {
      title: "11. Rally Železniki",
      when: "2024, Železniki",
      image: "portfolio/Rally/2024/IMG_8268.jpg",
      alt: "11. Rally Železniki",
      blocks: [
        p(
          "11. Rally Železniki je bil pomemben mejnik za našo ekipo. Tekmovanje je potekalo na razgibanih cestah v okolici Železnikov z več zahtevnimi hitrostnimi preizkušnjami.",
        ),
        p(
          "Na tem rallyu smo pridobili dragocene izkušnje, ki nam bodo pomagale pri prihodnjih tekmovanjih. Ekipa je pokazala dobro usklajenost in tehnično pripravljenost.",
        ),
        p("Rezultati in izkušnje iz tega tekmovanja so temelj za naše priprave na prihodnje rally izzive."),
      ],
    },
  ] satisfies TeamEvent[],
};

export const eco = {
  title: "Lupi ECO Rally Team",
  lede: "Električni rally s poudarkom na porabi energije.",
  hero: "portfolio/Eco/2025/gorica/1O6A3703.jpg",
  heroAlt: "Beli Peugeot ekipe Lupi na cesti pod skalami",
  side: "portfolio/Eco/2025/gorica/eco mahle pokal.jpg",
  sideAlt: "Pokal ekipe na Eco rallyju Gorica",
  about: [
    p(
      "Naša ECO rally ekipa je sestavljena iz izkušenega voznika, njegovega sovoznika ter tehnične podpore. Udeležujemo se eco rallyev, kjer se tekmuje z električnimi avtomobili, ki izpolnjujejo stroge okoljske standarde.",
    ),
    p(
      "Naša ekipa se trudi izkoristiti vsako priložnost, da pokaže, da so lahko avtomobili zabavni in hkrati varni za okolje. Glavni poudarek pri ECO rally tekmovanjih je energetska učinkovitost in inovativna vožnja, ki omogoča optimalno izrabo električnega pogona.",
    ),
    p("Ljubljana, Slovenija."),
    {
      type: "p" as const,
      spans: [
        { text: "Kljub temu, da je ekipa mlada in skupaj tekmujemo pičla 3 leta z avtomobilom, ki nam ga priskrbi naš generalni pokrovitelj " },
        { text: "Peugeot", href: "https://www.peugeot.si/" },
        { text: ", smo v zadnjem letu na državnem prvenstvu dosegli odlično 3. mesto. Prav tako smo aktivni člani kluba " },
        { text: "AMD Gorica", href: "https://amdgorica.si/moto-klub" },
        { text: "." },
      ],
    },
    p(
      "ECO rally tekmovanja so pomemben del prihodnosti avtomobilskega športa, saj združujejo športni duh s trajnostnim pristopom k mobilnosti. Naša ekipa je ponosna, da je del tega gibanja.",
    ),
  ] satisfies Block[],
  members: [
    {
      name: "Aleksander Zevnik",
      role: "Voznik",
      image: "team/sas_zevnik.jpg",
      alt: "Voznik ekipe Aleksander Zevnik",
      social: {
        href: "https://www.facebook.com/aleksander.zevnik.7?locale=sl_SI",
        label: "Facebook",
      },
    },
    {
      name: "Domen Jelič",
      role: "Sovoznik",
      image: "team/domen_jelic.png",
      alt: "Sovoznik ekipe Domen Jelič",
      social: {
        href: "https://www.linkedin.com/in/domen-jeli%C4%8D/",
        label: "LinkedIn",
      },
    },
    {
      name: "Gorazd Lukič",
      role: "Tehnična podpora",
      image: "team/gorazd_lukic.jpg",
      alt: "Tehnična podpora Gorazd Lukič",
      social: {
        href: "https://www.facebook.com/gorazd.lukic/?locale=sl_SI",
        label: "Facebook",
      },
    },
  ] satisfies Member[],
  events: [
    {
      title: "Uspešen zaključek državnega prvenstva",
      when: "Sezona 2025",
      image: "portfolio/Eco/2025/gorica/1O6A3703.jpg",
      alt: "ECO Rally Nova Gorica",
      blocks: [
        p(
          "Sezono smo zaključili z zelo solidnimi nastopi in konstantnim napredkom v obeh ključnih kategorijah ECO rallyja, porabi energije in natančnosti. Z dobro strategijo, premišljenimi polnjenji in ekipnim delom smo dosegali stabilne uvrstitve in pomembne točke za skupni seštevek državnega prvenstva.",
        ),
        p(
          "V zadnjem delu sezone smo največ napredka pokazali v upravljanju energije na daljših relacijah, kjer smo uspeli ohranjati visok tempo ob nizki porabi. V natančnosti sta se voznik Aleksander Zevnik in sovoznik Domen Jelič iz dirke v dirko bolje usklajevala, kar se je poznalo pri povprečnih odstopanjih in skupnem rezultatu.",
        ),
        p("Sezono zaključujemo motivirani in z jasnim ciljem: v 2026 nadgraditi dosežke ter napasti sam vrh državnega prvenstva."),
      ],
    },
    {
      title: "3. mesto v porabi v Železnikih",
      when: "Železniki",
      image: "portfolio/Eco/IMG_2903.jpg",
      alt: "Eco rally Železniki",
      blocks: [
        p(
          "Na dirki v Železnikih smo z odlično energijsko taktiko in doslednim tempom dosegli 3. mesto v porabi. Proga z velikimi višinskimi razlikami in tesnimi odseki je zahtevala natančno upravljanje z energijo in prilagajanje vožnje realnim pogojem na cesti.",
        ),
        p(
          "Ključ do uspeha je bila dosledna komunikacija v posadki ter natančno sledenje načrtu porabe na posameznih odsekih. Z rezultatom smo potrdili konkurenčnost ekipe in dobro nastavitev vozila za takšne konfiguracije tras.",
        ),
      ],
    },
    {
      title: "2. mesto v porabi na 8. Eco Rallyju",
      when: "Nova Gorica",
      image: "portfolio/Eco/8.eco-rally/cilj.jpeg",
      alt: "ECO Rally Nova Gorica",
      blocks: [
        p(
          "Na 8. izvedbi Eco Rallyja je naša ekipa, v sestavi voznik Aleksander Zevnik in sovoznik Domen Jelič, dosegla odlično 2. mesto v kategoriji porabe. Kljub temu, da je bila to prva tekma za Domna Jeliča v vlogi sovoznika, sta skupaj dokazala odlično usklajenost in pogum na zahtevni progi.",
        ),
        p(
          "Na žalost pa se je v drugem delu dneva zgodila manjša nesreča, ko je sovoznik Jelič zaradi nepopolne izkušnje napačno prebral eno izmed križišč. Zaradi te napake sta morala preizkus prevoziti po daljši poti, kar je ekipi vzelo dragocene sekunde in povzročilo padec na skupnem seštevku natančnosti.",
        ),
        p(
          "Kljub tej nevšečnosti je ekipa z dolgoletno varčno vožnjo zanesljivo pritekla do 2. mesta v razvrstitvi porabe, kar je izjemen dosežek za prvo dirko novega sovoznika.",
        ),
        {
          type: "quote",
          text: "Domen se je odlično znašel v svoji prvi tekmi, hitro se je prilagodil zahtevnim navodilom in pokazal mirno kri. Verjamem, da bo z dodatno prakso na naslednjih rallyjih na vrhu tudi v natančnosti.",
        },
        p("Aleksander Zevnik."),
        {
          type: "quote",
          text: "Pričakovanja so bila velika, a sem hvaležen za zaupanje in podporo Aleksandra ter celotne ekipe. Napaka je del učenja in zagotovo se bom iz nje veliko naučil, da bomo prihodnjič zbrali še boljše rezultate.",
        },
        p("Domen Jelič."),
        p(
          "Ekipa že načrtuje intenzivne priprave na prihodnje tekme ter dodatne treninge natančnosti in orientacije.",
        ),
        {
          type: "p",
          spans: [
            { text: "Več o dogodku na " },
            { text: "strani Rally Nova Gorica", href: "https://www.rally-novagorica.si/domov-eco" },
            { text: "." },
          ],
        },
      ],
    },
  ] satisfies TeamEvent[],
};

export const run = {
  title: "Lupi Run Team",
  lede: "Skupaj tečemo dlje.",
  hero: "portfolio/run/ljubljana/IMG_2660.jpg",
  heroAlt: "Tekmovalci na NLB Ljubljanskem maratonu",
  side: "portfolio/run/IMG_5747.jpg",
  sideAlt: "Lupi Run Team",
  about: [
    p(
      "Lupi Run Team je nastal iz strasti do teka in želje po skupinskem premagovanju tekaških izzivov. Naša ekipa je mešanica izkušenih maratoncev in navdušenih rekreativnih tekačev, ki se redno udeležujejo tekaških prireditev po Sloveniji in tujini.",
    ),
    p(
      "Naš moto je skupaj tečemo dlje. Verjamemo, da je tek več kot samo šport. Je način življenja, ki povezuje ljudi in gradi skupnost. Naši člani se med seboj podpirajo, motivirajo in pomagajo drug drugemu premagovati osebne meje.",
    ),
    p("Ekipa trenutno šteje 4 aktivne člane, ki se udeležujejo cestnih tekov, trail tekov, gorskih maratonov in ultra maratonov."),
    p("Poleg tekmovanj organiziramo tudi redne skupinske treninge, tekaške delavnice in družabne dogodke za člane ekipe."),
  ] satisfies Block[],
  members: [
    {
      name: "Tomaž Mihelčič",
      role: "Maratonec",
      bio: "Osebni rekord: 3:09:00 (maraton).",
      image: "portfolio/run/IMG_4667.jpg",
      alt: "Tomaž Mihelčič",
    },
    {
      name: "Nina Milič",
      role: "Tekačica na kratke proge",
      image: "portfolio/run/IMG_7660.jpg",
      alt: "Nina Milič",
    },
    {
      name: "Ksenja Rihberger",
      role: "Tekačica na kratke proge",
      image: "portfolio/run/IMG_2183.jpg",
      alt: "Ksenja Rihberger",
    },
    {
      name: "Aleksander Zevnik",
      role: "Rekreativni tekač",
      bio: "Zvesti navijač.",
      image: "portfolio/run/IMG_4625.jpg",
      alt: "Aleksander Zevnik",
    },
  ] satisfies Member[],
  events: [
    {
      title: "NLB Ljubljanski maraton 2025",
      when: "18. in 19. oktober 2025, Ljubljana",
      image: "portfolio/run/ljubljana/IMG_2660.jpg",
      alt: "NLB Ljubljanski maraton",
      blocks: [
        p(
          "Odličen vikend za našo ekipo. Na maratonski razdalji je naš maratonec z zelo dobro razporejenim tempom dosegel odličen čas in ciljno črto prečkal z nasmehom. Tek je odtekel taktično, z enakomernimi delnimi časi in močnim zaključkom.",
        ),
        p(
          "Naši tekačici na 10 km sta bili izjemno hitri. Obe sta izboljšali svoja najboljša časa in progo opravili z visoko kadenco. Vzdušje v mestu je bilo vrhunsko, navijači pa so na Slovenski in Čopovi poskrbeli za dodatno motivacijo.",
        ),
        p("Hvala organizatorjem za odlično prireditev in vsem podpornikom ob progi. Z optimizmom zremo proti naslednjim startom."),
        {
          type: "p",
          spans: [
            { text: "Več informacij na " },
            { text: "uradni strani NLB Ljubljanskega maratona", href: "https://ljubljanskimaraton.si/" },
            { text: "." },
          ],
        },
      ],
    },
    {
      title: "Priprave na NLB Ljubljanski maraton",
      when: "18. in 19. oktober 2025, Ljubljana",
      image: "portfolio/run/boston/IMG_0711.jpg",
      alt: "Priprave tekaške ekipe",
      blocks: [
        p(
          "Naši tekači pridno trenirajo že odkar so si opomogli po dm teku in se intenzivno pripravljajo na NLB Ljubljanski maraton. Fokus je na postopnem dvigu kilometrine, intervalih ter regeneraciji, da bomo na startu sveži in pripravljeni.",
        ),
        p(
          "Tekmovanje ponuja več razdalj: Heineken 0.0 maraton (42.195 m), Polmaraton Generali ZAME (21.098 m), GARMIN tek 10 km, pa tudi otroške in šolske teke.",
        ),
        {
          type: "p",
          spans: [
            { text: "Vse podrobnosti, urnike in prijave najdete na " },
            { text: "uradni spletni strani NLB Ljubljanskega maratona", href: "https://ljubljanskimaraton.si/" },
            { text: "." },
          ],
        },
      ],
    },
  ] satisfies TeamEvent[],
};
