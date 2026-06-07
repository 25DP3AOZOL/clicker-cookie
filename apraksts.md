# 🍪 Cookie Clicker - Projekta apraksts
## Kā spēle darbojas

Spēle ir clicker tipa projekts. Spēlētājs klikšķina uz lielas sīkdatnes
pogas un par katru klikšķi saņem sīkdatnes. Uzkrātos resursus var tērēt
veikalā, kur pieejami trīs uzlabojumi:

- **Vecmāmiņa** - ik sekundi automātiski pieskaita +1 sīkdatni.
- **Fabrika** - ik sekundi automātiski pieskaita +5 sīkdatnes.
- **Dubultais klikšķis** - reizina klikšķa spēku ar 2.

Katra nākamā viena un tā paša uzlabojuma iegāde kļūst par 40% dārgāka.
Automātiskā uzkrāšana notiek ar `setInterval`, kas izsaucas reizi sekundē.
Spēles mērķis ir uzkrāt 10 000 sīkdatnes, pēc kā parādās uzvaras ekrāns.
Progress ir redzams vizuālā progresa joslā.



## Lielākās grūtības izstrādes laikā

Vislielākās grūtības sagādāja cenas pārrēķins - bija jāsaprot, kā lietot
`Math.pow` un `Math.ceil`, lai katra nākamā pirkuma cena pieaugtu pareizi.
Sākumā cenas vai nu nepieauga vispār, vai pieauga pārāk strauji.

Otra problēma bija UI sinhronizācija. Bija gadījumi, kad ekrāns neatjauninājās
uzreiz pēc pirkuma, un sīkdatņu skaits rādīja vecās vērtības. Nācās rūpīgi
pārbaudīt, kur tieši jāizsauc `updateUI`.

Uzvaras ekrāna animācija arī nebija trivāla - `display: none` kombinācijā
ar `opacity` pāreju nestrādāja bez neliela `setTimeout` aizkaves, kas
sākumā nebija acīmredzami.



## Cik pilnveidots ir projekts un ko varētu pievienot

Projekts šobrīd ir funkcionāls pamata variants. Galvenā mehānika darbojas,
bet dziļuma ilgtermiņa spēlēšanai vēl trūkst.

**Ko varētu pievienot nākotnē:**
- Vairāk uzlabojumu ar dažādiem efektiem
- Sasniegumu sistēma
- Progresa saglabāšana ar `localStorage`
- Animācija virs pogas katram klikšķim
- Skaņas efekti
- Vairāki uzvaras līmeņi

-

## Mākslīgā intelekta izmantošana

AI tika izmantots diezgan aktīvi - galvenokārt lai ātrāk saprastu dažas
JavaScript metodes un pārbaudītu, vai loģika ir pareiza. Dažas koda daļas
tika pārskatītas ar AI palīdzību, taču pamatstruktūra un idejas nāca no
manis paša. AI šajā gadījumā darbojās vairāk kā ātrs uzziņu avots, nevis
koda rakstītājs.



## Ārējie resursi

- **MDN Web Docs** - JavaScript metožu uzziņai (`Math.pow`, `setInterval`, `querySelectorAll`)
- **Stack Overflow** - palīdzēja saprast `display: none` un CSS pāreju kombināciju
- **Google** - vispārīgas idejas par clicker spēļu mehāniku
- Netika izmantotas nekādas JavaScript bibliotēkas vai ietvari



## Pašvērtējums

**Vērtējums: 9/10**

Esmu pelnījis šādu vērtējumu, jo projekts ir izstrādāts rūpīgi un ar
patiešām lielu personīgu ieguldījumu. Spēle ne tikai darbojas tehniski
pareizi, bet arī izskatās vizuāli pabeigta - ar konsekventu krāsu shēmu,
animācijām un saprotamu lietotāja saskarni. Tika realizēta visa pamata
mehānika, kā arī papildu elementi, kas nebija prasīti uzdevumā: progresa
josla, uzvaras ekrāns ar animāciju un dinamiska cenu sistēma. Kods ir
sakārtots, saprotams un viegli paplašināms. Vienu punktu atņemu sev pats,
jo apzinos, ka spēlei varētu būt dziļāka mehānika un vairāk uzlabojumu —
tas ir tas, ko nākotnē vēl varētu attīstīt.
