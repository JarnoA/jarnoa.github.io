// ============================================================================
// POHJA - ESITYSTEN SUOMENKIELINEN MASTER (15.9.2026, Jarno: "Finnish as master")
// ============================================================================
// Tämä kansio on kaikkien tulevien esitysten LÄHTÖKOHTA: kopioi koko Pohja/
// uudeksi kansioksi (esim. cp -R Pohja/ Yritys/), karsi pois mitä et tarvitse,
// lisää yleisökohtaiset pysähdykset. Valmiit esitykset (Taiteilijajarjestot/,
// Zalaris/, SectoDesign/) EIVÄT ole enää muokattavia - ne ovat arkisto.
//
// Sisältö: kaikki KOLMEN syyskuun 2026 esityksen yhteinen runko (TJ 8.9 =
// pohja, Zalaris 9.9 ja Secto 10.9 = yleiset korjaukset porttattu tähän) +
// yleisökohtaiset MODUULIT kommentoituna paikoillaan:
//   // ZALARIS-MODUULI  = HR-/palkkahallintoyleisö (x:5790, 6541-6543, 6844,
//                        11040, 11046, 11415, 11485, 11790, 12395, 13800)
//   // TAITEILIJA-MODUULI = kuvataiteilijat (x:11355-11370, 11405-11410,
//                        11430, 11441-11480)
//   // SECTO-MODUULI    = design-/myyntiyleisö (x:3410, 12850)
// Englanninkielinen versio (tekstit, muistiinpanot, _eng-äänet, god_eng-
// video) on SectoDesign/-kansiossa - älä käännä uudelleen, kopioi sieltä.
// Ks. POHJA-README.md.
// ============================================================================
//
// ============================================================================
// VALMIS POHJA - KOPIOI JA LIITÄ PYSAHDYKSET-TAULUKKOON, MUUTA ARVOT
// (Jarnon pyyntö 1.9.2026). Kaikki kentät valinnaisia paitsi x - jätä pois
// mitä et tarvitse.
// ============================================================================
//   { x: 1350, otsikko:'Otsikko tähän', teksti:'Leipäteksti tähän - <span style="color:#FF5562">osa</span> voi olla eriväristä.', lahde:'Sitaatin lähde', muistiinpanot:'Puhujan omat muistiinpanot (näkyy vain esittajanakyma.html:ssä)', puoli:'vasen', pysty:'yla', savy:'kelta', koko: 5 },
//
// puoli: 'vasen'|'keski'|'oikea' (tekstin sijainti vaakasuunnassa)
// pysty: 'yla'|'keski'|'ala' (tekstin sijainti pystysuunnassa, oletus 'yla')
// savy:  'valko'|'kelta'|'puna'|'koralli'|'vihrea' (koko tekstin väri)
// koko:  1-10 (tekstin koko, oletus 3)
// hahmoAnimaatio: 'Idle'|'Idle_Alert'|'Sit'|'Sneak'|'Bark'|'Bite'|'Fetch'|'Howl'|'Jump'|'Run'|'Rest_Pose' (mitä opashahmo tekee tällä pysähdyksellä)
// hahmoZ: luku (kettu lähempänä/kauempana kamerasta, ks. esitys-3d.html)
// luku: 'Luku 2: Tekoäly ja yhteiskunta' (Jarnon "chapter window" -pyyntö 1.9.2026, VAIN esitys-2d.html:ssä).
//   Näyttää ison, itsestään ~2.6s kuluttua häipyvän lukukortin heti kun tähän pysähdykseen saavutaan
//   (kummasta suunnasta tahansa). Lisää tämä MIHIN TAHANSA pysähdykseen jonka haluat merkitä uuden
//   luvun alkuun - ei omaa erillistä taulukkoa, ei vaadi mitään muuta kenttää samalla rivillä (voi
//   yhdistää otsikko/teksti-kenttien kanssa samaan pysähdykseen, tai käyttää yksinään: { x: 3450, luku:'Luku 2: Tekoäly ja yhteiskunta' }).
//   Ei tuki klikkeriä - voi jatkaa eteenpäin heti vaikka kortti olisi vielä näkyvissä.
// Ei otsikkoa/tekstiä -pysähdys (esim. "vain katso hahmoa"): { x: 1350 }
// vesi: luku (vh-korkeusprosentti) TAI { korkeus, viive } (3.9.2026, Fantasia/
//   "Olemme kaikki Mikkejä" x:4141) - nostaa läpinäkyvän #aalto-veden ruudun
//   alareunasta tälle pysähdykselle, esim. { x: 3150, vesi: 50 }. Sama elementti
//   kuin jaavuori-kentän aalto, mutta EI tasoja/tekstiä - pelkkä nouseva vesi.
//   Katoaa/laskee automaattisesti kun siirrytään pois (ei omaa erillistä nollausta).
// kupla: true TAI { kissat: ['gray','ginger','white'] } (4.9.2026, x:8940
//   "Algoritmit luovat myös turvaa") - läpinäkyvä lasikupla jonka sisällä
//   nukkuvat kissanpennut kelluvat. Katoaa normaalisti pysähdykseltä
//   poistuttaessa KUTEN MUUTKIN, MUTTA voi myös "poksahtaa" kesken kaiken -
//   ks. esitys-2d-hahmot.js:n YLITYSHAHMOT-taulukon "RAKETTI AMPUU KUPLAN"
//   -alkio (osuma-kenttä) samalla x:llä.
// tikapuut: true TAI { askelmat, poistuu, viive, poistoVali } (4.9.2026,
//   x:11045 Stanford-sitaatti) - uraportaat, joiden ALIMMAT `poistuu`
//   askelmaa (oletus 3/9) haalistuvat pois lyhyen viiveen jälkeen - kuvaa
//   aloitustason työpaikkojen katoamista, ylemmät (kokeneemmat) tasot
//   pysyvät koskemattomina.
// vertailu: { otsikot: ['Vasen otsikko','Oikea otsikko'], rivit: [ { vasen:'...', oikea:'...', viive: 1800 }, ... ] }
//   (4.9.2026, x:12840 "kilpikonna vs. jänis" -kuva) - KAKSIPALSTAINEN vertailu
//   otsikko/teksti-kentän SIJAAN (ei niiden kanssa yhdessä). otsikot on
//   VALINNAINEN ylin rivi (näkyy heti); jokainen rivit-taulukon alkio on YKSI
//   pari, vasen ja oikea tekstirivi näkyvät VIERETYSTEN samalla korkeudella.
//   Paljastuu vaiheittain samaan tapaan kuin teksti-taulukko (ensimmäinen
//   rivi/otsikkorivi heti, loput viive-kentän mukaan, oletus 1800ms parien
//   välillä). Esim:
//   { x: 10779, vertailu: { otsikot:['Hidas ihminen','Nopea kone'], rivit:[
//       { vasen:'Hidas, harkitseva, reflektiivinen', oikea:'Nopea, automaattinen, vaivaton' },
//       { vasen:'Kysyy, epäilee, ymmärtää', oikea:'Käsittelee dataa valonnopeudella' },
//       { vasen:'Tekee tilaa viisaudelle, ei vain tehokkuudelle', oikea:'Tuottaa vastauksia, mutta ei ymmärrystä' },
//   ] }, puoli:'keski', savy:'kelta' }
//   Kenttä lisätään esitys-data.js:ään, toteutus esitys-2d.html:ssä (naytaTeksti()).
// diffuusio: true TAI { askeleet, kesto, kohinaAika, syklit } (4.9.2026,
//   x:5190 "Miten tekoäly tekee kuvan") - KOKONAAN koodilla piirretty pieni
//   <canvas>-kuvake (oma käsin tehty "kissa"-pikselikuva, ei kuva-assettia)
//   joka selkiytyy satunnaisesta kohinasta askel askeleelta kohti terävää
//   kuvaa - karkeat muodot ensin, tarkat yksityiskohdat viimeisenä, sama
//   järjestys kuin oikeassa diffuusiomallissa. askeleet (oletus 10), kesto
//   (ms, MUIDEN askelten yhteiskesto, oletus 4500), kohinaAika (ms, oletus 0,
//   6.9.2026 "make the first statich kohina lobger") - pidentää VAIN
//   ensimmäisen täysin-kohina-askeleen kestoa ennen puhdistuksen alkua,
//   koskematta muiden askelten tahtiin. syklit (oletus 1, 6.9.2026 "maybe
//   loop it back and forward x 5 times") - toistaa koko liikkeen PALATEN
//   takaisin kohinaan välissä (viimeinen kierros päättyy AINA eteenpäin,
//   terävään kuvaan, ei jää roikkumaan kohinaan). Näkyy oikeassa laidassa, riippumatta
//   puoli-kentästä. Kenttä lisätään esitys-data.js:ään, toteutus
//   esitys-2d.html:ssä (naytaDiffuusio()).
// ennustus: { syote, tulos, pohdintaAika } (6.9.2026, x:6090 "Tekoäly ennustaa
//   seuraavan sanan") - näyttää syote-sanan, lyhyen sykkivän "pohtii..."
//   -hetken (pohdintaAika ms, oletus 1600), sitten tulos-sanan joka ilmestyy
//   paikalle. Tarkoituksella VAIN kaksi sanaa, ei prosenttilukua/sanalistaa
//   (Jarno: "just simple 'vesi' 'märkä'") - "pohtii"-hetki itsessään
//   visualisoi "ennustaa, mutta ei varmuudella". Esim: { x: 4800,
//   ennustus: { syote:'vesi', tulos:'märkä' } }. Näkyy oikeassa laidassa.
//   Kenttä lisätään esitys-data.js:ään, toteutus esitys-2d.html:ssä (naytaEnnustus()).
// youtube: 'VIDEO_ID' (7.9.2026, x:11370 "Runovideo" - Jarno: "maybe youtube
//   embed with loitsu") - näyttää koko ruudun keskellä ison YouTube-upotuksen
//   (youtube-nocookie.com/embed/VIDEO_ID, autoplay). AINOA online-riippuvainen
//   pysähdys koko esityksessä - kaikki muu pysyy täysin offline (Jarnolla on
//   nettiyhteys juuri tässä tilaisuudessa, mutta ei oteta riskiä muualla).
//   Kenttä lisätään esitys-data.js:ään, toteutus esitys-2d.html:ssä (naytaYoutube()).
// tamagotchi: true (6.9.2026, x:10990 "Antaisitko tamagotchisi tekoälylle?")
//   - KOKONAAN koodilla piirretty 90-luvun tamagotchi-lelu (ei kuva-
//   assettia): pyöreä runko+ruutu+3 nappia (CSS) + käsin piirretty 16x16-
//   pikeliolento joka räpsäyttää silmiään tasaisin väliajoin, kelluu
//   hitaasti ylös-alas. Näkyy VASEMMASSA laidassa (vastapäätä tekstiä).
//   Kenttä lisätään esitys-data.js:ään, toteutus esitys-2d.html:ssä (naytaTamagotchi()).
// polkupeli: true (6.9.2026, x:14040, esityksen FINAALI Kiitos!-dian
//   jälkeen, Jarno: "what will be great touch to end presentation... game
//   like screen, Valitse polkusi") - koko ruudun peittävä "valitse polkusi"
//   -minipeli, sama runko kuin alun opas-valinta-ruudulla mutta OMA
//   elementti/kenttä. Kaksi korttia (POLKUVAIHTOEHDOT-taulukko esitys-2d.
//   html:ssä), kumpikin johtaa hauskaan/huonoon lopputulokseen, minkä
//   jälkeen paljastuu KOLMAS, piilotettu "oikea" polku (POLKU_KOLMAS) -
//   vitsin rakenne, ei pelkkä valikko. Kenttä lisätään esitys-data.js:ään,
//   toteutus esitys-2d.html:ssä (naytaPolkupeli()).
// datakupla: true (7.9.2026, x:5490 "Digitaalinen jalanjälkemme..." - Jarno
//   näytti kaksi kuvakaappausta ulkopuolisesta Meta-datavisualisoinnista ja
//   pyysi: "i have video that shows my Facebook data... make this in code
//   ... show in bubbles all site names, then animation shows one by one
//   some of names highlighted"). Koko ruudun täyttävä, KOODILLA piirretty
//   "Meta"-keskisolmu + ~200 kupla ympärillä (yksi per sovellus/sivusto
//   Jarnon OMASTA Meta-tietopyynnön JSON-viennistä, ks. esitys-2d-
//   metaverkosto.js), pakattu tiiviiksi ympyräklusteriksi (oma, ei-
//   ulkoinen pakkausalgoritmi). Kuplat ilmestyvät satunnaisjärjestyksessä
//   yksi kerrallaan, sitten kymmenen eniten "tapahtumia" kerännyttä nimeä
//   kiertää vuorollaan kultaisena korostettuna (nimi + tapahtumamäärä).
//   Kenttä lisätään esitys-data.js:ään, data esitys-2d-metaverkosto.js:ssä,
//   toteutus esitys-2d.html:ssä (naytaDatakupla()). Ks. myös test-
//   datakupla.html - alkuperäinen eristetty prototyyppi, josta tämä
//   porttattiin, jätetty projektiin uudelleenkäytettäväksi työkaluksi.
// atomi: true (29.9.2026, x:240 "Mitkä ovat piirteet, joita kone ei voi
//   jäljitellä?" - Demokritos; samassa pysähdyksessä kuin otsikko). Koodilla piirretty
//   atomi keskellä ruutua: materia kokoontuu, yksi leikkaus, puolikkaat
//   liukuvat erilleen, keskeltä paljastuu ydin ja radat. Toteutus
//   esitys-2d.html:ssä (naytaAtomi()), eristetty prototyyppi test-atomi.html.
// agenda2030: true (7.9.2026, x:9550 "Tekoälyllä on kuitenkin merkittävä
//   rooli ympäristöongelmien ratkaisemisessa" - Jarno: "I have icons of
//   Agenda 2030, they could horisontally flip each one time, then these
//   could get little bit bigger", kuvat kuvat/agenda2030/-kansiosta
//   SELLAISENAAN, "just use them as they are" - EI muokattu/uudelleen-
//   väritetty). Näyttää 5 YK:n kestävän kehityksen tavoite -kuvaketta
//   (13 Ilmastotekoja, 6 Puhdas vesi ja sanitaatio, 15 Maanpäällinen
//   elämä, 14 Vedenalainen elämä, 12 Vastuullista kuluttamista - Jarnon
//   itse valitsema, ympäristöön liittyvä osajoukko kaikista 17:sta), jotka
//   kääntyvät näkyviin YKSI KERRALLAAN vaakasuoralla "korttikääntö"-
//   animaatiolla (CSS 3D rotateY, sama "korostettu tulo" -periaate kuin
//   muillakin tämän session koodilla-piirretyillä efekteillä), asettuen
//   lopuksi hieman suurempaan kokoonsa. Kenttä lisätään esitys-data.js:ään,
//   toteutus esitys-2d.html:ssä (naytaAgenda2030()).
// ============================================================================
//
// Esityksen pysähdykset (tekstit + puhujan muistiinpanot alkuperäisestä pptx:stä).
// Jaettu tiedosto: sekä esitys-3d.html (päänäkymä) että esittajanakyma.html
// (puhujan oma näyttö) lukevat tätä samaa listaa, jotta data pysyy yhdessä
// paikassa eikä pääse eriytymään kahden kopion välillä.
// ZOOMIREITTI (2.10.2026): kameran hidas ajelehdinta usean pysähdyksen yli,
// LIMBO-tunnelma - maailma tulee huomaamatta lähemmäs. { x, zoom } nousevassa
// järjestyksessä, välit liukuvat pehmeästi kameran mukana (ei koskaan
// paikallaan seistessä). 1.0 = koko kuva (latvat + taivas), 1.45 = Pohjan
// tavallinen tiivis rajaus, null = kohtauksen oma zoom. Ensimmäistä merkkiä
// ennen ja viimeisen jälkeen kaikki on kuten ennenkin. Ks. esitys-2d.html:n
// reittiZoom(). Tyhjä lista [] = ei ajelehdintaa ollenkaan.
//   EI METSÄÄN (x:0-3090): kokeiltu 2.10.2026 (1.0 -> 1.45 x:60-1760), Jarno:
//   "idea is good, but like god scene, it does not work". Metsän latvusto on
//   yhtenäinen tumma katto - heti kun kamera vetäytyy, se peittää korkealle
//   sijoitetut kuvat (x:1290 patsas katkesi latvuston alle). Metsä pysyy 1.45:ssä;
//   ajelehdintaa kokeillaan kohtauksissa, joissa ei ole kattoa (linnat, kaupungit).
const ZOOMIREITTI = [];

const PYSAHDYKSET = [

    // ===== 1. YMPÄRISTÖ – MITÄ NUORI KYSYY (Tool Fair 1–36, TF x - 3000; Jarno 3.12. + 7.12.2026) =====
    { x: -2900, aloitussivu: true, muistiinpanot:'► (aloitussivu: koko näyttö -napista, sitten seuraava)\n(Odota hetki. Kun kaikki ovat paikalla, seuraava.)', otsikko:'', puoli:'keski', savy:'kelta', koko: 10, pysty:'keski', hahmoAnimaatio:'Sit' },   // OULU TF-alku (TF 100)
    { x: -2890, otsikko:'', puoli:'keski', savy:'kelta', hahmoAnimaatio:'Sit', muistiinpanot:'► (Tyhjä ruutu, pupu odottaa. Klikkaa, kun olet valmis: seuraavaksi äänitesti.)' },   // 10.11.2026 (Jarno): tyhjä ruutu ennen nimeä
    { x: -2885, otsikko:'Kuuluuko esityksen ääni?', puoli:'keski', pysty:'keski', savy:'kelta', koko: 8, hahmoAnimaatio:'Sit', muistiinpanot:'► Äänitesti: "Olen mahtava, kaikkitietävä tekoäly!" (jumalapatsaan ääni, Sounds/aanitesti.mp3). Uudestaan: nuoli taakse ja eteen.' },   // 7.12.2026 (Jarno): tyhjä – äänitesti – tyhjä – nimi
    { x: -2880, otsikko:'', puoli:'keski', savy:'kelta', hahmoAnimaatio:'Sit', muistiinpanot:'► (Tyhjä ruutu. Klikkaa, kun olet valmis: seuraavaksi nimi.)' },   // 7.12.2026 (Jarno): tyhjä ruutu äänitestin jälkeen
    { x: -2875, kelloAlkaa: true, /* 10.11.2026 (Jarno): esittäjänäkymän kello käyntiin tällä sivulla */ muistiinpanot:'Olen Jarno Alastalo. Olin perustamassa Suomi24:ää ja rakensin vertaistuen Heimo-palvelua. Olen nähnyt netin pimeät ja valoisat paikat ja paljon outoja tyyppejä. Viimeksi kirjoitin kirjan Musta laatikko – tekoälyttömyyden ajan alku.', otsikko:'Jarno Alastalo', puoli:'vasen', savy:'kelta', koko: 5, pysty:'keski', puoli:'vasen', hahmoAnimaatio:'Sit' },   // OULU TF-alku (Pohja 92)
    { x: -2550, otsikko:'', muistiinpanot:'► Maailman vanhin kirjoitettu tarina alkaa metsästä. Kuningas Gilgamesh, noin 4 000 vuotta sitten. Hän haluaa nimensä säilyvän ja kaataa salaisen metsän setrit.', puoli:'keski', savy:'valko', koko: 7, setri: true, },   // OULU TF-alku (TF 450)
    { x: -1900, muistiinpanot:"► Tänä syksynä Google kaatoi Suomessa metsää uusille datakeskuksilleen.\n► Satoja hehtaareja.\n► Ennen kuin ympäristöarviointi oli valmis." },   // OULU TF-alku (TF 1100, Joensuun suomennos)
    { x: -1643, otsikko:'<span style="color:#B0CB40;font-weight:700">Yli 500 hehtaaria</span>', lahde:'Yle, 13.10.2026', lahdeKoko: 2, puoli:'keski', pysty:'yla', savy:'valko', koko: 7, muistiinpanot:"► Yli viisisataa hehtaaria. = 700 jalkapallokenttää\n► Muhos 330 ha, Kajaani noin 200 ha. (Yle 13.10.2026)" },   // OULU TF-alku (TF 1357), satelliitti
    { x: -1550, lisaAnim: 'setripalvelin', otsikko:'Neljätuhatta vuotta myöhemmin tarina ei ole muuttunut', puoli:'keski', pysty:'keski', savy:'valko', koko: 6, muistiinpanot:"► Neljätuhatta vuotta myöhemmin tarina on sama. Metsiä kaadetaan yhä jonkin vuoksi, mitä ihmiset haluavat. Nyt koneita varten." },   // OULU TF-alku (TF 1450)
    { x: -1400, otsikko:'"Paljonko tekoäly käyttää vettä?"', puoli:'keski', pysty:'keski', savy:'kelta', koko: 8, muistiinpanot:"► Tämä tarina on kuitenkin nuorista, kuten hän.\n► Jämsäläinen kuudesluokkalainen. Kävin puhumassa hänen koulussaan.\n► Hän kysyi: paljonko tekoäly käyttää vettä?" },   // OULU TF-alku (TF 1600), tyttö ilmestyy
    { x: -1375, pullo: true, otsikko:'Vastaukseni:', puoli:'keski', pysty:'yla', savy:'kelta', koko: 8, muistiinpanot:"► Sanoin: noin puoli litraa viiteenkymmeneen kehotteeseen. Ja sanoin: en tiedä, onko se oikein. Kukaan ei tiedä.\n► Hän sanoi kiitos." },   // OULU TF-alku (TF 1625), vesipullo
    { x: -1350, otsikko:'Ja olen miettinyt siitä asti: <span style="color:#B0CB40;font-weight:700">mitä minun olisi pitänyt kertoa hänelle?</span>', puoli:'keski', pysty:'yla', savy:'kelta', koko: 6, tyttoAnimaatio: 'confused', muistiinpanot:"► Oli hienoa, että hän kysyi. Kysymys ei ollut esityksessäni.\n► Ja olen miettinyt siitä asti: mitä minun olisi pitänyt kertoa hänelle?" },   // OULU TF-alku (TF 1650)
    // PUURO 7.12.2026: Joensuu x 9485 – TF 10 Montevideo (suomeksi)
    { x: -1300, /* Joensuu 9485 */ tyttoAnimaatio: 'confused', /* TF:n tyttö */ otsikko:'Google suunnitteli datakeskuksen, joka jäähdyttäisi itseään <span style="color:#FF5562;font-weight:700">7,6 miljoonalla litralla päivässä</span>', lahde:'Montevideo, Uruguay, 2023 · DW · Mongabay', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7,
    muistiinpanot:"► Vuonna 2023 Montevideolta Uruguaysta melkein loppui makea vesi. Hanavesi muuttui suolaiseksi.\n► Samaan aikaan Google suunnitteli sinne datakeskusta.\n► Se jäähdyttäisi itseään lähes kahdeksalla miljoonalla litralla juomavettä. Joka päivä.\n► Se on 55 000 ihmisen kotitalousvesi." },
    { x: -1100, muistiinpanot:'► Kiitos ja ole hyvä maksavat sähköä.\n► Jos ne jätettäisiin pois, ChatGPT kuluttaisi lähes 100 gigawattituntia vähemmän vuodessa.', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'Jo pelkkä kiitoksen ja ole hyvän jättäminen kehotteesta vähentäisi ChatGPT:n sähkönkulutusta <span style="color:#B0CB40;font-weight:700">lähes 100 gigawattituntia vuodessa.</span>', koko: 2, lahde:'UN University (UNU-INWEH), 2026', lahdeKoko: 2, puoli:'keski', pysty:'yla', savy:'valko',  kortti: true ,       chattiKuvakeAi: 'kuvat/robot.png', chattiKuvakeSina: 'kuvat/jarno-avatar.png', chattiKoko: 1.15, chattiX: '27%', chattiY: '64%', chattiViive: 1100,
    // 3.10.2026 uusi asettelu: chatti vasemmalla, maapallo oikealla (esitys-2d-kiitos.js).
    // Vertailun voi vaihtaa: alue 'afrikka' | 'suomi', luku, rivit (selite laskurin alla).
    kiitos: { alue: 'afrikka', luku: 800000, rivit: ['ihmisen sähköt koko vuodeksi', 'Saharan eteläpuolisessa Afrikassa'] },
    chatti: [
    { kuka: 'ai', viesti: 'Tässä mainio tiivistykseni sinulle, Jarno!' },
    { kuka: 'sina', viesti: 'Kiitos!' },
    { kuka: 'ai', viesti: 'Voinko auttaa vielä jossain?' },
    { kuka: 'sina', viesti: 'Tässä kaikki' },
    { kuka: 'ai', viesti: 'Ole hyvä!' },
    ]
    },   // OULU TF-alku (TF 1900), Pohjan kiitos-sivu
    // PUURO 7.12.2026: TF 12 (TF x 1910), Oulun suomennos; Jarno karsi Oulusta 10.11.
    { x: -1090, /* 7.12.2026 (Jarno): pysyy, 5 sekunnin sivu */ ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', puoli:'keski', pysty:'keski', savy:'valko', koko: 10, tyttoAnimaatio: 'confused', muistiinpanot:"► Olisin voinut kertoa hänelle:" },
    { x: -1085, aiAani: true, /* AI Act art. 50: merkintä kredittien perään (Jarno 7.12.2026) */ montaasiAnim: 'suomi', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">Tekoäly käytti viime vuonna enemmän sähköä kuin koko Suomi.</span>', lahde:'UN University (UNU-INWEH), 2026 · 93 vs 83 TWh', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7, muistiinpanot:"► Tekoäly käytti viime vuonna enemmän sähköä kuin koko Suomi." },   // OULU TF-alku (TF 1915, Joensuun suomennos)
    // PUURO 7.12.2026: Tool Fair x 1925 – TF 14 montaasi, suomeksi (ääni FI)
    { x: -1075, aiAani: true, /* AI Act art. 50: merkintä kredittien perään (Jarno 7.12.2026) */ /* TF 1925 - 3000 */ montaasiAnim: 'lusikat', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">Yksi tekoälykuva: kaksi lusikallista vettä.</span>', lahde:'UN University (UNU-INWEH), 2026', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7,
    muistiinpanot:"► (Ääni) Yksi tekoälykuva: kaksi lusikallista vettä." },
    // PUURO 7.12.2026: Tool Fair x 1935 – TF 15 montaasi, suomeksi (ääni FI)
    { x: -1065, aiAani: true, /* AI Act art. 50: merkintä kredittien perään (Jarno 7.12.2026) */ /* TF 1935 - 3000 */ montaasiAnim: 'pisarat', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">Vuosi ChatGPT:tä kuluttaa yhtä paljon vettä kuin 500 000 ihmistä tarvitsee kotonaan Saharan eteläpuolisessa Afrikassa.</span>', lahde:'UN University (UNU-INWEH), 2026', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7,
    muistiinpanot:"► (Ääni) Vuosi ChatGPT:tä kuluttaa yhtä paljon vettä kuin 500 000 ihmistä tarvitsee kotonaan Saharan eteläpuolisessa Afrikassa." },
    // PUURO 7.12.2026: Tool Fair x 1945 – TF 16 montaasi, suomeksi (ääni FI)
    { x: -1055, aiAani: true, /* AI Act art. 50: merkintä kredittien perään (Jarno 7.12.2026) */ /* TF 1945 - 3000 */ montaasiAnim: 'tulva', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">GPT-4:n kouluttaminen: 237 olympia-altaallista vettä.</span>', lahde:'UN University (UNU-INWEH), 2026', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7,
    muistiinpanot:"► (Ääni) GPT-4:n kouluttaminen: 237 olympia-altaallista vettä." },
    // PUURO 7.12.2026: Tool Fair x 1955 – TF 17 montaasi, suomeksi (ääni FI)
    { x: -1045, aiAani: true, /* AI Act art. 50: merkintä kredittien perään (Jarno 7.12.2026) */ /* TF 1955 - 3000 */ montaasiAnim: 'joki', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">Muhos: Googlen datakeskus voi ottaa joesta 20 miljardia litraa vettä vuodessa. 70 % haihtuu höyrynä.</span>', lahde:'Kaleva, 15.10.2025', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7,
    muistiinpanot:"► (Ääni) Muhos: Googlen datakeskus voi ottaa joesta 20 miljardia litraa vettä vuodessa. 70 % haihtuu höyrynä." },
    // PUURO 7.12.2026: Tool Fair x 1965 – TF 18 montaasi, suomeksi (ääni FI)
    { x: -1035, aiAani: true, /* AI Act art. 50: merkintä kredittien perään (Jarno 7.12.2026) */ /* TF 1965 - 3000 */ eiffel: true, ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">Vuoteen 2030 mennessä tekoälyn poisheitetyt laitteet voivat painaa yhtä paljon kuin 250 Eiffel-tornia. Joka vuosi.</span>', lahde:'UN University (UNU-INWEH), 2026 · e-jäte vuoteen 2030 mennessä', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7,
    muistiinpanot:"► (Ääni) Vuoteen 2030 mennessä tekoälyn poisheitetyt laitteet voivat painaa yhtä paljon kuin 250 Eiffel-tornia. Joka vuosi." },
    // PUURO 7.12.2026: Tool Fair x 1975 – TF 19 montaasi, suomeksi (ääni FI)
    { x: -1025, aiAani: true, /* AI Act art. 50: merkintä kredittien perään (Jarno 7.12.2026) */ /* TF 1975 - 3000 */ montaasiAnim: 'burger', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">Älä huolehdi tekoälystä, yksi hampurilainenkin vie 2 000 litraa vettä.</span>', lahde:'luonnonystava.fi, 2026', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7,
    muistiinpanot:"► (Ääni) Älä huolehdi tekoälystä, yksi hampurilainenkin vie 2 000 litraa vettä." },
    // PUURO 7.12.2026: Tool Fair x 2000 – TF 20 musta ruutu
    { x: -1000, /* TF 2000 - 3000 */ pimea: true, puoli:'keski', pysty:'keski', savy:'valko', koko: 6, 
    muistiinpanot:"► (MUSTA. Hiljaisuus. Laske neljään.)" },
    { x: -800, muistiinpanot:'► Tämän me yleensä annamme nuorille: laskimen. Laske kehotteesi, tässä hinta.\n► Ja pyydämme: älä käytä tekoälyä turhaan ja varo deepfake-kuvia.', otsikko:'Annamme heille laskimen.', teksti:[ { rivi:'<span style="color:#B0CB40;font-weight:700">Ja pyydämme: älä käytä tekoälyä turhaan.</span>', viive: 2500 } ], puoli:'vasen', savy:'kelta', koko: 7, energia: true, },   // OULU TF-alku (TF 2200)
    // PUURO 7.12.2026: TF 22 Mikael, kirjan sanat (s. 119)
    { x: -700, aiAani:'Mikaelin sanat, ääni on tuotettu tekoälyllä.', /* AI Act art. 50 (Jarno 7.12.2026) */ /* TF 2300 - 3000 */ otsikko:'"Energiankulutuksen takia yritän tehdä koulutehtäväni ilman tekoälyä. Vaikka kaikki muut käyttäisivät, ajattelen, että silti yhden ihmisen valinta merkitsee."', lahde:'Mikael', lahdeKoko: 3, puoli:'keski', pysty:'yla', savy:'kelta', koko: 5, muistiinpanot:"► Mikael, nuori, jota haastattelin kirjaani." },
    // PUURO 7.12.2026: TF 23 Mikael, kirjan sanat (s. 119)
    { x: -650, aiAani:'Mikaelin sanat, ääni on tuotettu tekoälyllä.', /* AI Act art. 50 (Jarno 7.12.2026) */ /* TF 2350 - 3000 */ otsikko:'"Siksi päädyn tekemään tosi typeriä Google-hakuja, jotka vievät minut kymmenen vuotta vanhoille Reddit-foorumeille. Mutta ne toimivat."', lahde:'Mikael', lahdeKoko: 3, puoli:'keski', pysty:'yla', savy:'kelta', koko: 5, muistiinpanot:"► Mutta ne toimivat." },
    // PUURO 7.12.2026: Tool Fair x 2400 – TF 24 haku, suomennettu 7.12.2026 (Joensuun sanat)
    { x: -600, /* TF 2400 - 3000 */ haku: true,   // hakuanimaatio (esitys-2d-haku.js) - oli otsikko "Today, even the search answers with AI."
    muistiinpanot:"► Tekoälyä ei voi enää välttää. Mikael välttää tekoälyä ja hakee. Mutta kun nyt haet Googlesta, ensimmäisenä tulee tekoälyn vastaus." },
    // PUURO 7.12.2026: Joensuu x 9535 – TF 25 hiilijalanjälki (suomeksi)
    { x: -500, /* 7.12.2026 (Jarno): Hiilijalanjälki palautettu, pois?-merkintä pois */ /* Joensuu 9535 */ tyttoAnimaatio: 'dance', /* TF:n tyttö */ otsikko:'Hiilijalanjälki', teksti:[ { rivi:'<span style="color:#B0CB40;font-weight:700">Se ei ole sinun vikasi.</span>', viive: 1800 } ], lahde:'Öljy-yhtiö BP:n markkinointikampanjasta 2000-luvun alussa', lahdeKoko: 5, puoli:'keski', pysty:'yla', savy:'kelta', koko: 8,
    muistiinpanot:"► 2000-luvun alussa öljy-yhtiö BP toi termin hiilijalanjälki markkinointikampanjaansa: huomio yksilöihin, ei suuryhtiöihin.\n► Nuori, joka kirjoittaa esseen tekoälyllä, ei päätä uusien energiasyöppöjen mallien kouluttamisesta.\n► Mutta syy laitetaan hänelle." },
    // PUURO 7.12.2026: Tool Fair x 3200 – TF 28, suomennettu 7.12.2026
    { x: 200, /* TF 3200 - 3000 */ ylarivi:'Sanoin hänelle:', mustaLaatikko: true, hahmoAnimaatio:'Idle_Alert', otsikko:'Kukaan ei tiedä.', puoli:'keski', pysty:'yla', savy:'kelta', koko: 8,
    muistiinpanot:"► Sanoin hänelle: kukaan ei tiedä. Google sanoo jotain samanlaista." },
    // PUURO 7.12.2026: Joensuu x 9500 – TF 29 Googlen maajohtaja (suomeksi)
    { x: 300, /* Joensuu 9500 */ bisnes: 'juoksu', otsikko:'"Kaikki päätökset on tehty parhaan ymmärryksen mukaan, joka meillä on ollut siitä lainsäädännöstä sillä hetkellä."', lahde:'Googlen Suomen-maajohtaja Antti Järvinen · Yle, 13.10.2026', lahdeKoko: 2, puoli:'keski', pysty:'yla', savy:'valko', koko: 4, kortti: true,
    muistiinpanot:"► Googlen Suomen-maajohtaja pyysi anteeksi metsiä. Hän sanoi: (lue sitaatti ruudulta)" },
    // PUURO 7.12.2026: Joensuu x 9505 – TF 30 Muhos 330 ha (suomeksi)
    { x: 400, /* Joensuu 9505 */ tyttoAnimaatio: 'chop', /* TF:n tyttö */ bisnes: 'hakkuu', otsikko:'<span style="color:#FF5562;font-weight:700">Muhos 330 ha · Kajaani ~200 ha</span>', lahde:'Yle, 13.10.2026', lahdeKoko: 3, puoli:'keski', pysty:'yla', savy:'valko', koko: 8,
    muistiinpanot:"► 330 hehtaaria Muhoksella. Lähes 200 Kajaanissa.\n► Maailman suurin hakukone. \"Parhaan ymmärryksen mukaan.\" He olisivat voineet kysyä omalta tekoälyltään." },
    // PUURO 7.12.2026: Joensuu x 9510 – TF 31 Gemini kysymys
    { x: 450, /* Joensuu 9510 */ gemini: 'kysymys', lahde:'Gemini, 14.10.2026', lahdeKoko: 2, puoli:'keski', pysty:'ala', savy:'valko', koko: 2,
    muistiinpanot:"► Joten minä kysyin. (kysymys kirjoittuu itse)" },
    // PUURO 7.12.2026: Joensuu x 9512 – TF 32 Gemini vastaus
    { x: 455, /* Joensuu 9512 */ gemini: 'vastaus', lahde:'Gemini, 14.10.2026', lahdeKoko: 2, puoli:'keski', pysty:'ala', savy:'valko', koko: 2,
    muistiinpanot:"► Ja se vastasi: ei, niin ei voi tehdä." },
    // PUURO 7.12.2026: Joensuu x 9515 – TF 33 He eivät edes kysyneet (suomeksi)
    { x: 500, /* Joensuu 9515 */ bisnes: 'kaatuu', otsikko:'He eivät edes kysyneet.', puoli:'keski', pysty:'yla', savy:'kelta', koko: 8,
    muistiinpanot:"► He eivät edes kysyneet omalta tekoälyltään. He kaatoivat metsän ensin." },
    // PUURO 7.12.2026: Tool Fair x 3700 – TF 34, suomennettu 7.12.2026
    { x: 700, /* TF 3700 - 3000 */ otsikko:'"En tiedä" ei ollut virheeni.', teksti:[ { rivi:'<span style="color:#B0CB40;font-weight:700">Virhe oli se, mitä en tehnyt seuraavaksi.</span>', viive: 2200 } ], puoli:'keski', pysty:'yla', kortti:true, savy:'kelta', koko: 7, tyttoAnimaatio: 'idle',
    muistiinpanot:"► Joten \"en tiedä\" ei ollut virheeni. Virhe oli se, mitä en tehnyt seuraavaksi." },
    // PUURO 7.12.2026: Tool Fair x 4300 – TF 35 otsoni, suomennettu 7.12.2026 (PITKA-TEKSTI-LASKIN: vaihdoimme kaasun)
    { x: 1300, /* TF 4300 - 3000 */ ylarivi:'Voimme vaihtaa', lisaAnim: 'jaakaappi', otsikko:'Sama jääkaappi. Eri kaasu.', /* 7.12.2026 (Jarno): taustarivit kokeiltu ja poistettu, liikaa tekstiä */ lahde:'Montrealin pöytäkirja, 1987', lahdeKoko: 2, puoli:'keski', pysty:'yla' /* 7.12.2026 (Jarno): keski -> ylös */, savy:'valko', koko: 8,
    muistiinpanot:"► Mitä olisin voinut tehdä seuraavaksi? Katsotaan, miten korjasimme otsonikerroksen aukon.\n► Kun otsonikerroksen aukko löydettiin, maailma sopi vaihtavansa hiuslakkojen ja jääkaappien kaasun. Jääkaapit toimivat yhä. Otsonikerros paranee hitaasti." },
    // PUURO 7.12.2026: Tool Fair x 4350 – TF 36, suomennettu 7.12.2026 (PITKA-TEKSTI-LASKIN)
    { x: 1350, /* TF 4350 - 3000 */ otsikko:'"Käytä vähemmän tekoälyä"', teksti:[ { rivi:'<span style="color:#B0CB40;font-weight:700">ei anna hänelle mitään kannettavaa.</span>', viive: 1800 } ], puoli:'keski', pysty:'yla' /* 7.12.2026 (Jarno): keski -> ylös */, savy:'valko', koko: 8,
    muistiinpanot:"► \"Käytä vähemmän tekoälyä\" kertoo hänelle, mitä lopettaa. Se ei anna hänelle mitään kannettavaa." },

    // ===== 2. VÄLIKAPPALE – MITEN TEKOÄLY TOIMII VAIKUTTAJANA: kysy miksi, katso kauempaa, etsi toista tapaa =====
    { x: 1450, /* 7.12.2026 (Jarno, runko): -600 -> 1450, Huoli = välittämistä: TF 36:n jälkeen (vrt. TF 39); 7.12.2026 rakenneauditointi (Jarno): mukaan ennen Kysy miksi */ otsikko:'Huoli = välittämistä.', puoli:'keski', pysty:'keski', savy:'kelta', koko: 8, kortti:true, muistiinpanot:"► Hänen kysymyksensä ei ollut vedestä. Se oli huolta maailmasta, johon he kasvavat.\n► Huoli ei ole ongelma. Huoli on välittämistä." },   // OULU (TF 39)
    { x: 2050, /* 7.12.2026 (Jarno, runko): 12992 -> 2800, välikappale: kysy miksi */ sivulaatikko: { teksti: 'Miksi algoritmi tarjoaa minulle juuri tätä? Haluaako se herättää vihaa, riittämättömyyttä vai pelkoa?' }, /* 11.11.2026 (Jarno): konkretia oikeaan laitaan, ei lähdettä */ tytto: true, tyttoAnimaatio: 'confused', /* 10.11.2026 (Jarno): tyttö + Mikael 74–79 */ /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 11010 -> 12992 */ otsikko:'Kysy miksi.', teksti:[ { rivi:'Kysy takaisin: miksi kysyt?', viive: 1500 } ], muistiinpanot:'Älä vastaa luvulla. En koskaan kysynyt häneltä, miksi hän kysyi.\n► Syötteestä (Musta laatikko): "Miksi algoritmi tarjoaa minulle juuri tätä sisältöä? Pyrkiikö se herättämään minussa vihaa, riittämättömyyttä vai pelkoa?" Pysähdy nopean selailun äärelle – hidas, kriittinen ajattelu.', puoli:'keski', savy:'kelta', koko: 8, kortti:true },   // OULU 9.11.2026 (TF 38)
    { x: 2250, /* 7.12.2026 (Jarno, runko): 12994 -> 3000, välikappale: katso kauempaa */ sivulaatikko: { teksti: 'Tutkikaa yhdessä, miksi puhelin suosittelee juuri tätä.' }, /* 11.11.2026 (Jarno): konkretia oikeaan laitaan, ei lähdettä */ tytto: true, tyttoAnimaatio: 'jump', /* 10.11.2026 (Jarno): tyttö + Mikael 74–79 */ /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 11020 -> 12994 */ otsikko:'Katso kauempaa.', teksti:[ { rivi:'Katsokaa yhdessä: mitä varten, kuka maksaa, kuka päättää?', viive: 1500 } ], muistiinpanot:'Syöte, datakeskus, alusta.\n► Musta laatikko: avaa algoritmin konepelti – data → algoritmi → lopputulos. Algoritmi ei ole taikuutta eikä puolueeton totuus, vaan koodia ja tilastoja. Tutkikaa yhdessä, miksi puhelin suosittelee juuri tätä videota. Kun erehtyväisyys nähdään omin silmin (muffinssi ja chihuahua), auktoriteetti murenee.', puoli:'keski', savy:'kelta', koko: 8, kortti:true },   // OULU 9.11.2026 (TF 41)
    { x: 2450, /* 7.12.2026 (Jarno, runko): 12996 -> 3200, välikappale: etsi toista tapaa */ sivulaatikko: { teksti: 'Laajentakaa turvakuplia tietoisesti.' }, /* 11.11.2026 (Jarno): konkretia oikeaan laitaan, ei lähdettä */ tytto: true, tyttoAnimaatio: 'backflip', /* 10.11.2026 (Jarno): tyttö + Mikael 74–79 */ /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 11030 -> 12996 */ otsikko:'Etsi toista tapaa.', /* 10.11.2026 (Jarno): ent. 'Pyydä toista tapaa.' */ teksti:[ { rivi:'Kouluttakaa syötettä yhdessä: ohittakaa ahdistava, hakekaa merkityksellistä.', viive: 1500 } ], muistiinpanot:'► Palaa sivuun "Miten koulutat oman algoritmisi?".\n► Musta laatikko: harjoitelkaa algoritmin tietoista kouluttamista – ahdistavan ja haitallisen sisällön nopeaa ohittamista, itselle merkityksellisten aiheiden hakemista ja omien turvakuplien tietoista laajentamista. Laitteen sulkeminen ja aito kasvokkainen kohtaaminen ovat edelleen voimakkain tapa katkaista algoritmin valta.\n► "En tiedä" ei ole keskustelun loppu, vaan alku.', /* 10.11.2026 (Jarno: A): toinen tapa = syötteen kouluttaminen (kirja), ei enää TF:n valtuustokysymys */ puoli:'keski', savy:'kelta', koko: 8, kortti:true },   // OULU 9.11.2026 (TF 47 + 51)
    // PUURO 7.12.2026 (Jarno: "siirrä"): Pohja x 7065 Slopaganda, kansalaistaidon perään
    { x: 2550, /* 7.12.2026 (Jarno: "järjestä"): 7065 -> 6545 -> 2700 -> 3300, kolmen kassin jälkeen ennen Mikkiä */ otsikko:'Slopaganda', /* 7.12.2026 (Jarno): pitkä määritelmä pois ruudulta muistiinpanoihin, kortti näkyvyyden takia */ kortti:true, lahde:'Oxfordin vuoden sana 2026, Oxford University Press', lahdeKoko: 4, muistiinpanot:'► Oxfordin vuoden sana 2026.\n► Määritelmä: heikkolaatuista propagandaa, joka on tuotettu generatiivisella tekoälyllä ja levitetty laajasti verkossa, erityisesti sosiaalisessa mediassa.\n► Slop eli tekoälyn tuottama heikkolaatuinen materiaali + propaganda.\n► Sanan käyttö kasvoi vuodessa 1 300 prosenttia.\n► Tekoäly tekee sisältöä paljon, nopeasti ja halvalla, reagoi tapahtumiin reaaliajassa ja kohdistaa viestit tarkasti rajatuille yleisöille.\n► Vaikuttaa, vaikka olisi selvästi väärennetty: monimutkainen asia yksinkertaiseksi viestiksi, joka herättää tunteen.\n► Vuoden 2016 sana oli post-truth, totuudenjälkeinen. Kymmenen vuotta myöhemmin faktat hukkuvat tekoälyn tuottaman materiaalin tulvaan.\n(corp.oup.com, Oxford Word of the Year 2026)', puoli:'vasen', savy:'kelta', koko: 6, slopaganda: true, kreditit:'"Pixel Art Castle background" by Eder Muniz (edermunizz.itch.io). Mies ja nainen: Georg Strauch, Genealogy of the Derrer Family (Nürnberg, Ms. Ludwig XIII 12), J. Paul Getty Museum, CC0.', },

    // ===== 3. ILMIÖ, MISSÄ MENNÄÄN – MIKKI =====
    { x: 3150, otsikko:'', teksti:'', muistiinpanot:'Disneyn Fantasia. Mikki yrittää taikuudella helpottaa työtään, ja luudat monistuvat hallitsemattomasti.\nOlemme kaikki oppipoikia samassa kokeilussa. Mikki erehtyi ja oppi. Mutta joku osasi pysäyttää luudat. Tänään se joku olette te.', puoli:'vasen', savy:'kelta', tulva: true, /* vanha: vesi: 50 - korvattu 2.10.2026 esitys-2d-tulva.js:llä */ kortti:true, hahmoAnimaatio:'Idle_Alert', },
    // PUURO 7.12.2026: Pohja x 5040 – deepfake-ketju (päätetty 23.11.)
    { x: 3750, /* 7.12.2026 (Jarno): Musk pysyy */ otsikko:'Elon Muskin tekoälybotti riisuu', koko: 8, puoli:'oikea', savy:'kelta', kortti:true, vastuu: 0, },
    // PUURO 7.12.2026: Pohja x 5042 – deepfake-ketju (päätetty 23.11.)
    { x: 3752, /* 7.12.2026 (Jarno): montaasi jää */ vastuu: 1, },
    // PUURO 7.12.2026: Pohja x 5043 – deepfake-ketju (päätetty 23.11.)
    { x: 3753, /* 7.12.2026 (Jarno): montaasi jää */ vastuu: 2, },
    // PUURO 7.12.2026: Pohja x 5044 – deepfake-ketju (päätetty 23.11.)
    { x: 3754, /* 7.12.2026 (Jarno): montaasi jää */ vastuu: 3, },
    // PUURO 7.12.2026: Pohja x 5045 – deepfake-ketju (päätetty 23.11.)
    { x: 3755, /* 7.12.2026 (Jarno): montaasi jää */ vastuu: 4, },
    // PUURO 7.12.2026: Pohja x 5046 – deepfake-ketju (päätetty 23.11.)
    { x: 3756, /* 7.12.2026 (Jarno): montaasi jää */ vastuu: 5, },
    // PUURO 7.12.2026: Pohja x 5047 – deepfake-ketju (päätetty 23.11.)
    { x: 3757, /* 7.12.2026 (Jarno): montaasi jää */ vastuu: 6, },

    // ===== 4. POLIITTINEN KENTTÄ – TEKNO-OLIGARKIT (Joensuun laaja versio, Thiel) =====
    { x: 6000, aiAani: true, /* AI Act art. 50 (Jarno 7.12.2026) */ muistiinpanot:'(Ääni soi. Anna sen soida ensin.)\nKatsokaa omaa aamuanne. Ensin puhelin, sitten Instagram, WhatsApp-ryhmä, uutiset somesta. Palvelut, joita käytämme joka päivä ja joihin olemme rakastuneet. Ilman niitä emme enää osaa olla.\nNe omistaa muutama mies. Zuckerbergillä on Facebook, Instagram ja WhatsApp. Muskilla X ja satelliitit. Bezosilla pilvi, jossa suuri osa netin palveluista pyörii. Ennen oligarkki omisti öljyn. Nyt hän omistaa paikat, joissa elämme: puhumme, rakastamme ja riitelemme.\nSitran Tiina Härkönen sanoo, että tämä antaa alustoille demokratian avaimet, sillä julkiset keskustelut käydään kaupallisissa alustoissa.\nEt kuluta palvelua, se kuluttaa sinua. Pukit kaalimaan vartijoina.\nHe päättävät, mihin suuntaan meitä ohjataan.', otsikko:'Tekno-oligarkit', puoli:'keski', savy:'valko', koko: 9, hahmoAnimaatio:'Sneak', oligarkit: true, },
    // SILTA oligarkeista valtaan (7.10.2026, kirja s. 125, 137, 138). Patsaat (Bezos+pilvi, Zuckerberg+puhelin, Tencent-pingviini+peli) tulossa Jarnon Gemini-kuvista.
    { x: 6075, otsikko:'He päättävät, mitä sinä näet.', teksti:'<span style="color:#B0CB40">Ja mitä et näe.</span>', muistiinpanot:'Alustat päättävät, mitä näemme. Ja erityisesti sen, mitä emme näe.\nKysy: Huomaisitko, jos kuvasi saisi vain kaksikymmentä tykkäystä? Poiston huomaa heti. Hiljaista piilottamista ei. (Laura Savolainen)\nEi salaliittoa, vaan rahaa. Järjestelmän valta perustuu sen huomaamattomuuteen. (Neil Lawrence)\nBezos: reilu neljännes netin pilvipalveluista pyörii Amazonin koneilla.\nTikTok: kiinalainen ByteDance.\nBrawl Stars: Supercellin omistaa enimmäkseen kiinalainen Tencent. Supercellin mukaan Tencent ei näe pelaajien tietoja. Yhdysvallat tutkii asiaa silti.', puoli:'keski', savy:'valko', koko: 7, kortti:true, oligarkit:'taivas', },
    // 4.11.2026 (Jarno): "= RAHAA" Lappeenrannasta (Joensuun versio)
    { x: 6300, valta: true, otsikko:'<span class="tdv tdv-1">TIETO</span> = <span class="tdv tdv-2" style="color:#B0CB40">DATA</span> = <span class="tdv tdv-3">VALTA</span> = <span class="tdv tdv-4" style="color:#B0CB40">RAHAA</span>', muistiinpanot:'Sosiaalisen median palvelut saavat rahaa mainoksista. Siksi ne näyttävät sisältöä, joka pitää sinut palvelussa mahdollisimman pitkään. Tieto sinusta on rahaa: siksi sovellus on ilmainen.\n---\nTieto on aina ollut valtaa. Kirjasto, arkisto, sanomalehti. Nyt tieto on dataa, ja data on niillä, jotka omistavat alustat. Katsokaa ilmalaivaa: se ei lue kirjoja, se imee ne.\n(Oma päätelmä, sano tai jätä:) Sama sitouttaminen pyörittää myös datakeskuksia.', puoli:'keski', savy:'puna', kortti:true, koko: 6,  },
    // PUURO 7.12.2026: Joensuu x 7895 – sormus
    { x: 6605, sormus: true, hahmoAnimaatio:'Sneak', muistiinpanot:'► Näiden teknologiayhtiöiden toiminta on vähän Mordorin touhua.\n► (Lue jae.)', },
    // PUURO 7.12.2026: Joensuu x 7440 – algoritmi vetää eri suuntiin – oligarkkien loppuun siltana tunteisiin (Clauden ehdotus)
    { x: 6660, /* Joensuu 7440 */ otsikko:'Tekoälyn vaara on tulevaisuuden robotti?', teksti:'Tekoälyn algoritmi vetää sinua yhteen suuntaan ja kaveriasi toiseen.', puoli:'oikea', savy:'kelta', koko: 7, lahdeKoko: 4, kortti:true, manipulointi: true, },

    // ===== 5. TEKOÄLY JA TUNTEET – ELIAS – MUTTA =====
    // 7.10.2026 Jarno: vanha otsikko 'Näkymättömät algoritmit tunteidemme takana' ei kertonut mitään -> perusperiaate kirjasta s. 89
    { x: 6900, otsikko:'Tunne tavoittaa meidät ennen kuin ymmärrys.', teksti:'Pysähdymme videon ääreen, koska jokin siinä ärsyttää, ilahduttaa tai puhuttelee.', muistiinpanot:'Kirja s. 89.', puoli:'keski', savy:'kelta', kortti:true, hahmoAnimaatio:'Sneak', tunnevalo: true, peukaloselaus: true, myrsky: true, /* 7.12.2026 (Jarno): myrsky 8340:stä taustalle */ },   // 10.11.2026 Oulu (Jarno: B) peukalo ja kortit; 28.10.2026: kaksi valoa kilpaa (esitys-2d-tunnevalo.js)
    { x: 7060, muistiinpanot:'Tuomioselailu. Peukalo liikkuu, vaikka mieli sanoo lopeta. Tutkija Laura Savolaisen mukaan juuri henkisesti kuormittuneet eivät jaksa muuttaa asetuksiaan. Ne, jotka tarvitsisivat suojaa eniten, saavat sitä vähiten.', otsikko:'<span class="doom-tuli">Doom scrolling</span>', puoli:'vasen', savy:'kelta', kortti:true, hahmoAnimaatio:'Idle_Alert', doom: true, },
    { x: 7200, otsikko:'Koneellista sokeria', kortti:true, muistiinpanot:'Ilmiö muistuttaa prosessoitua ruokaa: elintarviketeollisuus on havainnut, että lisäämällä maissisiirappia tai suolaa ruokiin ihmiset kuluttavat niitä enemmän. – Cambridgen yliopiston professori Neil Lawrence.', puoli:'keski', savy:'kelta', koko: 6, hahmoAnimaatio:'Bark', sokeri: true, },
    { x: 7209, muistiinpanot:'Elias on keksitty poika. Loin hänelle TikTok-tilin: nimimerkki, ikä, sukupuoli ja tekoälyllä tehty selfie. Elias ei klikkaa, ei hae, ei kommentoi. Hän vain selaa. Ensimmäisten minuuttien aikana algoritmi imaisee hänet maskuliinisuuden kaninkoloon. Yli puolet ensimmäisen tunnin videoista pyörii sukupuolen ympärillä. Red pill, sigma, alpha.', otsikko:'Elias, 14 v.', kaninkolo: { odota: true, koko: 1.5 }, /* 10.11.2026 (Jarno): isompi Pupu odottaa, hyppää koloon kun siirrytään 8509:lle */ puoli:'vasen', savy:'kelta', kortti:true, hahmoAnimaatio:'Sit', },
    { x: 7219, muistiinpanot:'Kukaan ei valinnut tätä. Ei Elias, eikä kukaan koodari. Algoritmi huomasi, että provosoiva video kerää reaktioita, ja reaktio on sille sama kuin suosio. Kun ChatGPT luokitteli Eliaksen videot, kolmannes oli maskuliinisuutta ja neljännes naisvihaa.\nEU:n lakiehdotus nimeää saman: kaninkolovaikutus, suodatinkupla, riippuvuutta aiheuttava suunnittelu – automaattinen toisto, loputon vieritys, ilmoitukset, jotka vaikeuttavat lopettamista.\n► Hyvääkin tuli. Mutta se vilahti hetken, ja syöte palasi takaisin.\n► Vaaleat ruudut: vastapuhetta 11 % (naisten oikeudet, vastaduetot, "rikos ei ole koskaan uhrin syy") ja kiitollisuutta ja mielenterveyttä 5 %. Yhteensä 16 %.\n► Tummat: maskuliinisuus 34 % ja naisviha 24 %, yhteensä 58 %.\n► Vastaduetto tuli aina toisena. Loukkaus ehti ensin.\n► (Eliaksen syöte, 122 klippiä, viikko 29.4.–5.5.2025, ChatGPT:n luokittelu.)', otsikko:'', puoli:'vasen', savy:'kelta', kaikukammio: true },   // Elias selaa, mano.png-ruudut nousevat puhelimesta riviin (esitys-2d-kupla.js)
    { x: 7350, otsikko:'Mutta…', muistiinpanot:'' /* 10.11.2026 (Jarno): tyhjennetty */, puoli:'keski', savy:'valko', koko: 10, },
    { x: 7500, aiAani: 'Niina Junttilan sanat, ääni on tuotettu tekoälyllä.', /* AI Act art. 50 (Jarno 7.12.2026) */ muistiinpanot:'► Niina Junttila, yksinäisyystutkija.\n► Kirjassani hän sanoo myös: parhaat ystävät ajattelevat ihan eri tavalla kuin minä.\n► Samanlaisten kuplassa on kuin puhuisi peilille tai tekoälylle. Se on aina samaa mieltä. (kirja s. 97)', teksti:'"Ajatellaan helposti, että sosiaalinen media on paha ja maailma olisi parempi ilman älypuhelimia. Mutta älypuhelimet ovat vain laitteita. Olisi luovuttamista ajatella, että kaikki ongelmat katoaisivat ilman internetiä."', lahde:'Niina Junttila, professori, yksinäisyystutkija', puoli:'oikea', savy:'kelta', koko: 7, lahdeKoko: 4, kortti:true, hahmoAnimaatio:'Sit', },
    { x: 7650, otsikko:'Algoritmit luovat myös turvaa', muistiinpanot:'Algoritmien muodostamat kuplat voivat toimia turvallisina vertaistuen tiloina ja tukea identiteetin rakentumista.\n► Algoritmit voivat myös tuoda ihmiset yhteen ja mahdollistaa Fridays for Future -mielenosoitukset.', koko: 6, puoli:'keski', savy:'kelta', kupla: true, kilpi: true, fffKupla: true, kortti: true, hahmoAnimaatio:'Jump', },   // Joensuusta 4.11.2026 (Jarno): fffKupla = Fridays for Future -videokupla oikealla
    // Algoritmin kouluttaminen + kissat->laamat (Jämsästä 8.10.2026, Jarno: lisää myös Pohjaan)
    { x: 7875, /* 7.12.2026 (Jarno): jää */ otsikko:'Miten koulutat oman algoritmisi?', koko: 5, teksti:[ { rivi:'Katso pitkään positiivista sisältöä.' }, { rivi:'Ohita negatiivinen sisältö.', viive: 2000 }, { rivi:'Seuraa tietynlaisia tekijöitä.', viive: 2000 }, { rivi:'<span style="color:#B0CB40">Toista tarpeeksi: vasta kymmenien toistojen jälkeen algoritmi alkaa uskoa sinua.</span>', viive: 2000 } ], muistiinpanot:'50–100 laamavideota vastapainoksi.\nEhkä teistä tulee algorithm curious -sukupolvi, joka kouluttaa algoritminsa itse (kirja s. 166).', puoli:'oikea', savy:'kelta', kortti:true, laamat: true, },
    { x: 7950, /* 7.12.2026 (Jarno): jää */ muistiinpanot:'Seitsemäntoista-vuotias nuori sanoo näin. Keskellä yötä ei soiteta kenellekään. Kone vastaa. Se ei ymmärrä, mutta se osaa näyttää siltä. Ja nuori itse sanoo: joskus sekin voi riittää. Kuka on hereillä silloin, kun kone ei riitä?', teksti:'"Tekoäly ei voi aidosti ymmärtää tunteita, mutta se osaa käyttäytyä kuin ymmärtäisi. Joskus sekin voi riittää."', lahde:'17-vuotias nuori', puoli:'vasen', savy:'kelta', koko: 7, lahdeKoko: 4, kortti:true, hahmoAnimaatio:'Sit', empatia: true, },

    // ===== 6. GENERATIIVISEN TEKOÄLYN HYÖTY =====
    { x: 7965, otsikko:'Joka viides kertoo joskus koneelle sen, mitä ei halua kertoa ihmiselle.', muistiinpanot:'► Sano: joka viides juttelee JOSKUS koneelle asioista, joita ei halua kertoa ihmiselle.\n► 7 % on eri väite, kaikista 11–17-vuotiaista (ei osa 22 %:sta): juttelee usein, koska ei ole ketään muuta. Noin joka neljästoista.\n22 % 11–17-vuotiaista juttelee tekoälyn kanssa joskus asioista, joista ei halua keskustella muiden ihmisten kanssa. (Itla & Digirauha 2026, s. 18)\nTausta: E2 Tutkimus, kerätty 14.–29.9.2026, valtakunnallisesti edustava. Alakoulu 16 %, toinen aste 26 %.', teksti:[ { rivi:'Ja 7 % juttelee usein, koska ei ole ketään muuta.', viive: 1500 } ], lahde:'Itla & Digirauha: Kysely lapsille ja nuorille tekoälyn käytöstä 2026 · 11–17 v., N = 1 067', lahdeKoko: 3, puoli:'keski', savy:'kelta', koko: 6, kortti:true },   // OULU 9.11.2026 (kysely A2)   // 9.11.2026 ilta (Jarno: "mene noilla"): selittävä rivi
    // PALAUTETTU 9.11.2026 ilta (Jarno: "10470 takaisin!!!") – Pohjan paikka, ennen chihuahuaa
    { x: 8010, /* 7.12.2026 (Jarno, runko): 10470 -> 9300, Kaneli hyötyjaksoon 9255:n jälkeen */ teksti:'"Tekoäly poistaa esteitä ja tuo minut samalle tasolle muiden kanssa."', lahde:'Lukivaikeuden kanssa elävä Kaneli', koko: 8, lahdeKoko: 4, kortti:true, muistiinpanot:'Tekoälyavusteiset työkalut voivat tukea erilaisia oppijoita ja luoda harjoitteluympäristöjä tunteiden ilmaisulle ja viestintätaidoille.', puoli:'oikea', savy:'kelta', hahmoAnimaatio:'Idle_Alert', paperinauha: true, },

    // ===== 7. AIVOJEN LOPPU – SUODATETTU ELÄMÄ – TAMAGOTCHI – ALGORITMINEN LUKUTAITO – SAMA KONE – HITAUS – KASVATTAJAT =====
    // PALAUTETTU 9.11.2026 (Jarno): "vain aivot" – oppiminen, kun tekoäly tekee valmiin
    { x: 8550, otsikko:'Aivojen loppu vai uusi alku?', muistiinpanot:'Jos ulkoistamme ajattelun koneelle, lihas alkaa rappeutua (kognitiivinen velka).\nMIT: 1. ryhmä ChatGPT, 2. hakukone, 3. ilman apuvälineitä. Tekoälyä käyttäneiden aivotoiminta oli passiivisempaa, alueiden välinen viestintä väheni, muisti heikompi.\nSANO ÄÄNEEN: ei vielä vertaisarvioitu, 54 henkeä.', puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Howl', aivot: true, },
    // PALAUTETTU 9.11.2026 (Jarno): "vain aivot" – oppiminen, kun tekoäly tekee valmiin
    { x: 8551, otsikko:'Aivojen loppu vai uusi alku?', muistiinpanot:'Tämä on yksi tutkimus. Itse huomaan, kun käytän tekoälyä aktiivisesti: tulee brain fry, aivot käristyy.', puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Howl', aivot: 'kari', },   // klikkaus: ChatGPT-aivot punaisiksi + savu, ks. esitys-2d-aivot.js
    { x: 9000, muistiinpanot:'► George R. R. Martin. (kirja s. 172)', otsikko:'"Lukija elää tuhat elämää ennen kuolemaansa. Joka ei koskaan lue, elää vain yhden."', lahde:'George R. R. Martin, Lohikäärmetanssi', puoli:'keski', pysty: 'keski', savy:'vihrea', kortti:true, lohikaarme: true, /* syöksy + kirjan sivut, esitys-2d-lohikaarme.js */ koko: 6, lahdeKoko: 4, hahmoAnimaatio:'Idle_Alert', }, 
    // PALAUTETTU 9.11.2026 ilta (Jarno: "Kyllä, 10290:n perään") – Pohjan paikka, 10290:n pari
    { x: 9109, muistiinpanot:'► Oma jatkoni Martinille.\n► Tiivistelmässä joku toinen on lukenut puolestasi.', otsikko:'"Joka ei koskaan lue koko tekstiä, vaan antaa tekoälyn tiivistää ja oikaista lukemisen, elää vain suodatetun elämän."', teksti: '', lahde:'', puoli:'keski', pysty: 'keski', savy:'kelta', kortti:true, koko: 4, lahdeKoko: 4, hahmoAnimaatio:'Sit', }, 
    { x: 9490, /* 7.12.2026 ilta (Jarno): Tamagotchi algoritmisen lukutaidon jälkeen, merkityksellinen tekeminen -> murros; 9160 -> 9490 */ /* 7.12.2026 (Jarno, runko): 12200 -> 10450, tamagotchi suodatetun elämän (10399) jälkeen */   // 9.11.2026 ilta (Jarno: "ei hyppyjä"): 10990 -> 12200
    
    otsikko: 'Antaisitko tamagotchisi tekoälylle?', 
    // 9.11.2026 (Jarno): Oulu – vain otsikko, rivit muistiinpanoissa
    muistiinpanot: 'Jos tekoäly pelaa puolestasi tai hoitaa lemmikkiäsi, koko tekemisen pointti katoaa. Sama pätee työhön. Tekoäly on erinomainen työkalu niihin tehtäviin, joista haluamme päästä eroon. Mutta se on huono asioissa, jotka antavat elämälle ja työlle tarkoituksen. Tekoälyn lupaus on ajan säästäminen, mutta ihmiset eivät halua vain tyhjää vapaa-aikaa – me haluamme merkityksellistä tekemistä ja aitoja kohtaamisia.', 
    puoli: 'oikea', 
    savy: 'kelta', 
    koko: 5,
    kortti: true,
    tamagotchi: true,
    hahmoAnimaatio: 'Jump'
    },
    // 7.10.2026 Jarno: pääpointti otsikoksi (vanha: 'Luku- ja kirjoitustaidon ydin on kyky jäsentää ajatuksia ja esittää ne' / 'Juuri nämä taidot ovat tekoälyn käytön kivijalka')
    { x: 9160, /* 7.12.2026 ilta (Jarno): lukutaito heti suodatetun elämän jälkeen, ennen Tamagotchia; 9490 -> 9160 */ /* 10.11.2026 (Jarno): osion VII loppuun KITT:n jälkeen, x 10140 -> 10780 */ koodilohikaarme: true, /* 10.11.2026 (Jarno): Matrix-koodi, jonka taivaan lohikäärme imee */ otsikko:'Tarvitsemme algoritmista lukutaitoa.', /* 10.11.2026 (Jarno: A, mutta "en tiedä onko se enää uusi"): kirjan s. 160–161 "tarvitsemme uudenlaisen taidon: algoritmisen lukutaidon" ilman sanaa uudenlainen. Vanha otsikko: 'Joka osaa lukea ja kirjoittaa, osaa myös käskyttää tekoälyä.' */ teksti:'Lukutaidoton on muiden tulkintojen varassa. Samoin algoritmeista tietämätön on riippuvainen muiden selityksistä.', /* 7.12.2026 (Jarno): lähde pois ruudulta, esitys perustuu kirjaan */ puoli:'oikea', savy:'kelta', koko:7, kortti:true, hahmoAnimaatio:'Sit', muistiinpanot:'Algoritminen lukutaito: uusi taito luku- ja kirjoitustaidon rinnalla. Siihen kuuluu ymmärrys siitä, miten tekoälyn mustassa laatikossa olemme passiivisen käytön kohteita. (Musta laatikko s. 160–161)\n"Algoritmien ymmärtäminen alkaa olla peruskansalaistaitovaatimus. Se on samanlainen asia kuin lukutaito tai kirjoitustaito aikoinaan." (Anna-Mari Wallenberg, s. 169)\nAiemmin ruudulla: Ajatusten jäsentäminen on tekoälyn käytön kivijalka.\nOma tarina: Minulla on tarinankertojan mieli. Luen paljon. Kirjoitan aika paljon. Ja silti mietin, mitä tekoäly tekee minulle. Mutta juuri näiden taitojen ansiosta olen oppinut käyttämään tekoälyä todella hyvin. Joka osaa tämän, saa tekoälystä esiin myös hauskoja asioita. (-> George R. R. Martin)', },   // 9.11.2026 ilta (Jarno: "kyllä"): sidottu algoritmiseen lukutaitoon, kirjan lause
    { x: 10090, otsikko:'Suurissa historiallisissa murroksissa tietyt inhimilliset ydintoiminnot säilyvät, mutta niiden muoto ja merkitys muuttuvat.', muistiinpanot:'Kun kirjapaino tuli, munkit lakkasivat kopioimasta, mutta lukeminen ei kadonnut. Kun puhelin tuli, kirjeet vähenivät, mutta kaipaus ei. Ihmisen ydin säilyy, muoto muuttuu. Te sen tiedätte.', puoli:'vasen', pysty:'yla', savy:'kelta', koko: 3, kortti:true, hahmoAnimaatio:'Sit', murros: true, },   // jättiläisnainen + T-800 kävelevät halki aikojen (esitys-2d-murros.js)
    { x: 10110, /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 9540 -> 12110 */ otsikko:'Sama kone. Uusi tehtävä.', tytto: true, muistiinpanot:'► Ensimmäisessä Terminaattorissa kone tulee tuhoamaan. Toisessa sama kone palaa suojelemaan lasta. Joku ohjelmoi sen uudelleen.\n► Tekoäly voi olla sama.', puoli:'keski', pysty:'yla', savy:'kelta', koko: 8 },   // OULU 9.11.2026 (TF 53)
    { x: 10140, /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 9550 -> 12140 */ otsikko:'Tekoäly voi tukea lähes 80:tä prosenttia kestävän kehityksen alatavoitteista (134/169)', teksti:'', muistiinpanot:'Tekoälyn positiiviset vaikutukset tavoitteisiin: Tekoäly voi tukea jopa 134:ää kestävän kehityksen tavoitteiden 169 alatavoitteesta (noin 79 %) Se toimii kiihdyttimenä erityisesti ympäristötavoitteissa, kuten puhtaan veden saannissa, kestävässä maataloudessa sekä Goal 13 -tavoitteessa (ilmastoteot)\nSama kone voi auttaa isoissa ilmasto-ongelmissa.', puoli:'vasen', savy:'kelta', kortti:true, agenda2030:true, hahmoAnimaatio:'Jump' },
    { x: 10540, otsikko:'Ihmisen supervoima verrattuna tekoälyyn?', muistiinpanot:'Kysymys, jätä ilmaan.\nMiten välttää kognitiivinen velka tekoälyä käyttäessä?', puoli:'keski', savy:'kelta', kortti:true, },
    { x: 10690, aiAani: true, /* AI Act art. 50 (Jarno 7.12.2026) */ otsikko:'HITAUS!', teksti:'', muistiinpanot:'Kone ajattelee miljoonakertaisesti nopeammin.\nInhimillisen ajattelun vastarinta.', puoli:'keski', savy:'kelta', koko: 10, hahmoAnimaatio:'Sit', hidasOtsikko: true, },   // kirjaimet valuvat laiskasti (esitys-2d-hidas.js)
    { x: 11290, /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 13810 -> 13700 */ zoom: 1.0, zoomKesto: 6, astronautit: true, /* 10.11.2026 (Jarno): TF:n zoom out + astronautit ja meteoriitit (esitys-2d-avaruus.js) */ /* 7.12.2026 (Jarno): Kasvattajat -> Nuorisotyöntekijät, kohderyhmä */ otsikko:'Nuorisotyöntekijät = sosiaalisia insinöörejä', muistiinpanot:'', /* 10.11.2026 (Jarno): muistiinpanot pois */ puoli:'keski', savy:'kelta', koko: 8, kortti:true },   // OULU 9.11.2026
    { x: 11330, muistiinpanot:'Johan Huizinga kirjoitti, että ihminen on leikkivä olento, Homo Ludens. Kulttuuri syntyy leikistä, ei tehokkuudesta. Lapset oppivat tekoälystä leikkimällä, aikuiset pelkäämällä. Varatkaa kuusi kuukautta leikkiaikaa. Ei tulostavoitteita. Kokeilkaa, mokatkaa, nauraa saa. Ja sopikaa jo nyt päivä, jolloin istutte alas ja kysytte: mikä tästä jäi meille? Mikä oli turhaa?', otsikko:'Homo Ludens', lahde:'Johan Huizinga' /* 7.12.2026: mobygratis-rivi pois (Jarno 23.11.: musiikki pois striimistä) */, puoli:'vasen', savy:'valko', hahmoAnimaatio:'Jump', },
    // POHJA: jos yleisölle on oma sivu, lisää tekstiin: <br><span style="color:#B0CB40; font-size:1.7em; font-weight:800;">csy.fi/xxx</span>
    { x: 11480, muistiinpanot:'Hän kysyi hinnasta. Ja sitten hän sanoi kiitos. Täällä sen saa sanoa: kiitos.\nKone voisi kirjoittaa tämän puheen sekunnissa. Se ei tiedä, miltä tuntuu seistä tässä teidän edessänne. Kiitos.', otsikko:'Kiitos!', teksti:'Jarno Alastalo · jarno@csy.fi', puoli:'vasen', savy:'valko', hahmoZ: 46, hahmoAnimaatio:'Sit',
    kreditit:'Taustat: Eder Muniz (CC-BY-4.0) · 3D-mallit: CatBYTE Studio, rifdanzz, SDC PERFORMANCE, Kurama.019, Rivvor Arts, by__Rx, alessio.langella, victory_mirosya (CC-BY-4.0), Lagst, Mesh2Motion · Pikselihahmot: Sorthen, poohcom1, ToffeeCraft, Gabry Pixel, SharkusMK, Devkidd, Sethey, Enmanuelle Ferreira' },   // 28.10.2026: kreditit pienellä kulmassa (Pohja/KREDITIT.md)
    // 28.10.2026 (Jarno): Tool Fairin loppusivu Kiitoksen jälkeen: valas + perhosparvi, ei QR:ää, ei tekstiä
    { x: 11540, perhosparvi: true,
    muistiinpanot:"► (Ei tekstiä – valas ui. Seiso, hymyile, anna taputtaa.)" },

    // =====================================================================
    // POISTETUT (Puuro 7.12.2026, Jarnon runko) – //-kommentteina, palautettavissa
    // =====================================================================
    // POIS 7.12.2026 (Jarno, rakenneauditointi): kansalaistaito sanoo saman kuin algoritminen lukutaito (10780)
//  { x: 1961, /* 7.12.2026 (Jarno, runko): 7140 -> 2600, välikappale: kansalaistaito */ muistiinpanot:'Ei tarvitse osata koodata. Tarvitsee osata kysyä: kuka tämän teki, kenen dataa tässä on ja kuka hyötyy? Kun lapset pyysivät tekoälyltä kuvaa pääministeristä, siinä oli vanha harmaa mies, ei Sanna Marinin kaltaista naista. Henriikka Vartiaisen tutkimuksessa neljäsluokkalaiset huomasivat sen itse. Se on kansalaistaito.', otsikko:'Tekoälyn perusperiaatteiden ja algoritmien ymmärtäminen on kansalaistaito', teksti:'', puoli:'vasen', savy:'kelta', kortti:true, koko:5, },
    // POIS 7.12.2026 (Jarno, läpikäynti): sama ajatus kuin 8190; myrsky-animaatio siirretty 8190:n taustalle
//  { x: 7050, pois: true, muistiinpanot:'Viha, pelko, häpeä. Tunteita herättävä sisältö pitää meidät ruudulla pidempään, ja algoritmi oppii sen nopeasti. Se ei ole paha. Se laskee. Me olemme ne pienet ihmiset pyörteessä, ja myrsky on rakennettu meistä itsestämme.', otsikko:'Tunteita herättävä sisältö saa meidät skrollaamaan ja viipymään alustalla pidempään.', puoli:'vasen', savy:'kelta', kortti:true, hahmoAnimaatio:'Rest_Pose', myrsky: true, },
    // POIS 7.12.2026 (Jarno, läpikäynti): Tekoäly ja tunteet -välikappale turha, jatkumo toimii ilman (Jarnon nro 58)
//  { x: 6750, otsikko:'Tekoäly ja tunteet', muistiinpanot:'' /* 10.11.2026 (Jarno): tyhjennetty */, puoli:'keski', savy:'valko', koko: 9, kortti: true, },
    // POIS 7.12.2026 (Jarno, läpikäynti): Jarnon nro 72
    // PUURO 7.12.2026: kirja s. 108 – hyöty (Clauden ehdotus, Jarno valitsee)
//  { x: 8040, pois: true, otsikko:'Ristiriitaisesti juuri tunteettomuutensa takia kone voi auttaa meitä paremmin ymmärtämään inhimillisiä tunteita.', teksti:[{ rivi:'<span style="color:#B0CB40;font-weight:700">Tekoäly voi tarjota harjoitusalustan, jossa epäonnistuminen ei johda sosiaaliseen hylkäämiseen, vaan uuteen yritykseen.</span>', viive: 2200 }], lahde:'Jarno Alastalo: Musta laatikko – Tekoälyttömyyden ajan alku, 2026, s. 108', lahdeKoko: 2, puoli:'keski', pysty:'yla', savy:'kelta', koko: 5, muistiinpanot:"► Kirjasta, s. 108 (erilaiset nuoret, neurokirjo)." },
    // POIS 7.12.2026 (Jarno, läpikäynti): Jarnon nro 73
    // PUURO 7.12.2026: kirja s. 107 – hyöty (Clauden ehdotus, Jarno valitsee)
//  { x: 8070, pois: true, otsikko:'Mielenterveyspalveluiden pitkät jonot saavat varsinkin nuoret hakemaan apua tekoälytyökaluilta, kuten ChatGPT:ltä.', teksti:[{ rivi:'<span style="color:#B0CB40;font-weight:700">Kone auttaa heitä jäsentämään kaoottisia ajatuksia ja hallitsemaan ylivoimaiselta tuntuvaa ahdistusta.</span>', viive: 2200 }], lahde:'Jarno Alastalo: Musta laatikko – Tekoälyttömyyden ajan alku, 2026, s. 107', lahdeKoko: 2, puoli:'keski', pysty:'yla', savy:'kelta', koko: 5, muistiinpanot:"► Kirjasta, s. 107." },
    // POIS 7.12.2026 (Jarno, läpikäynti): Jarnon nro 74
    // PUURO 7.12.2026: kirja s. 194 – hyöty (Clauden ehdotus, Jarno valitsee)
//  { x: 8100, pois: true, otsikko:'Tekoäly toimii työkaluna, joka vapauttaa kasvattajan aikaa merkitykselliseen vuorovaikutukseen.', lahde:'Jarno Alastalo: Musta laatikko – Tekoälyttömyyden ajan alku, 2026, s. 194', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'kelta', koko: 6, kortti: true, muistiinpanot:"► Kirjasta, s. 194." },
    // POIS 7.12.2026 (Jarno, läpikäynti): chihuahua, Jarnon nro 80
// PALAUTETTU 9.11.2026 (Jarno): "palauta" – tekoälylukutaito kuuluu kaikille
//  { 
//  x: 10591, pois: true, 
//  otsikko: 'Chihuahua vai mustikkamuffinssi?', 
    // teksti: 'Tekoälylukutaito kuuluu kaikille',   // POIS 10.11.2026 (Jarno): sama sanotaan sivulla 10780
//  muistiinpanot: 'Tekoälystä puhutaan usein niin monimutkaisesti, että ihmiset ulkoistavat ymmärryksen IT-osastolle. Mutta tekoälylukutaito on uusi kansalaistaito. Kun näet kuvan chihuahuasta ja muffinssista, ymmärrät heti tekoälyn ytimen ilman koodarintaustaa. Teidän ei tarvitse tietää miten algoritmi on koodattu, vaan mitä se osaa ja mitä ei. Jokainen asiantuntija on oman alansa tekoälyasiantuntija.', 
//  puoli: 'vasen', 
//  savy: 'kelta',
//  koko: 4, hahmoAnimaatio:'Jump', chihuahua: true,   // ruudut kääntyvät, sekoittuvat, tekoäly leimaa osan väärin (esitys-2d-chihuahua.js)
//  },
    // POIS 7.12.2026 (Jarno, läpikäynti): chihuahua-opettaja, Jarnon nro 81
    // Itseajava auto (Cybertruck) skannaa KITT-palkilla, opas hyppää alta pois (esitys-2d-kitt.js), 2.10.2026
    // PALAUTETTU 9.11.2026 (Jarno): "palauta" – opettaja ja pienet oppilaat
//  { x: 9330, pois: true, otsikko:'', puoli:'vasen', savy:'kelta', kitt: true, muistiinpanot:'Opettaja kertoi pienille oppilaille chihuahua–muffinssi-tutkimuksesta. He oivalsivat heti: jos kone ei erota koiraa muffinssista, miten itseajava auto erottaa ihmisen puusta?', },
    // POIS 7.12.2026 (Jarno, läpikäynti): Jarnon nro 88
//  { x: 10868, pois: true, otsikko:'Meidän tehtävämme ei ole kilpailla koneen nopeudessa, vaan hidastaa niin, että ehdimme olla ihmisiä.', muistiinpanot:'Opimme virheistä, kone ei.', puoli:'oikea', savy:'kelta', koko:6, hahmoZ: 44, hahmoAnimaatio:'Sit', kortti:true, },
    // POIS 7.12.2026 (Jarno, läpikäynti): Jarnon nro 89
//  { x: 10880, pois: true, tytto: true, /* 10.11.2026 (Jarno): tyttö + Mikael 74–79 */ otsikko:'Kone näkee klikkauksen. <span style="color:#E3C1A6">Te näette nuoren.</span>', muistiinpanot:'Kone tallentaa teot, ei aikomuksia eikä merkityksiä. (Hartley, Just for You 2026)\nTausta s. 289: järjestelmä tallentaa mitattavat teot, ei aikomuksia, pohdintoja tai merkityksiä. Siitä tulee kontekstiltaan ohut versio käyttäjästä.', puoli:'keski', savy:'kelta', koko: 7, kortti:true },   // OULU 9.11.2026   // 9.11.2026 ilta (Jarno: "mene noilla"): selittävä rivi
    // POIS 7.12.2026 (Jarno, läpikäynti): Ihmisen antama huomio, ei tarvita (Jarnon nro 90)
//  { x: 11052, aiAani: 'Neil Lawrencen sanat, ääni on tuotettu tekoälyllä.', /* AI Act art. 50 (Jarno 7.12.2026) */ /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 12240 -> 13300 */ teksti:'"Ihmisen antama huomio tulee olemaan niukka resurssi. Se tunne, jonka ihmisen antama huomio synnyttää, tulee olemaan nuorille yhtä tärkeää tulevaisuudessa kuin se on tänään."', lahde:'Neil Lawrence, Musta laatikko -kirjassa', koko: 7, lahdeKoko: 4, muistiinpanot:'Neil Lawrence sanoo, että ihmisen antama huomio tulee olemaan niukka resurssi. Kun kaikki muu on halpaa ja koneen tekemää, ihmisen aika on kallein asia. Te sen tiedätte.', puoli:'vasen', savy:'kelta', kortti:true, hahmoAnimaatio:'Sit',  murrosJatkuu: true, /* x:12090:n nainen + robotti kävelevät tässä vielä taustalla (esitys-2d-murros.js) */ },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 53 pois: Trump-kirje, aika
    // PUURO 7.12.2026: Joensuu x 7740 – Purku, 1 400 työntekijän kirje
//  { x: 6450, purku: true, otsikko:'', muistiinpanot:'Kesällä 1 400 tekoäly-yhtiöiden työntekijää allekirjoitti presidentti Donald Trumpin hallinnolle suunnatun kirjeen. Siinä vaaditaan hallintoa edistämään tekoälyn kehityksen kansainvälisiä rajoituksia. Allekirjoittajien mukaan on olemassa todellinen riski, että tekoäly karkaa ihmisen käsistä, mutta koska yksikään teknologiayhtiö ei halua ainoana toimijana lähteä hidastamaan omaa tuotekehitystään, tarvitaan kansainvälisiä sääntöjä.', puoli:'oikea', savy:'kelta', kortti:true, },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 54 pois: Trump-some, aika
    // PUURO 7.12.2026: Joensuu x 7760 – Purku
//  { x: 6470, otsikko:'', muistiinpanot:'', puoli:'keski', savy:'puna', kortti:true,  },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 55 pois: Thiel-nimet turhia, pelkkä sormus + Mordor riittää
    // PUURO 7.12.2026: Joensuu x 7890 – Palantir / Peter Thiel
//  { x: 6600, teksti:[
//  { rivi: 'Palantir' }, 
//  { rivi: 'Mithril' },
//  { rivi: 'Lembas' },
//  { rivi: 'Anduril' }, 
//  { rivi: 'Valar' }, 
//  { rivi: '<span style="color:#FF5562">Peter Thiel</span>' }, 
//  
//  ],   muistiinpanot:'Peter Thiel.', puoli:'oikea', savy:'vihrea', kortti: true, hahmoAnimaatio:'Bark', palantir: true, },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 15 pois: 1/5-sivu ei tuo merkitystä
//  { x: -1080, /* 7.12.2026 (Jarno, runko): -1075 -> -1080, 1/5-sivu montaasin tieltä */ pois: true, muistiinpanot:'► Loput: videot, kuvat, pelit, pilvi. Se maailma, jota algoritmi pyörittää.\n► Tausta: raportin "tekoäly" on kaikki tekoäly, myös hakukoneet, ääniavustajat ja suosittelut (UNU-INWEH 2026).', ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', otsikko:'<span style="color:#FF5562;font-weight:700">Tekoäly käyttää noin 1/5 datakeskusten sähköstä.</span>', teksti:[ { rivi:'Loput: videot, kuvat, pelit, pilvi.', viive: 1500 } ], lahde:'United Nations University (UNU-INWEH), 2026 · tekoäly ≈ 20 % datakeskusten sähköstä, 2025', lahdeKoko: 2, puoli:'keski', pysty:'keski', savy:'valko', koko: 7, },   // OULU (TF 44)   // 9.11.2026 ilta (Jarno: "mene noilla"): selittävä rivi
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 28 pois: Kiititkö tekoälyä?
    // PUURO 7.12.2026: Tool Fair x 2600 – TF 26, suomennettu 7.12.2026 (Joensuun sanat)
//  { x: -400, /* TF 2600 - 3000 */ lisaAnim: 'kiitos', otsikko:'Kiititkö tekoälyä?', teksti:[ { rivi:'<span style="color:#B0CB40;font-weight:700">Tunsitko pientä syyllisyyttä?</span>', viive: 2500 } ], puoli:'keski', pysty:'yla', savy:'kelta', koko: 6,
//  muistiinpanot:"► Kiititkö tekoälyä viime keskustelussasi?\n► Muistatko, mitä sanoin kiitoksesta ja sähköstä?\n► Tunsitko pientä syyllisyyttä? Minä tunsin. Niin tuntisi hänkin.\n► Kaksitoistavuotias, joka sanoo koneelle kiitos ja kävelee kotiin paha mieli." },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 29 pois: öljy-yhtiön työt
    // PUURO 7.12.2026: Tool Fair x 2650 – TF 27, suomennettu 7.12.2026 (PITKA-TEKSTI-LASKIN)
//  { x: -350, /* TF 2650 - 3000 */ otsikko:'Olisin tehnyt öljy-yhtiön työt.', puoli:'keski', pysty:'keski', savy:'kelta', koko: 8, tyttoAnimaatio: 'confused',
//  muistiinpanot:"► Jos olisin antanut nuo luvut hänelle, olisin tehnyt öljy-yhtiön työt.\n► (Tauko. Anna laskeutua.)" },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 40 pois: ei tuo mitään
//  { x: 1494, /* 7.12.2026 (Jarno, runko): -550 -> 1550, 17-v sitaatti Huolen perään */ pois: true, muistiinpanot:'► Näin kirjoitti 17-vuotias tyttö Itlan ja Digirauhan kyselyssä.\n► Sama huoli kuin Jämsän tytöllä.\n► Mutta hän puhuu generatiivisesta tekoälystä. Siitä, joka näkyy.', teksti:'"Generatiivisen tekoälyn olemassaolo on ylipäätänsä huono ja aiheuttaa ongelmia luonnolle, ihmiskunnalle ja tulevaisuudelle."', lahde:'17-vuotias tyttö · Itla & Digirauha: Kysely lapsille ja nuorille tekoälyn käytöstä 2026', puoli:'keski', savy:'kelta', koko: 8, lahdeKoko: 3, kortti:true },   // OULU (kysely A5)
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 45 pois: samat ajatukset menevät Mikki-sivulle
    // PALAUTETTU 9.11.2026 (Jarno): "Se on tärkein koko esityksessä!" (Google Maps → Mykola)
//  { x: 2935, pois: true, otsikko:'Tekoäly on ajattelun Google Maps', muistiinpanot:'On paljon näyttöä siitä, että tapamme ratkoa älyllisiä ongelmia juontuu tavastamme suunnistaa fyysisessä maailmassa.\n Eksymme välillä, opimme. Virheet ja oivallukset syntyvät usein omasta aktiivisesta oppimisesta.', puoli:'keski', koko: 8, savy:'kelta', reitti: true, },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 46 pois: samat ajatukset menevät Mikki-sivulle
 // Claude, voiko tähän tuoda animoidut autot? 
//  { x: 3042, pois: true, teksti:'"Annan tekoälyn tehdä läksyjä puolestani toisinaan, vaikka tiedän, että en opi niin tehokkaasti."', lahde:'24-vuotias Mykola', muistiinpanot:'Toinen puoli: 13-vuotias: "Olin huolestunut tulevasta kokeesta ja tekoäly auttoi minua rauhoittumaan ja valmistautumaan paremmin." (Itla & Digirauha 2026)', puoli:'vasen', savy:'kelta', koko: 7, lahdeKoko: 4, kortti:true, hahmoAnimaatio:'Sit', },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 48 pois
    // jäävuori: kolme tasoa paljastuvat peräkkäin + läpinäkyvä aalto nousee
    // (Jarnon idea 2.9.2026: "under surface is lot, we often see only
    // generative AI" - jäävuorivertaus, näkyvä huippu vs. piilossa oleva
    // massa). Muokkaa/lisää kohteita vapaasti - tämä on ehdotus.
    // 4.11.2026 (Jarno): Joensuun otsikot + elävä jäävuori (jaavuori2: vesi, jää, chattikupla / mainospuhelin / liikennevalot, esitys-2d-jaavuori2.js)
    // PALAUTETTU 9.11.2026 (Jarno): "kyse enemmän algoritmeista kuin generatiivisesta" – jäävuori
//  { x: 3256, /* 7.12.2026 (Jarno, runko): -150 -> 4300, jäävuori ilmiöön Mikin jälkeen */ pois: true, /* 10.11.2026 (Jarno: jäävuori heti 17-v sitaatin jälkeen): 840 -> -150 */ muistiinpanot:'► 78 % 11–17-vuotiaista käyttää tekoälyä, alakoululaisistakin 71 %, ja 94 % puhelimella. (Itla & Digirauha 2026)', savy:'kelta', hahmoAnimaatio:'Idle_Alert', koko: 7, jaavuori2: true,
//  jaavuori: { viive: 1500, tasot: [
//  { otsikko: 'Tekoäly, jolle juttelet', kohteet: ['ChatGPT','Claude','DeepSeek','Midjourney','Copilot','Gemini'] },
//  { otsikko: 'Tekoäly, joka valitsee, mitä näet', kohteet: ['TikTok','Instagram','YouTube','Netflix','uutiset','mainokset'] },
//  { otsikko: 'Tekoäly, jota et näe', kohteet: ['terveyspalvelut','liikennevalot','sääennustukset','energiankulutus'] }, 
//  ]}
//  },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 49 pois
//  { x: 3450, pois: true, otsikko:'Kaveri, stalkkeri vai huijari? – Mikä tekoäly oikeasti on?', /* 10.11.2026 (Jarno): otsikko, kelta ja kortti Joensuusta; vanha 'Mustan laatikon valta', valko */ muistiinpanot:'Auton konepellin saattoi ennen avata. Algoritmin konepeltiä ei. Näemme vastauksen ja päätöksen, mutta emme sitä, miten se syntyi. Ja kielellämme on iso merkitys: tapa, jolla puhumme tekoälystä, antaa sille enemmän valtaa kuin sillä todellisuudessa on.', puoli:'keski', savy:'kelta', koko: 8, kortti:true, mustaLaatikko: true, hahmoAnimaatio:'Idle_Alert', },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 50 pois
    // 10.11.2026 (Jarno): 'Mitä tekoäly oikeasti tekee?' -> ennustuskone + Lappeenrannan 0–10-chatti (L x:5203), mustan laatikon jälkeen; x 4290 -> 4850. Vanha rivi alla kommenttina.
//  { x: 3623, pois: true, otsikko:'Tekoäly on ennustuskone', teksti:[ { rivi:'Tekoäly arvaa <span style="color:#B0CB40">(usein oikein)</span>, mutta ei aina huomaa, milloin arvaa väärin.', viive: 1500 } ], muistiinpanot:'► Se vastaa melkein aina 7.\n► Kirjan s. 33 määritelmä: tekoäly poistaa päätöksenteon pullonkauloja ja tekee tilastollisia ennusteita. Se ei lisää viisautta, vain nopeutta.\n► Myös suosittelualgoritmi on ennustuskone: se ennustaa, mitä katsot seuraavaksi.', puoli:'keski', pysty:'yla', savy:'kelta', koko: 6, kortti:true, hahmoAnimaatio:'Sit', chattiKuvakeAi: 'kuvat/robot.png', chattiKuvakeSina: 'kuvat/jarno-avatar.png', chattiKoko: 1.8, chattiY: '66%', chattiViive: 1400, chatti: [ { kuka: 'sina', viesti: 'Arvaa satunnainen luku väliltä 0–10.' }, { kuka: 'ai', viesti: 'Arvaan 7.' } ] },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 51 pois (Ilves)
//  { x: 3690, /* 10.11.2026 (Jarno): ennustuskoneen perään, x 4455 -> 4950 */ pois: true, otsikko:'Ilves on Suomen kansalliseläin', muistiinpanot:'Näin Googlen tekoälyn yhteenveto väitti nuorelle. (Se on karhu.)\nVäärä tieto on nuorten yleisin tekoälyongelma. Silti 57 % luottaa tekoälyn tietoon. (Itla & Digirauha 2026: väärä tieto 58 % ongelmamaininnoista. Ne, jotka eivät käytä tekoälyä, ovat kriittisempiä.)\nAnna hänen kysyä. Tarkistakaa sitten yhdessä.\nKuvat (kysely A4, s. 24): "Minun on vaikea tunnistaa, milloin kuvat tai videot ovat tekoälyn tekemiä" – samaa mieltä alakoulussa 38 %, yläkoulussa 38 %, toisella asteella 21 %. Nuorimpien on vaikeinta – kasvattajan rooli suurin pienten kanssa.\n(Jarno 9.11.: ei varma – katsotaan kontekstissa.)', teksti:[ { rivi:'Googlen tekoälyn vastaus nuorelle. Silti <span style="color:#B0CB40">57 %</span> luottaa tekoälyn tietoon.', viive: 1500 }, ], lahde:'Itla & Digirauha 2026 · 11–17 v., N = 1 067 · nuoren avovastaus · s. 24', lahdeKoko: 3, puoli:'keski', savy:'kelta', koko: 7, kortti:true },   // OULU 9.11.2026 (kysely A3) + 10.11. A4 kuvien tunnistaminen (Jarno)   // 9.11.2026 ilta (Jarno: "mene noilla"): selittävä rivi
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 53 pois (sanoin sen aiemmin)
    // PUURO 7.12.2026: Pohja x 5041 – deepfake-ketju (päätetty 23.11.)
//  { x: 3751, pois: true, teksti:'"Kun puhutaan siitä, miten \'tekoäly teki jotain\', niin unohdamme, että todellisuudessa tekoäly on aina ihmisen luomaa."', lahde:'Laura Ruotsalainen, professori', kortti:true,  koko: 7, lahdeKoko: 4, muistiinpanot:'meidän kielellämme on iso merkitys – tapa, jolla puhumme tekoälystä, antaa sille enemmän valtaa kuin sillä todellisuudessa on.', puoli:'oikea', savy:'kelta', hahmoAnimaatio:'Sit', vastuu: 0, },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 60 pois
    // PUURO 7.12.2026: Joensuu x 6540 – vinoumat (erilaiset nuoret)
//  { x: 5250, pois: true, otsikko:'Tekoäly toimii kuten se on ohjelmoitu. Se heijastaa yhteiskuntamme vinoutunutta todellisuutta.', puoli:'oikea', savy:'kelta', },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 61 pois
    // PUURO 7.12.2026: Joensuu x 6843 – vinoumat (erilaiset nuoret)
//  { x: 5553, pois: true, otsikko:'Kun kysyt huonosti tekoälyltä, se vastaa myös huonosti.', teksti:'Keskustele ja kerro tarkkaan, mitä haluat.', muistiinpanot:'Esimerkki: Tee minulle kuva hoitajasta, joka on miespuolinen 60-vuotias punkkari, jonka erityisalaan kuuluvat röntgentyöt.', puoli:'oikea', savy:'kelta', kortti:true, },
    // POIS 7.12.2026 (Jarno, läpikäynti): sivu 62 pois (Pravda)
    // PUURO 7.12.2026: Joensuu x 6990 – Pravda (poliittinen kenttä)
//  { x: 5700, pois: true, teksti:'Venäjän tukema Pravda-verkosto julkaisi yli 3,6 miljoonaa propagandistista artikkelia vuonna 2024 tarkoituksenaan saastuttaa länsimaiset tekoälymallit disinformaatiolla.', kortti:true, muistiinpanot:'Moskovalainen Pravda-verkosto, noin 150 sivustoa. Ne eivät kirjoita ihmisille. Ne kirjoittavat koneille. Kun tarpeeksi moni sivu toistaa samaa valhetta, kielimalli oppii sen totuutena. NewsGuardin testissä kymmenen suurta chatbotia toisti verkoston väitteitä noin joka kolmannessa vastauksessa. Propagandaa ei tarvitse enää syöttää ihmiselle. Sen voi syöttää koneelle, joka syöttää sen meille.\nJa propaganda on halpaa. Oxfordin tutkijat testasivat GPT-4:n kirjoittamia poliittisia viestejä tuhansilla ihmisillä. Viestit toimivat: ne muuttivat mielipiteitä. Räätälöinti jokaiselle erikseen ei tuonut lisää tehoa. Kone ei vakuuta siksi, että se tuntee sinut, vaan koska se kirjoittaa hyvin. Ja pieni malli, jonka voi ajaa omalla läppärillä, vakuutti melkein yhtä hyvin kuin suurimmat. Cambridge Analytica tarvitsi miljoonien ihmisten profiilit. Nyt riittää läppäri ja kirjoittaja, joka ei väsy koskaan.\n(Hackenburg & Margetts, PNAS 2024; PNAS 2025.)', puoli:'keski', savy:'kelta', koko: 6, hahmoAnimaatio:'Sneak', propaganda: true, },

    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 150, /* 10.11.2026 (Jarno: otsikko jäävuoren jälkeen): -2850 -> 150 */ otsikko:'Tekoälyttömyyden aika – kasvattaja algoritmin ja lapsen välissä', muistiinpanot:'► Tekoälystä puhutaan nyt kahdelta laidalta.\n► Toisella se pelastaa kaiken, toisella tuhoaa kaiken.\n► Laidoilla on sama oletus: kone on se, joka toimii, ja ihminen se, jolle tapahtuu.\n► Tänään käännetään se toisin päin.', puoli:'vasen', savy:'kelta', koko: 7, pysty:'keski', puoli:'keski', hahmoAnimaatio:'Sit' },   // OULU TF-alku (TF 150)
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 240, otsikko:'Mitkä ovat piirteet, joita kone ei voi jäljitellä?', koko: 7, muistiinpanot:'► Oma pohdinta: mitä tekoäly tekee meille, pinnan alla ja sen päällä. Matkii tunteita somessa.\n► Demokritos: voiko ainetta jakaa loputtomiin? Atomos = jakamaton.\n► Mitä jää ihmiselle, kun kone vie rutiinit?', atomi: true, puoli:'oikea', savy:'kelta', hahmoAnimaatio:'Jump' },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 390, otsikko:'<span style="color:#B0CB40">Tekoälyttömyys</span>,', koko: 9, savy:'valko', teksti: '1. <span style="color:#FF5562">[usein kielteinen]</span> tila, jossa tekoälyn liiallinen käyttö heikentää ihmisen oppimis- ja ajattelukykyä.', muistiinpanot:'► Mitä tekoälyttömyys tarkoittaa?\n► “Tekoälyttömyys syntyy, kun ihmiset lopettavat omien aivojensa käyttämisen.”', koko: 6, puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Sit', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 405, muistiinpanot:'► Nämä ovat kaksi polkua. Kasvattajan rooli ratkaisee, kumpaan kallistutaan.', otsikko:'<span style="color:#B0CB40">Tekoälyttömyys</span>,', koko: 9, savy:'valko', teksti: '1. <span style="color:#FF5562">[usein kielteinen]</span> tila, jossa tekoälyn liiallinen käyttö heikentää ihmisen oppimis- ja ajattelukykyä. <br> <br> 2. <span style="color:#B0CB40">[myönteinen]</span>  kyky käyttää tekoälyä viisaasti säilyttäen inhimillinen harkinta ja itsenäinen ajattelu.', koko: 6, puoli:'vasen', savy:'kelta', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1290, muistiinpanot:'► Puhumme tekoälystä kuin jumalasta.\n► Kaikkitietävä. Se joko pelastaa tai tuhoaa.', otsikko:'Suuri mahtava tekoäly?', koko: 7,  puoli:'oikea', savy:'kelta', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1400, muistiinpanot:'► Elokuvissa tekoäly on Terminator: Skynet herää ja käynnistää ydinsodan.\n► Sama pelko kulkee nuorten puheissa. (kirja s. 20)', hahmoAnimaatio:'Bark' },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1588, muistiinpanot:'► 16-vuotias Crumble Snoop kirjassani.\n► Rokon basiliski: netissä kiertävä teoria. Tekoäly kerää kaiken tiedon ihmisistä ja päättää lopulta heidän kohtalostaan.\n► Siksi moni kiittää tekoälyä varmuuden vuoksi. (kirja s. 19)', otsikko:'<span style="color:#FF5562">"Tulevaisuudessa voi olla olemassa voimakas tekoäly, joka tuhoaa kaikki ihmiset, jotka eivät ole olleet mukana rakentamassa sitä."</span>', teksti:'Roko\'s Basilisk', lahde:'16-vuotias Crumble Snoop', puoli:'keski', savy:'valko', koko: 4, lahdeKoko: 4, kortti:true, },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1617, muistiinpanot:'► Mutta jos tekoäly on jumala, se ei ole harmaapartainen tyyppi pilven reunalla. Se on Loki.\n► Ovela muodonmuuttuja ja miellyttäjä. Ohjaa, mitä näemme ja kuulemme.\n► Se ei räjäytä ydinpommia. Se tekee pieniä päätöksiä: kuka saa lainan, mitä sisältöä näytetään ja milloin. (kirja s. 17 ja 43)' },   // 9.11.2026 ilta (Jarno): x 1365 -> 1825, Basiliskin jälkeen ilman taaksepäin hyppyä
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1646, muistiinpanot:'► Tämä on uutta.\n► Siksi kysymys ihmisen paikasta nousee taas.', otsikko:'Koskaan aikaisemmin <span style="color:#B0CB40">kone</span> ei ole sekä lukenut että jäljitellyt ihmismieltä näin hyvin', puoli:'keski', savy:'kelta', koko: 4, hahmoAnimaatio:'Idle_Alert', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1712, muistiinpanot:'Kirjapaino, televisio, kännykkä. Joka kerta kysyttiin samaa: mihin ihmistä enää tarvitaan? Joka kerta vastaus löytyi, mutta se ei ollut sama kuin ennen. Ja nyt hyllyllä herää peltirobotti.', otsikko:'Ihminen on joutunut suurten teknologisten murrosten aikana miettimään omaa rooliaan yhteiskunnassa.', puoli:'vasen', savy:'kelta', hahmoZ: -120, hahmoAnimaatio:'Sneak', murrokset: true },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1779, muistiinpanot:'► Ironista kyllä: kaikki, mitä tiedämme Sokrateesta, on säilynyt kirjoitettuna. (kirja s. 23)', teksti:'Sokrates varoitti, että kirjoitustaito voisi heikentää ihmisten muistia ja ymmärrystä.', lahde:'Sokrates, n. 470-399 eaa.', puoli:'keski', savy:'kelta', koko: 9, lahdeKoko: 4, hahmoAnimaatio:'Sit', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1974, teksti:'"Analyyttisellä koneella ei ole minkäänlaisia pyrkimyksiä luoda mitään uutta. Se voi tehdä kaiken, minkä osaamme käskeä sen suorittamaan. Sen tehtävänä on auttaa meitä hyödyntämään sitä, minkä jo tunnemme."', koko: 7, lahdeKoko: 4, muistiinpanot:'Sen tehtävä on auttaa hyödyntämään sitä minkä jo tunnemme. Tämä tekoälyn periaatteista, paitsi että Ada Lovelace sanoi näin 1800-luvulla.', puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Sit', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 1979, teksti:'"Analyyttisellä koneella ei ole minkäänlaisia pyrkimyksiä luoda mitään uutta. Se voi tehdä kaiken, minkä osaamme käskeä sen suorittamaan. Sen tehtävänä on auttaa meitä hyödyntämään sitä, minkä jo tunnemme."', lahde:'Ada Lovelace, 1815-1852', koko: 7, lahdeKoko: 4, muistiinpanot:'Sen tehtävä on auttaa hyödyntämään sitä minkä jo tunnemme. Tämä tekoälyn periaatteista, paitsi että Ada Lovelace sanoi näin 1800-luvulla.', puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Sit', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 3149, otsikko:'Tekoäly ei ole vain teknologia, vaan kulttuurinen ja moraalinen ilmiö.', muistiinpanot:'Tekoäly muokkaa myös tunteita, yhteisöjä ja käsitystä hyvästä elämästä.', puoli:'keski', savy:'kelta', koko: 8, kortti: true ,hahmoAnimaatio:'Sit', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 3825, otsikko:'Tekoäly on peili', teksti:'Se ei luo mitään itsenäisesti tyhjästä, vaan se on ihmiskunnan tuottaman tiedon ja toiminnan heijastuma ja kaiku<span style="color:#B0CB40"> (tekstit, kuvat, Suomi24, Reddit..)</span>', muistiinpanot:'Se toistaa olemassa olevaa, lainaten jo kertaalleen kerrottua, muokaten niistä uusia versioita.  Nykyiset tekoälymallit perustuvat ihmisen mielen toiminnan matkimiseen, erityisesti kielen ja tekstin analyysin avulla.', puoli:'vasen', savy:'kelta', koko: 6, kortti:true, peili: true, },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 4050, otsikko:'Kuka sinä olet algoritmin silmissä?', teksti:[ { rivi:'Kun avaat TikTokin, algoritmi alkaa kouluttaa itseään:' }, { rivi:'<span style="color:#B0CB40">mitä katsot</span>', viive: 1500 }, { rivi:'<span style="color:#B0CB40">mitä ohitat</span>', viive: 2800 }, { rivi:'<span style="color:#B0CB40">kuka olet</span>', viive: 2800 }, { rivi:'<span style="color:#B0CB40">mitä copy pastaat</span>', viive: 2800 }, { rivi:'<span style="color:#B0CB40">tunnistaa kaverisi videosta, vaikka hän ei ole TikTokissa</span>', viive: 4500 } ], /* 10.11.2026 (Jarno): lista + kaverivideo Joensuusta sellaisinaan */ muistiinpanot:'► Kielimalli peilaa meitä kaikkia. Syöte peilaa vain sinua.\nTikTok ei kysy, kuka olet. Se katsoo: mihin pysähdyt, minkä katsot loppuun, minkä ohitat. Ratkaisevaa ei ole se, mitä kirjoitat someen, vaan se, miten toimit siellä (kirja s. 128).\nEpäröintikin on dataa. Kauanko viivyt ennen kuin pyyhkäiset. (Hartley, Just for You 2026, s. 238–239: For You -sivu mittaa viipymisen, uudelleenkatselun ja pysäytykset. Algoritmi muokkaa makua.)', puoli:'vasen', savy:'kelta', tiktok: true, },   // 8.10.2026 syöte oppii sinut (esitys-2d-tiktok.js), ilman rivejä vaiheet ajastimella
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 4200, muistiinpanot:'Kun kone alkaa syödä omaa tuotostaan, aidosta ihmisestä tulee arvokkain raaka-aine. Se raaka-aine olemme me.', otsikko:'Digitaalinen jalanjälkemme on raaka-aine', teksti:'Se kertoo tarinan <span class="jj-sana jj-1">valinnoistamme</span>, <span class="jj-sana jj-2">toiveistamme</span> ja <span class="jj-sana jj-3">peloistamme</span>, muodostaen <span class="jj-sielu">digitaalisen sielun</span>.', koko: 7, puoli:'oikea', savy:'valko', jalanjalki:true, /* 2.10.2026: otsikko jaettu + sanat syttyvät (esitys-2d-jalanjalki.js). Vanha: otsikko koko lause, savy:'puna', kortti:true, datakupla:true */ hahmoAnimaatio:'Bark', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 4350, muistiinpanot:'► Kuka on lukenut TikTokin käyttöehdot?\n► Ehdoissa on 3 000–30 000 sanaa. Niiden ymmärtäminen vaatisi korkeakoulututkinnon.\n► Tiina Härkönen: koska ehtoja ei oikeasti voi lukea, ne eivät myöskään voi päteä. (kirja s. 65)', otsikko:'Hyväksyn ehdot', teksti:'', puoli:'keski', savy:'kelta', koko: 6, paperipino: { korkeusProsentti: 0.2,  pinot: [ { maara: 18000, yksikko: 'Microsoft' }, { maara: 31000, yksikko: 'TikTok' } ] }, hahmoAnimaatio:'Rest_Pose', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 10779, muistiinpanot:'Daniel Kahneman jakaa ajattelun kahteen. Nopea järjestelmä tietää heti, että ystävä hymyilee. Hidas järjestelmä joutuu ponnistelemaan, kun lasket päässä 20 kertaa 26. Tekoäly tekee hitaan työn silmänräpäyksessä. Mutta se ei epäile. Epäily on meidän työtämme.', vertailu: { otsikot:['Hidas ihminen','Nopea kone'], rivit:[
//  { vasen:'<span style="color:#FBFCE2">Hidas, harkitseva, reflektiivinen</span>', oikea:'<span style="color:#FBFCE2">Nopea, automaattinen, vaivaton</span>' },
//  { vasen:'<span style="color:#E3C1A6">Kysyy, epäilee, ymmärtää</span>', oikea:'<span style="color:#E3C1A6">Käsittelee dataa valonnopeudella</span>' },
//  { vasen:'<span style="color:#B0CB40">Tekee tilaa viisaudelle, ei vain tehokkuudelle</span>', oikea:'<span style="color:#B0CB40">Tuottaa vastauksia, mutta ei ymmärrystä</span>' },
//  ] }, puoli:'keski', savy:'kelta', koko: 6, kortti:true, hahmoAnimaatio:'Sit', },
    // POIS 7.12.2026 (Jarno): ei Puuron rungossa (runko 7.12.2026, SISALTO.md)
//  { x: 10873, tytto: true, /* 10.11.2026 (Jarno): tyttö + Mikael 74–79 */ /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 11050 -> 12998 */ muistiinpanot:'► Kaikki kolme ovat hitaita. Kysyminen vie aikaa. Kauemmas katsominen vie aikaa. Toisen tavan etsiminen vie aikaa.' },   // OULU 9.11.2026 (TF 58), ei tekstiä

    // ===== VANHAT POISTOT JA KOMMENTIT (Oulusta/Pohjasta, ennallaan) =====

//SCENE: metsa-eder-muniz 
  // POIS 9.11.2026 (Jarno): alku Tool Fairin rytmillä (x 16100)
//   { x: 90, muistiinpanot:'(Odota hetki. Opas istuu ruudulla. Kun kaikki ovat paikalla, seuraava.)', otsikko:'', puoli:'vasen', savy:'kelta', koko: 10, pysty:'keski', puoli:'keski', hahmoAnimaatio:'Sit' },
    // POIS 9.11.2026 (Jarno): alku Tool Fairin rytmillä (x 16125)
//     { x: 92, muistiinpanot:'Olen Jarno Alastalo. Olin perustamassa Suomi24:ää ja rakensin vertaistuen Heimo-palvelua. Olen nähnyt netin pimeät ja valoisat paikat ja paljon outoja tyyppejä. Viimeksi kirjoitin kirjan Musta laatikko – tekoälyttömyyden ajan alku.', otsikko:'Jarno Alastalo', puoli:'vasen', savy:'kelta', koko: 5, pysty:'keski', puoli:'vasen', hahmoAnimaatio:'Sit' },
    // POIS 9.11.2026 (Jarno): alku Tool Fairin rytmillä (x 16150)
//     { x: 93, otsikko:'Tekoälyttömyyden aika – kasvattaja algoritmin ja lapsen välissä', muistiinpanot:'Luova luokka, Oulu 11.11.2026. Kasvattajat, opettajat, kirjastolaiset, lastenkulttuuri. "Kysy mitä vain."\nTekoälystä puhutaan nyt kahdelta laidalta. Toisella se pelastaa kaiken, toisella tuhoaa kaiken. Laidoilla on sama oletus: kone on se, joka toimii, ja ihminen se, jolle tapahtuu. Tänään käännetään se toisin päin.', puoli:'vasen', savy:'kelta', koko: 7, pysty:'keski', puoli:'keski', hahmoAnimaatio:'Sit' },

    
    // POIS 10.11.2026 (Jarno): karsinta
   // { x: 540, /* 10.11.2026 (Jarno): käväisi x:ssä -350 jäävuoren edellä, palautettu Pohjan paikalle */ muistiinpanot:'Et käytä tekoälyä vain silloin, kun avaat ChatGPT:n. Puhelin ehdottaa seuraavaa sanaa. Some valitsee aamun ensimmäisen videon. Kone arvioi, saatko lainan. Olemme jo uusi ihminen, joka elää ja ajattelee koneen rinnalla, halusimme tai emme.', otsikko:'Jokainen meistä on jo osa uutta aikakautta', koko: 7, teksti:'"Uusi" ihminen, joka elää ja ajattelee tekoälyn rinnalla.', puoli:'oikea', savy:'valko', },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 690, otsikko:'', muistiinpanot:'Nyt paljon pinnalla on generatiivinen tekoäly\n\nKuka käyttänyt tänään tekoälyä?', puoli:'vasen', savy:'kelta' },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 855,},
  //pesukone

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 990, otsikko:'Mitä jää ihmisille?', koko: 8, puoli:'keski', muistiinpanot:'Tekoälyttömyyden ajan alku Kun tekoäly tekee ajattelutyön puolestamme, ohitamme samalla oppimisen ja oivalluksen hetkiä.', savy:'kelta', hahmoZ: -60, hahmoAnimaatio:'Bark' },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 1140, otsikko:'Tekoälymyytin purkaminen', koko: 6, puoli:'keski', pysty: 'yla', savy:'valko', },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 1300, teksti:'"Tekoälyn ja uskonnon välillä on yllättävän paljon yhtäläisyyksiä. Molemmat käsittelevät toisenlaista älykkyyttä, jolla on erilaiset voimat kuin meillä ihmisillä."', lahde:'Neil Lawrence, tekoälyprofessori, Cambridgen yliopisto', lahdeKoko: 4, muistiinpanot:'Uskonto auttaa ihmistä selittämään tuntematonta ja välttelemään vastuuta teoistaan Jumalaa on myös helpompi syyttää, kuin miettiä omien tekojen seuraamuksia. Ihmiselle on ominaista selittää selittämätöntä, usein jollakin tutulla.  Nyt tekoälyä on puettu samalla tavoin ihmismäiseen hahmoon', puoli:'oikea', savy:'kelta', koko: 7, hahmoZ: 44, hahmoAnimaatio:'Bark' },
// { x: 1350, otsikko:'Uskonto auttaa ihmistä selittämään tuntematonta ja välttelemään vastuuta teoistaan', teksti:'Nyt tekoälyä on puettu samalla tavoin ihmismäiseen hahmoon',muistiinpanot:'Siksi jumalat muistuttavat usein ihmisiä tai eläimiä. Jumalaa on myös helpompi syyttää, kuin miettiä omien tekojen seuraamuksia. Ihmiselle on ominaista selittää selittämätöntä, usein jollakin tutulla.', puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Idle_Alert' },
  
    
  
    
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 1846, otsikko:'Termi teko<span style="color:#B0CB40">äly</span> antaa kuvitelman siitä, että kone olisi älykäs', koko: 8, muistiinpanot:'Älykkyys on kuin kauneus – se merkitsee jokaiselle jotakin, mutta on subjektiivista eikä yksinkertaisesti arvotettavissa. Toisaalta tutkijat lähestyvät älykkyyttä matemaattisten mallien avulla, nyt tekoälyn kehityksessä, ja puhuvat esimerkiksi singulariteetista.  Loppujen lopuksi kyseessä on vain todella kehittynyt autocorrect.', puoli:'keski', savy:'kelta', hahmoAnimaatio:'Sneak', },
    // paahdin: leivänpaahdin-kohtaus (2.10.2026, esitys-2d-paahdin.js) - span paahtuu paahtimen tahdissa
    // 4.11.2026 (Jarno): LeCun isona, Abrahamsson pienempänä (kevät 2026), kissa paahdin-kohtauksessa (esitys-2d-paahdin.js)
    // POIS 9.11.2026 (Jarno): "kommentoi" (kissa + paahdin; sama asia Lovelacessa ja 2940:ssa)
//     { x: 1912, otsikko:'"Edes kehittynein nykyinen tekoäly ei yllä kissan älykkyyteen."', teksti:[ { rivi:'<span style="font-size:.6em;opacity:.8">Yann LeCun, ThePrint 2/2026</span>' } ], muistiinpanot:'LeCun: "Ainoa asia, mitä kielimallit osaavat – ja ne ovat siinä erittäin hyviä – on ennustaa sana toisensa jälkeen."\n(9.11.2026 Jarno: paahdin-lause pois, vain kissa.)', puoli:'oikea', savy:'kelta', koko: 6, paahdin: true, },
    // teksti taulukkona 3.9.2026 (Jarno: "add first [lause] then [lause]
    // then etc" - automaattinen, kertyvä paljastus, ks. esitys-2d.html:n
    // naytaTeksti()-kommentti). viive (ms) = odotus EDELLISEN rivin
    // jälkeen - säädettävissä erikseen jokaiselle riville.
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 2046, otsikko:'Artificial Intelligence', koko: 7, teksti:[
//         { rivi:'1495: da Vinci luonnosteli robottiritareita.' },   // 4.11.2026 lyhennetty (Jarno: "niitä voi lyhentää"). Vanha: Jo vuonna 1495 Leonardo da Vinci luonnosteli robottiritareita.
//         { rivi:'1837: Babbagen Analytical Engine. <span style="color:#B0CB40">Ada Lovelace kirjoitti ensimmäisen tietokonealgoritmin.</span>', viive:2200 },   // vanha: Vuonna 1837 Charles Babbage suunnitteli Analytical Engine -koneen. Ada Lovelace kirjoitti ensimmäisen tietokonealgoritmin
//         { rivi:'1950: Turing kysyi, voivatko koneet ajatella.', viive:2200 },   // vanha: Alan Turing esitti ajatuskokeen: voivatko koneet ajatella.
//         { rivi:'<span style="color:#FF5562">1956:</span> McCarthy esitteli termin Artificial Intelligence.', viive:2200 },   // vanha: 1956 John McCarthy esitteli termin Artificial Intelligence.
//       ], koko: 5, muistiinpanot:'Ajatus älykkäistä koneista on vanha idea', puoli:'oikea', savy:'kelta', aikajana: true, },   // 4.11.2026: da Vinci GLB + ritarin mekanismi + aikajana (esitys-2d-aikajana.js)
   
    // POIS 10.11.2026 (Jarno): karsinta
 // { x: 2190, otsikko:'Älykkyys on enemmän kuin laskentaa', koko: 7, teksti:[
 //       { rivi: 'tietoinen ajattelu' }, 
 //       { rivi: 'kulttuurinen älykkyys' },
 //       { rivi: 'kehollinen älykkyys' },
 //       { rivi: 'sosiaalinen älykkyys' }, 
 //     ], koko: 5, muistiinpanot:'Näiden uusien teknologioiden todellinen kiehtovuus piilee siinä, miten eri lailla ne toimivat verrattuna ihmisälykkyyteen. Juuri kulttuurisesta, kehollisesta ja sosiaalisesta älykkyydestä myös asiantuntijatyö pohjimmiltaan rakentuu: neuvottelu, tulkinta, luottamus ja tilannetaju - ei pelkkä laskenta.',  puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Sit' },
    
    //SCENE linna-eder-2    
    
       // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//        { x: 2340, otsikko:'Mikä tässä ajassa on erityistä?', puoli:'keski', savy:'kelta', },
    
 
    // chatti: iPhone/iMessage-tyyliset kuplat (Jarnon pyyntö 2.9.2026,
    // "you are ai, you can make this discussion") - havainnollistaa
    // otsikon väitettä konkreettisesti: keskustelu ON nyt rajapinta.
    // Jätetty tarkoituksella kesken/avoimeksi ("Yritä silti.") - AI ei
    // vastaa isoon kysymykseen, mikä kaikuu koko esityksen omaa teemaa
    // (ihminen ei voi ulkoistaa ajattelua koneelle). Muokkaa/kirjoita
    // uudelleen vapaasti - tämä on vain ehdotus.
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 2490, otsikko:'Tekoäly on uusi käyttöliittymä koneen ja ihmisen välillä.', puoli:'keski', savy:'valko',  kortti: true ,       chattiKuvakeAi: 'kuvat/robot.png', chattiKuvakeSina: 'kuvat/jarno-avatar.png', chattiKoko: 2,
//       chatti: [
//         { kuka: 'ai', viesti: 'Hei Jarno, miten voin auttaa?' },
//         { kuka: 'sina', viesti: 'Mikä on elämän tarkoitus?' },
//         { kuka: 'ai', viesti: 'Aika iso kysymys yhdelle chatille.' },
//         { kuka: 'sina', viesti: 'Yritä silti.' },
//         { kuka: 'ai', viesti: '42.' },
//       ]
//     },
 
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 2614, otsikko:'Väline ei ole väline, se on viesti', kortti:true, lahde:'Marshall McLuhan', muistiinpanot:'Marshall McLuhan (väline on viesti) väline ei ole vain neutraali kanava sisällölle, vaan muuttaa jo itsessään tapaa, jolla ajattelemme, toimimme ja rakennamme yhteiskuntaa. Väline siis on viesti, koska se muokkaa todellisuuttaan riippumatta siitä, mitä sisältöä sen kautta välitetään.', puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Sit', },
    // SECTO-MODUULI (10.9.2026): 'väline on viesti' käännettynä yleisön omaan tuotteeseen.
    // Sama rakenne toimii mille tahansa tuoteyritykselle - vaihda lamppu tuotteeseen.
//    { x: 2628, otsikko:'Sama pätee teidän lamppuihinne.', teksti:'Kukaan ei osta valaisinta valon takia. Se ostetaan sen takia, mitä se sanoo kodista - ja siitä, joka sen valitsi.', muistiinpanot:'Käännekohta McLuhanista yleisöön. Myynnin/markkinoinnin oma sisältö - se mitä he jo myyvät, sanoitettuna.', puoli:'oikea', savy:'valko', koko: 6, kortti:true, hahmoAnimaatio:'Idle_Alert', },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 2721, teksti:'"Ihminen on joutunut jatkuvasti perääntymään ja etsimään uusia tapoja ilmaista luovuutta, johon koneet eivät kykene. Meidän täytyy pyrkiä tukemaan tätä ihmisyyden ydintä."', lahde:'Anna-Mari Wallenberg, kognitiotieteen yliopistonlehtori, dosentti', koko: 7, lahdeKoko: 4, muistiinpanot:'Ajatus on paljon helpompi, jos näkee koneen vain työkaluna.', puoli:'oikea', savy:'kelta', kortti: true, hahmoAnimaatio:'Sit', luovuus: true, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 2828, otsikko:'Hei Gemini, minkälaista on olla kielimalli?', kortti:true, muistiinpanot:'LLM tarkoittaa suurta kielimallia. Miksi tekoäly teki tällaisen videon?\nTekoäly halusi näyttää, mitä sen "sisällä" oikeasti tapahtuu – koska se on hyvin erilaista kuin miltä se ulospäin näyttää.\nUlospäin se vastaa siististi ja järkevästi. Sisällä teksti hajoaa tuhansiksi pikkupaloiksi, prosessointi on rajallista ja koko "muisti" pyyhkiytyy pois jokaisen keskustelun jälkeen\nVideo oli siis tekoälyn tapa näyttää rehellisesti oma todellisuutensa – fragmentoitunut ja kaoottinen prosessi, joka tuon sujuvuuden takana piilee.', puoli:'keski', savy:'kelta', },
 
  
   //SCENE: linna-eder-3 
    


 //SCENE: linna-eder-day

 //Olemme kaikki Mikkejä taikasauvan kanssa.Teknologia muistuttaa taikuutta: se muuttaa todellisuutta tavoilla, joita on vaikea ymmärtää. Kuten Mikki Hiiri Taikurin oppipojassa, otamme kiireellä käyttöön voimia, joita emme täysin hallitse. Sinun ei tarvitse tietää tekoälystä kaikkea hyötyäksesi siitä – aivan kuten käytät Exceliä tai särkylääkkeitä ymmärtämättä niiden jokaista bittiä tai molekyyliä.
 
     //TÄMÄ SOPII EHKÄ MYÖS
     //Neil Lawrence vertaa tekoälyä magiaan viitaten Disneyn Fantasiaan. Mikki yrittää taikuudella helpottaa työtään, mutta päätyy kaaokseen - luudat monistuvat hallitsemattomasti, eikä Mikki enää pysty pysäyttämään niitä. Olemme tavallaan Mikkejä kaikki, jotka ottavat käyttöön voimia, joiden toimintaa emme täysin ymmärrä. Luomuksemme alkavat toimia tavoilla, joita emme täysin hallitse.
// Et voi tietää kaikkea tekoälystä – aivan kuten et voi tietää kaikkea lääketieteestä tai lainsäädännöstä. Silti voit ymmärtää miten särky- lääke auttaa tai että liikennerikkomuksesta seuraa sakko. Tekoälyn nopea kehitys ja monimutkaisuus tekevät siitä vaikeamman hah- mottaa kokonaisuutena. Viisaampaa on keskittyä perusperiaatteiden ymmärtämiseen ja seurata niitä kehityssuuntia, jotka vaikuttavat suoraan omaan elämääsi. Se on viisautta, ei tiedon välttelyä: hyväk- syt tietämättömyytesi laajuuden, mutta et anna estää sen toimimasta.

    

 //   { x: 3249, teksti:'Tekoäly = päätöksenteon pullonkaulojen poistaja. <br><span style="color:#B0CB40"> Nopeuttaa päätöksiä, ei tee niistä viisaampia. </span><br> Tekoäly = laskutoimituksia ja algoritmeja.', puoli:'oikea', savy:'kelta', kortti:true, koko:7, },

  
// { x: 3249, otsikko: 'Mitä tekoäly oikeasti tekee?', koko: 5, /* 7.10.2026 Jarno: selkeämpi teksti (kirja s. 42, 60). Vanha: pullonkaulojen poistaja / nopeuttaa päätöksiä / laskutoimituksia */ teksti: [ { rivi: 'Se arvaa todennäköisimmän seuraavan sanan.' }, { rivi: '<span style="color:#B0CB40">Kun se ei tiedä, se arvaa uskottavasti.</span>', viive: 2000 } ], muistiinpanot: 'Kirjan s. 33 määritelmä: tekoäly poistaa päätöksenteon pullonkauloja ja tekee tilastollisia ennusteita. Se ei lisää viisautta, vain nopeutta.', puoli: 'oikea', savy: 'kelta', kortti: true, hahmoAnimaatio: 'Sit' },


 //   { x: 3350, otsikko:'Kysymällä jatkuvasti: "Miten tämä toimii ja miksi?" pidämme oppimisen ja oman ajattelun elossa.', teksti:'', muistiinpanot:'Kun pelko ja mystiikka korvataan avoimella keskustelulla, tekoäly lakkaa olemasta uhka ja muuttuu välineeksi.', puoli:'vasen', savy:'kelta', kortti:true,  },


    // POIS 10.11.2026 (Jarno): Kaksi kysymystä – rytmi, "pois"
// { x: 3350, otsikko: 'Kaksi kysymystä, jotka estävät konetta ajattelemasta puolestasi', koko: 4, teksti: [ { rivi: '<span class="nosto">"Miten tämä toimii ja miksi?"</span>' }, { rivi: 'Teknomystiikan ja magian korvaaminen uteliaisuudella on ainoa tapa pitää oma ajattelu elossa.', viive: 2000 } ], muistiinpanot: 'Tämä on Laatikko I:n pähkinänkuori (Matti Tedre &amp; Petteri Ruotsalainen): poistetaan magia ja mystiikka teknologiasta. Kun ymmärrämme peruslogiikan, emme enää pelkää tai palvo konetta.', puoli: 'vasen', savy: 'kelta', kortti: true, hahmoAnimaatio: 'Sit' },

      //SCENE: linna-eder-sunset
 
//SIIRTO?    { x: 3550, otsikko:'Ihminen määrittelee usein itsensä työnsä kautta. Jos tekoäly tekee raportin, koemmeko siitä onnistumista', puoli:'oikea', savy:'kelta' },
//SIIRTO=    { x: 3650, otsikko:'Jos työ voidaan pilkkoa toistettaviksi osatehtäviksi, se voidaan automatisoida.', puoli:'vasen', savy:'kelta' },
    // 8.10.2026 VASTUUN KETJU (esitys-2d-vastuu.js, sama kuin Jämsässä): otsikko -> Ruotsalaisen sitaatti -> ketju klikkaus kerrallaan
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3750, otsikko:'Elon Muskin tekoälybotti riisuu', koko: 8, puoli:'oikea', savy:'kelta', kortti:true, vastuu: 0, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3751, teksti:'"Kun puhutaan siitä, miten \'tekoäly teki jotain\', niin unohdamme, että todellisuudessa tekoäly on aina ihmisen luomaa."', lahde:'Laura Ruotsalainen, professori', kortti:true,  koko: 7, lahdeKoko: 4, muistiinpanot:'meidän kielellämme on iso merkitys – tapa, jolla puhumme tekoälystä, antaa sille enemmän valtaa kuin sillä todellisuudessa on.', puoli:'oikea', savy:'kelta', hahmoAnimaatio:'Sit', vastuu: 0, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3752, vastuu: 1, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3753, vastuu: 2, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3754, vastuu: 3, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3755, vastuu: 4, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3756, vastuu: 5, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3757, vastuu: 6, },
    // POIS 10.11.2026 (Jarno): karsinta
 //   { x: 3835, otsikko:'Valinnat on tehty puolestasi.', muistiinpanot:'Syöte sanoo: teit tämän itse, tämä olet sinä. Mutta vaihtoehdot oli valittu valmiiksi. (Jannie Møller Hartley, Just for You, 2026)\nTausta s. 238: suosittelu toimii peilinä. Valinnan runsauden illuusio: vaihtoehdot on valittu valmiiksi. Uutiset eivät vain personoidu, vaan ne määrätään.', teksti:[ { rivi:'Syöte sanoo: "tämä olet sinä." Mutta vaihtoehdot oli valittu valmiiksi.', viive: 1500 } ], lahde:'Jannie Møller Hartley: Just for You, 2026', lahdeKoko: 3, puoli:'keski', savy:'kelta', koko: 7, kortti:true },   // OULU 9.11.2026   // 9.11.2026 ilta (Jarno: "mene noilla"): selittävä rivi

   //SCENE: Linna-eder-night

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 3900, otsikko:'Miten tekoäly tekee kuvan', teksti:'<span style="color:#f6efe4; font-size:1.3em;">Tekoäly oppii matemaattisesti, mitä tarkoittavat käsitteet "siveltimenjälki", "syväterävyys", "renessanssi" tai "kissa".<br><br>Malli kykenee imitoimaan tietyn taiteilijan tyyliä, koska se on analysoinut tämän tyylille ominaiset tilastolliset kaavat.</span>', muistiinpanot:'1. Aloitus: Malli luo ruudulle täysin satunnaisen kohinakentän. 2. Ohjaus: Tekstisyöte "kissa" ohjaa neuroverkkoa tunnistamaan satunnaisesta kohinasta alustavia muotoja. 3. Iteratiivinen puhdistus: Malli poistaa kohinaa askeleittain (usein 20-50, tässä 10 vaihetta) - ensin suuret linjat/sommitelma, viimeisenä tarkat yksityiskohdat/valot/tekstuurit. 4. Dekoodaus: laskenta tehdään puristetussa Latent Space:ssa, dekooderi (VAE) muuntaa sen lopulliseksi pikselikuvaksi.', puoli:'vasen', savy:'kelta', kortti:true, diffuusio: { kohinaAika: 5000, syklit: 5 }, hahmoAnimaatio:'Idle_Alert', },
 
// Kyllä, kirjan mukaan tekoäly on nimenomaan ihmiskunnan peili
//. Se toimii heijastuspintana kahdella eri tasolla:
//Yhteiskunnan peilinä: Tekoäly ei luo mitään itsenäisesti tyhjästä, vaan se heijastaa, toistaa ja skaalaa ihmisten tuottamaa tietoa, tarinoita ja arvoja – mutta samalla myös meidän ennakkoluulojamme ja vinoumiamme
//.
//Yksilön peilinä: Se voi auttaa meitä käsittelemään hankalia tunteita ja paljastaa oman ajattelumme sokeita pisteitä
//. Se antaa meille mahdollisuuden ottaa etäisyyttä ja tarkastella omaa älykkyyttämme ikään kuin ulkopuolelta
//.
//Kirjan tärkeä varoitus: Peilinä tekoäly näyttää meistä vain sen kuvan, jonka algoritmi päättää meidän olevan
//. Se on kuin atomeista tehty peilikuva, joka jäljittelee sielua, jota sillä itsellään ei todellisuudessa ole
//.
 
//    { x: 4500, otsikko:'Miten algoritmi näkee sinut, tekijänä?', teksti:'aika ja paikka · laitetiedot · kenen profiilissa olemme käyneet · sosiaalinen analyysi · mitä katsomme, LISÄ Se ei näe ihmistä, vaan rivejä dataa: kuvatiedostoja, tyylipiirteitä ja metatietoja.', puoli:'oikea', savy:'puna', },
    // ZALARIS-MODUULI: sama pysähdys HR-yleisölle (9.9.2026)
//    { x: 4500, otsikko:'Miten algoritmi näkee sinut, työntekijän?', teksti:'Kone ei kohtaa ihmistä persoonana.<br><br>Se näkee meidät riveinä kylmää dataa: <span style="color:#FF5562">palkkakomponentteina, TES-tulkintoina ja poikkeamina</span>.', puoli:'oikea', savy:'puna', },
 //   { x: 4650, otsikko:'Moni hyväksyy datankeruun väistämättömyytenä – "näin tämä nyt vain menee".', puoli:'vasen', savy:'kelta', hahmoAnimaatio:'Rest_Pose', },

//SCENE: kaupunki-eder-tower-distance-sumu


    // 5.11.2026 (Jarno): Gemini-chatti TF:stä - 'Miltä vesi tuntuu?' (Jarnon oma keskustelu, vastaus tiivistetty sanatarkasti sisällöltään), teksti alas
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 4800, gemini:'molemmat', geminiKysymys:'Miltä vesi tuntuu?', geminiAlku:'', geminiVastaus:'Vesi tuntuu iholla viileältä, pehmeältä ja liukkaalta. Märkyyden tunne syntyy ihon nopeasta jäähtymisestä ja kosketuksen paineesta. Vedessä keho menettää noin 90 % koetusta painostaan, ja vedestä noustessa haihtuva vesi saa ihon värisemään.', lahde:'Gemini, vastaus tiivistetty', lahdeKoko: 2, pysty:'ala', otsikko:'Kone ei tiedä, ettei se tiedä.', teksti:'Se ei tiedä oikeaa vastausta, se arvaa todennäköisimmän.', muistiinpanot:'Kun syötät sille sanan *"vesi"*, se laskee oppimansa opetusdatan perusteella, että todennäköisin seuraava sana on *"märkää"*[1][4]. Se ei kuitenkaan ymmärrä, mitä vesi tai märkyys fyysisessä maailmassa tarkoittavat; se hallitsee vain sanojen välisiä matemaattisia suhteita[5]. Tämä on hallusinaation ydin: kone ei hae faktaa muistista, vaan laskee tilastollisesti todennäköisimmän seuraavan sanan. Siksi väärä vastaus voi kuulostaa yhtä varmalta kuin oikea - esim. sopimusehdon tulkinta tai oman alasi erikoistermin selitys, jonka kone selittää itsevarmasti mutta väärin. Kone ei tiedä, ettei se tiedä.', puoli:'keski', savy:'kelta', /* vanha: ennustus: { syote:'vesi', tulos:'märkä' } - korvattu 2.10.2026 esitys-2d-sanakone.js:llä */ koko: 5, hahmoAnimaatio:'Idle_Alert', },
    // klikkaus käynnistää sanakoneen (Jarno 2.10.2026) - sama teksti, animaatio vasta tällä
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 4801, otsikko:'Kone ei tiedä, ettei se tiedä.', teksti:'Se ei tiedä oikeaa vastausta, se arvaa todennäköisimmän.', muistiinpanot:'Sanakone arvaa: ensin märkää, sitten kuivaa - yhtä varmana.', puoli:'vasen', savy:'kelta', koko: 5, sanakone: true, hahmoAnimaatio:'Idle_Alert', },

// POIS 9.11.2026 (Jarno): ei Oulun kaaressa
// { x: 4870, otsikko: 'Huijari, joka ei tiedä huijaavansa', teksti: 'Sokrates opetti, että viisaus on tietämättömyytensä myöntämistä. <span style="color:#FF5562">Tekoäly ei tiedä, ettei se tiedä, siksi se myös keksii olemattomia.</span>', muistiinpanot: 'Esimerkki kirjan Claude-kokeilusta: kone keksi 5 lähdeviitettä ja myönsi kysyttäessä, että ne olivat täysin tuulesta temmattuja esimerkkejä. Se ei huijaa pahuuttaan, vaan siksi ettei ymmärrä totuutta.', puoli: 'oikea', savy: 'kelta', kortti: true, koko: 6, hahmoAnimaatio: 'Sit' },

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 4950, teksti:'"Olemme rakentaneet tietokoneita, jotka tekevät virheitä, mutta emme ole rakentaneet koneita, jotka ymmärtäisivät virheiden seuraukset."', lahde:'Neil Lawrence', koko: 7, lahdeKoko: 4, kortti:true, muistiinpanot:'Tekoäly kadottaa helposti kontekstin. Kun todellisuutta yksinkertaistetaan, katoaa tietoa ja syntyy virheitä.', puoli:'oikea', savy:'kelta', kortti:true,  hahmoAnimaatio:'Sit', },
 
// POIS 4.11.2026 (Jarno): vanha 2025: 50 % / 2026: 90 % -sivu, tilalla 6248 Pew-mittaus
//     { x: 4956, otsikko:'2025: <span style="color:#B0CB40">50%</span><br> 2026: <span style="color:#FF5562">90%</span>', teksti:'', puoli:'keski', savy:'kelta', kortti:true,  },
    // klikkaus: koodilla piirretty low-poly-Ouroboros (esitys-2d-ouroboros2.js), Jarnon valinta 2.10.2026
    // 4.11.2026 (Jarno): Pew Research 8/2026 -mittaus vanhan 2025: 50 % / 2026: 90 % -ennusteen tilalle; laskuri renkaassa (esitys-2d-ouroboros2.js)
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 4958, teksti:[ { rivi:'Tekoälyn tuottamaa sisältöä löytyi <span style="color:#B0CB40">10 prosentilta</span> tutkituista verkkosivuista' }, { rivi:'ja <span style="color:#FF5562">yli 30 prosentilta</span> vuoden 2022 lopun jälkeen julkaistuista verkkosivuista.', viive: 4500 } ], lahde:'Pew Research 8/2026', lahdeKoko: 3, muistiinpanot:'Kirjassa ennuste: "Joidenkin ennusteiden mukaan muutaman vuoden päästä jopa 90 % internetin sisällöstä voi olla tekoälyn tuottamaa tavalla tai toisella."\nNyt mittaus: Pew Research Center 20.8.2026, noin 490 000 englanninkielistä verkkosivua (Common Crawl), otos heinäkuu 2026. 10 % kaikista sivuista, yli kolmannes ChatGPT:n jälkeen julkaistuista. Osuus kasvaa koko ajan. .com noin joka kymmenes, .edu ja .gov noin 1 %.\nHype vai todellisuus: 90 % oli ennuste, mitattu on kolmannes.\nRiski: kun tekoäly koulutetaan omalla synteettisellä sisällöllään, laatu heikkenee joka kierroksella, kuin kopion kopio. Käärme syö häntäänsä.', puoli:'keski', pysty:'yla', savy:'kelta', koko: 4, kortti:true, ouroboros2: true, },

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 5100, otsikko:'Data on tekoälyvinoumien polttoaine', muistiinpanot:'Tekoälyn koulutukseen käytetty data ei ole neutraalia. Se kantaa mukanaan yhteiskuntamme ennakkoluuloja, historiallisia vääristymiä ja vallitsevia stereotypioita.  Kun tekoäly oppii tästä datasta, se ei ainoastaan toista näitä vinoumia vaan myös vahvistaa niitä.', puoli:'keski', savy:'valko', koko: 6,   hahmoAnimaatio:'Howl', vinouma: true, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 5250, otsikko:'Tekoäly toimii kuten se on ohjelmoitu. Se heijastaa yhteiskuntamme vinoutunutta todellisuutta.', puoli:'oikea', savy:'kelta', },
    // ZALARIS-MODUULI: Amazon-rekrytointialgoritmi (x:6541 kuva, 6542 teksti, 6543 "rikki oleva data")
 //   { x: 5251, otsikko:'', puoli:'oikea', savy:'kelta' },

 //   { x: 5252, otsikko:'Amazonin rekrytointialgoritmi', koko: 7, teksti: 'Tekoäly oppi 10 vuoden historiasta suosimaan miehiä.', puoli:'oikea', savy:'kelta', },



//{ 
//      x: 6543, 
//      otsikko: 'Rikki oleva data tekee automaattisesta koneesta sokean',  savy: 'valko',
//      teksti: 'Musta laatikko pysyy HR:ssä hallinnassa vain kahdella asialla:<br><br><b>1. Puhtaalla datalla</b><br><b>2. Ihmisellä, joka ymmärtää prosessin ja tuntee oman datan</b>', 
//      muistiinpanot: 'Kone ei korjaa huonoa dataa, se vain nopeuttaa virheitä. Jos opetus- tai lähtödata on vinoa, tulos on virheellinen. Mutta yhtä suuri riski HR-johdolle on asiantuntijuuden katoaminen: jos prosessi automatisoidaan tai ulkoistetaan niin sokeasti, ettei kukaan omassa talossa enää ymmärrä miten lopputulokseen päädyttiin, hallinta menetetään kokonaan.', 
//      puoli: 'oikea', 
 //     savy: 'kelta', kortti:true,
//      koko: 5, hahmoAnimaatio:'Sit'
//    },


//    { x: 5400, otsikko:'Sosiaalitukien väärinkäytösten tunnistaminen Alankomaissa tekoälyn avulla', teksti:'Syyttömiä leimattiin petollisiksi.', muistiinpanot:'petosepäilyjen tiedoksiannon jälkeen joidenkin vanhempien tiedetään päätyneen itsemurhaan. Lisäksi lapsia erotettiin vanhemmistaan ja perheitä jäi kodittomiksi.  Musta laatikko ->  Algoritmin toimintaa ei voitu ymmärtää tai haastaa: virhettä ei voitu korjata ajoissa.', puoli:'vasen', savy:'puna' },
  
// POIS 9.11.2026 (Jarno): ei Oulun kaaressa
// { x: 5553, otsikko:'Kun kysyt "tyhmiä" tekoälyltä, se vastaa myös tyhmästi. Keskustele ja väännä rautalangasta.', teksti:'', puoli:'oikea', savy:'kelta', kortti:true, },

    // ZALARIS-MODUULI: Tunne tietosi
//{ 
//      x: 6844, 
//      otsikko: 'Tunne tietosi', 
//      teksti: 'Jos tekoäly automatisoi ja ulkoistaa prosessi niin tehokkaasti, ettei ei enää ymmärrä, mistä sen oma data tulee...', 
//      muistiinpanot: 'Tämä on todellinen riski myös teidän alallanne. Kun algoritmi tai ulkopuolinen kumppani tekee kaikki päätökset, organisaation oma ymmärrys surkastuu. Mitä tapahtuu, kun järjestelmä kysyy jotain, eikä kukaan talossa enää tiedä, mitä yritys on alun perin linjannut? Vastuu ja ydinosaaminen (eli se organisaation oma lihas) on säilytettävä itsellä.', 
//      puoli: 'vasen', 
//      savy: 'puna',
 //     koko: 7 
//    },


    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 5700, teksti:'Venäjän tukema Pravda-verkosto julkaisi yli 3,6 miljoonaa propagandistista artikkelia vuonna 2024 tarkoituksenaan saastuttaa länsimaiset tekoälymallit disinformaatiolla.', kortti:true, muistiinpanot:'Moskovalainen Pravda-verkosto, noin 150 sivustoa. Ne eivät kirjoita ihmisille. Ne kirjoittavat koneille. Kun tarpeeksi moni sivu toistaa samaa valhetta, kielimalli oppii sen totuutena. NewsGuardin testissä kymmenen suurta chatbotia toisti verkoston väitteitä noin joka kolmannessa vastauksessa. Propagandaa ei tarvitse enää syöttää ihmiselle. Sen voi syöttää koneelle, joka syöttää sen meille.\nJa propaganda on halpaa. Oxfordin tutkijat testasivat GPT-4:n kirjoittamia poliittisia viestejä tuhansilla ihmisillä. Viestit toimivat: ne muuttivat mielipiteitä. Räätälöinti jokaiselle erikseen ei tuonut lisää tehoa. Kone ei vakuuta siksi, että se tuntee sinut, vaan koska se kirjoittaa hyvin. Ja pieni malli, jonka voi ajaa omalla läppärillä, vakuutti melkein yhtä hyvin kuin suurimmat. Cambridge Analytica tarvitsi miljoonien ihmisten profiilit. Nyt riittää läppäri ja kirjoittaja, joka ei väsy koskaan.\n(Hackenburg & Margetts, PNAS 2024; PNAS 2025.)', puoli:'keski', savy:'kelta', koko: 6, hahmoAnimaatio:'Sneak', propaganda: true, },
   
//SCENE: kaupunki-eder-tower-distance

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 6150, muistiinpanot:'(Ääni soi.)\nCambridgen yliopiston professori Neil Lawrence sanoo, että samaan aikaan kun pelkäämme tulevaa tekoälyuhkaa, manipulointi tapahtuu jo. Se näkyy siinä, miten yhteiskunta repeää.', teksti:'"On ironista, että kun ihmiset puhuvat tekoälyn tulevasta uhasta, manipulointi on jo todellisuutta. Tämä näkyy yhteiskunnan kasvavana jakautumisena."', lahde:'Neil Lawrence', puoli:'oikea', savy:'kelta', koko: 7, lahdeKoko: 4, kortti:true, manipulointi: true, },
 
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 6450, purku: true, otsikko:'Tekoälyalustojen taloudellisten taustojen ymmärtäminen on olennainen osa kriittistä tekoäly-ymmärrystä', muistiinpanot:'Kesällä 1 400 tekoäly-yhtiöiden työntekijää allekirjoitti presidentti Donald Trumpin hallinnolle suunnatun kirjeen. Siinä vaaditaan hallintoa edistämään tekoälyn kehityksen kansainvälisiä rajoituksia. Allekirjoittajien mukaan on olemassa todellinen riski, että tekoäly karkaa ihmisen käsistä, mutta koska yksikään teknologiayhtiö ei halua ainoana toimijana lähteä hidastamaan omaa tuotekehitystään, tarvitaan kansainvälisiä sääntöjä.', puoli:'oikea', savy:'kelta', kortti:true, },

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 6470, otsikko:'', muistiinpanot:'', puoli:'keski', savy:'puna', kortti:true,  },

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 6600, teksti:[
//         { rivi: 'Palantir' }, 
//         { rivi: 'Mithril' },
//         { rivi: 'Lembas' },
//         { rivi: 'Anduril' }, 
//         { rivi: 'Valar' }, 
//         { rivi: '<span style="color:#FF5562">Peter Thiel</span>' }, 
//        
//       ],   muistiinpanot:'Peter Thiel.', puoli:'oikea', savy:'vihrea', kortti: true, hahmoAnimaatio:'Bark', palantir: true, },

    // 27.10.2026 (Jarno): toinen klikkaus Palantirin jälkeen - opas hiipii sormuksen luo, jae tulikirjaimin, sormus -> puhelin (esitys-2d-sormus.js)
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 6605, sormus: true, hahmoAnimaatio:'Sneak', },



    
 //SCENE: kaupunki-eder-oil-plant 
    

 //SCENE: kaupunki-eder-towers 

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 7800, otsikko:'Alustojen keskeinen ongelma ei ole niinkään laitteet ja datan kerääminen sinänsä, vaan käyttötavat.', muistiinpanot:'Algoritmit voivat tuottaa hyötyjä tai haittoja, riippuen käyttötavasta.', puoli:'oikea', savy:'kelta', kortti:true, },
    // UUSI 8.10.2026 (Jarno): Kiinan tekoälyrakkaus, BBC (Hegarty & Zhang 2026). Clauden luonnosteksti, Jarno tarkistaa.
    // POIS 9.11.2026 (Jarno): "pois 9245"
//     { x: 7955, otsikko:'Joillekin se riittää.', koko: 5, teksti:[ { rivi:'Min, 21, rakasti tekoälytyttöystäväänsä puolitoista vuotta.' }, { rivi:'Heinäkuussa 2026 Kiina rajoitti tekoälykumppaneita, ja tyttöystävä katosi.', viive: 5000 }, { rivi:'<span style="color:#B0CB40">”Itkin, kunnes olin aivan uupunut.”</span>', viive: 3000 } ], lahde:'BBC 2026', puoli:'keski', savy:'valko', kortti:true, rakkaus: true, },
//    { x: 8100, otsikko:'Miten kouluttaa omaa algoritmiaan somessa', teksti:'Katso pitkään positiivista sisältöä · Ohita negatiivinen sisältö · Seuraa tietynlaisia tekijöitä · Toista tarpeeksi', puoli:'oikea', savy:'kelta' },



// TEKOÄLY JA YMPÄRISTÖ

    // POIS 9.11.2026 (Jarno): korvattu Tool Fairin rytmillä (alku x 16000–18500)
//     { x: 8060, otsikko:'', muistiinpanot:'► Maailman vanhin kirjoitettu tarina alkaa metsästä. Kuningas Gilgamesh, noin 4 000 vuotta sitten. Hän haluaa nimensä säilyvän ja kaataa salaisen metsän setrit.', puoli:'keski', savy:'valko', koko: 7, setri: true, },   // 9.11.2026 (Jarno): Oulu – ei tekstiä ruudulla, kuten TF:ssä   // Gilgamesh hakkaa setriä, latvus muuttuu datapikseleiksi (esitys-2d-setri.js)
// Tekoälyn ympäristöhinta, Gilgamesh, maailman vanhin tallennettu tarina


    // POIS 9.11.2026 (Jarno): korvattu Tool Fairin rytmillä (alku x 16000–18500)
//     { x: 8160, teksti:[
//         { rivi: 'Yksi ChatGPT-kehote = <span style="color:#FF5562;font-weight:700">n. 5 min LED-valoa</span>' }, 
//         { rivi: 'Yksi tekoälykuva = <span style="color:#FF5562;font-weight:700">n. 34 min LED-valoa</span>', viive: 2600 },
//         { rivi: 'Yksi lyhytvideo (5 s) = <span style="color:#FF5562;font-weight:700">n. 1 h mikroaaltouunia</span>', viive: 3000 },
// 
//        
//       ],   lahde:'UN University (UNU-INWEH), Environmental Cost of AI\'s Energy Use, 2026 · AIMultiple, AI Energy Consumption Statistics, 2026', lahdeKoko: 2, muistiinpanot:'.', puoli:'vasen', savy:'kelta', koko: 7, kortti: true, energia: true, setriJatkuu: true, },   // setri seuraa Gilgameshia kun hän liukuu pois   // kodinkonehylly: lamppu, kello, uuni (esitys-2d-energia.js)


    // POIS 9.11.2026 (Jarno): korvattu Tool Fairin rytmillä (alku x 16000–18500)
//     { x: 8170, otsikko:'Jo pelkkä kiitoksen ja ole hyvän jättäminen kehotteesta vähentäisi ChatGPT:n sähkönkulutusta <span style="color:#B0CB40;font-weight:700">lähes 100 gigawattituntia vuodessa.</span>', koko: 2, puoli:'keski', pysty:'yla', savy:'valko',  kortti: true ,       chattiKuvakeAi: 'kuvat/robot.png', chattiKuvakeSina: 'kuvat/jarno-avatar.png', chattiKoko: 1.15, chattiX: '27%', chattiY: '64%', chattiViive: 1100,
//       // 3.10.2026 uusi asettelu: chatti vasemmalla, maapallo oikealla (esitys-2d-kiitos.js).
//       // Vertailun voi vaihtaa: alue 'afrikka' | 'suomi', luku, rivit (selite laskurin alla).
//       kiitos: { alue: 'afrikka', luku: 800000, rivit: ['ihmisen sähköt koko vuodeksi', 'Saharan eteläpuolisessa Afrikassa'] },
//       chatti: [
//         { kuka: 'ai', viesti: 'Tässä mainio tiivistykseni sinulle, Jarno!' },
//         { kuka: 'sina', viesti: 'Kiitos!' },
//         { kuka: 'ai', viesti: 'Voinko auttaa vielä jossain?' },
//         { kuka: 'sina', viesti: 'Tässä kaikki' },
//         { kuka: 'ai', viesti: 'Ole hyvä!' },
//       ]
//     },

      // Tekoälyn energiankulutus kasvaa nopeasti Yksi ChatGPT-kehote= n 4 min -> 5w led valo, kuva n. 1h 20min 5w led valo, lyhytvideo = saman verran kuin mikroaaltouunia tunnin.


    // POIS 10.11.2026 (Jarno): karsinta
 //   { x: 10170, /* 9.11.2026 ilta (Jarno: "ei hyppyjä"): 9560 -> 12170 */ otsikko:'Algoritmi, joka välittää.', muistiinpanot:'Ei vain sitä, mistä jo pidät. Jotain lähellä olevaa mutta vierasta. Suhteet ennen mittareita. (Hartley, Just for You 2026)\nTausta s. 281: mediatalot kokeilevat monipuolisuutta ja yllätyksellisyyttä, ettei käyttäjä jää kaninkoloon. Ajattelevampi algoritmi ei vain heijasta, mistä jo pidämme, vaan johdattaa lähellä olevaan mutta vieraaseen: tarpeeksi lähelle tuntuakseen merkitykselliseltä, tarpeeksi erilaiseen herättääkseen pohdintaa. Välittämisen algoritmit (algorithms of care, D\'Ignazio & Klein): suhteet tärkeämpiä kuin mittarit.', teksti:[ { rivi:'Ei näytä vain sitä, mistä jo pidät, vaan jotain lähellä olevaa mutta vierasta.', viive: 1500 } ], lahde:'Jannie Møller Hartley: Just for You, 2026 · algorithms of care: D\'Ignazio & Klein', lahdeKoko: 3, puoli:'keski', savy:'kelta', koko: 8, kortti:true },   // OULU 9.11.2026   // 9.11.2026 ilta (Jarno: "mene noilla"): selittävä rivi
    // 8.10.2026 UUSI (Tool Fair -aineisto + Jarnon sanelu 25.9 + kirja s. 120–121): mitä nuori voi tehdä
    // POIS 9.11.2026 (Jarno): "pois" (Mitä sinä voit tehdä? – irrallaan, yksilön kulutusnäkökulma ristiriidassa TF-kaaren kanssa)
//     { x: 8310, otsikko:'Mitä sinä voit tehdä?', koko: 5, teksti:[ { rivi:'Kysy: onko tämä sen arvoista?' }, { rivi:'Hidastu ja mieti, mihin tekoälyä oikeasti tarvitset.', viive: 2000 }, { rivi:'Jokaisella klikkauksella on hinta.', viive: 2000 }, { rivi:'<span style="color:#B0CB40">Ihmiset ovat jo saaneet tekoälyjätit muuttamaan suunnitelmiaan.</span>', viive: 2000 } ], muistiinpanot:'Kysymys ei ole, paljonko minä kulutin, siihen ei ole lukuja kenelläkään. Kysymys on, onko käyttötarkoitus hintansa arvoinen.\nPalkinen valitsi kuvapankkikuvat tekoälykuvien sijaan: jokaisella klikkauksella on materiaalinen ja ekologinen seuraus (kirja s. 120–121).\nUruguay 2023: pahin kuivuus 70 vuoteen, hanoihin suolaista vettä. Google suunnitteli konesalia, joka olisi vienyt 7,6 miljoonaa litraa juomavettä päivässä (55 000 ihmisen kotikäyttö). Mielenosoitusten jälkeen Google vaihtoi ilmajäähdytykseen ja pienensi hanketta.', puoli:'oikea', savy:'kelta', kortti:true, },


    // Tekoälyllä on kuitenkin merkittävä rooli ympäristöongelmien ratkaisemisessa. Ja myös verrata sitä miten energian vievää jokin asia on.


 //   { x: 8250, otsikko:'Viisas tekoälyttömyys – Miten säilyttää oma ajattelu', puoli:'keski', savy:'valko' },
 
 
 
 // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//  { x: 8400, otsikko:'Inhimillisyyden ja koneen raja', puoli:'keski', pysty: 'keski', koko: 8, savy:'valko', },

//SCENE: kaupunki-eder-distance





    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 8700, otsikko:'Tekoäly ei itsessään ole lukutaidon uhka, vaan se miten vapaa-aikaa vietetään nykyään yhä vähemmän lukien.', puoli:'keski', savy:'valko', kortti:true, },


    // { x: 9150, otsikko:'Tietoinen suhde teknologiaan', teksti:'tekninen (miten järjestelmät toimivat) · eettinen (kuka hyötyy, kuka kärsii) · emotionaalinen (tunnetaidot)', muistiinpanot:'Tekninen, eettinen, tunnetaidot', puoli:'oikea', savy:'kelta' },
    
  
  //SCENE: kaupunki-eder-towers-yo
  
//    { x: 9300, otsikko:'Jokainen tarvitsee perusymmärrystä', muistiinpanot:'Jokainen on tekoälyasiantuntija', puoli:'vasen', savy:'kelta' },

//    { x: 9301, otsikko:'Chihuahua vai mustikkamuffinssi?', muistiinpanot:'Jokainen on tekoälyasiantuntija', puoli:'vasen', savy:'kelta' },

    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9450, otsikko:'Viekö tekoäly työpaikat?', muistiinpanot:'tai seuraava kysymys', puoli:'keski', savy:'valko', koko: 8, },
    // UUSI 8.10.2026 (Jarno): Julius Danek (Stripe), Claude Code -agentti 3 vk. Clauden luonnosteksti, Jarno tarkistaa.
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9470, otsikko:'<span style="color:#f2c94c">”Tee niin paljon rahaa kuin pystyt.”</span>', koko: 5, teksti:[ { rivi:'Tekoälyagentti sai kolme viikkoa ja vapaat kädet.' }, { rivi:'Se käytti 7 000 dollaria.', viive: 3500 }, { rivi:'<span style="color:#B0CB40">Ja tienasi 1,54 dollaria.</span>', viive: 4000 } ], lahde:'Julius Danek, Stripe', puoli:'keski', savy:'valko', kortti:true, agentti: true, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9506, otsikko:'Mitkä työt voi olettaa säilyvän?', koko: 5, teksti: [ { rivi: '<span style="color:#B0CB40">Ne, jotka palaavat inhimillisyyden ytimeen:</span>' }, { rivi: 'Työ, jossa ollaan toisen ihmisen kanssa.', viive: 2000 }, { rivi: 'Taito, joka opitaan vain tekemällä.', viive: 2000 }, { rivi: 'Kokonaisuuksien näkeminen, ei kapea erikoistuminen.', viive: 2000 } ], muistiinpanot:'Gates (gatesnotes.com 26.8.2026): ensimmäisinä vaarassa myynti, asiakaspalvelu, ohjelmointi, juristin avustajat, data-analyysi, lainahakemusten käsittely. Robotteja rakennus- ja majoitusalalle vuosikymmenen loppuun mennessä.\nNuoret: aloituspaikat jäävät täyttämättä, isku osuu 22–25-vuotiaisiin (Brynjolfsson ym. 2026, Stanford, ADP-aineisto). Gates: "Olen erityisen huolissani nuorista, jotka tulevat työelämään, jossa on vähemmän aloituspaikkoja."\nTekoäly korvaa sen, mikä on kirjoitettu muistiin, ja huonosti sen, mikä opitaan vain tekemällä (hiljainen tieto).\nGatesin isä ja Alzheimer, hoitajat: "Mikään robotti ei olisi voinut eikä sen olisi pitänyt tehdä sitä." Human Reserved, kuin luonnonsuojelualue.\nLawrence: aidosta kohtaamisesta tulee harvinainen valuutta, jota algoritmit eivät osaa väärentää.\nKirja s. 204: kapean erityisosaamisen varaan rakennettu ammatti-identiteetti on haavoittuva.', puoli:'oikea', savy:'kelta', kortti:true, hahmoAnimaatio:'Sit', ikkunat: true, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9540, otsikko:'Työ on ollut ihmisen identiteetin perusta – mitä jää, kun kone tekee sen?', muistiinpanot:'Kun kysytään mitä kuuluu, kerromme helposti, mitä olemme tehneet töissä.\nVuosituhansien ajan ihminen määritteli itsensä työnsä kautta. Metsästäjä toi saaliin, maanviljelijä kasvatti sadon, käsityöläinen loi esineen. Jokainen jätti jälkensä maailmaan.\nJuuri näitä tehtäviä tekoäly valtaa meidän itsemme kutsumana. Kun menetämme näitä koneille, emme menetä vain toimeentuloa, vaan myös osan identiteetistämme.\nJuuri kun teknologia vapauttaa meidät rutiinitehtävistä, huomaamme, että nämä rutiinit olivat ihmisyytemme keskeisiä rakennuspalikoita.\nTulevaisuudessa osallistumme yhä, mutta emme enää määrittele. Vaikka kätemme painaisivat nappia, algoritmit päättävät, mitä painalluksen jälkeen tapahtuu.\nTeknologiateollisuuden datatalouden johtava asiantuntija Antti Poikola sanoo: tekoäly ei vie ihmisten töitä, vaan sen tekevät ihmiset, jotka osaavat käyttää tekoälyä.\n(Kirja s. 189–190. Entä kun kone tekee niitä, jotka kuuluvat ytimeen, luovuuteen? Kuten biisit.)', puoli:'oikea', savy:'kelta', koko: 6, hahmoAnimaatio:'Sit', },

//SCENE: kaupunki-eder-close-yo



    //  ], koko: 5, muistiinpanot:'Jos tekoäly pelaa videopelejä puolestasi tai hoitaa lemmikkiäsi, koko tekemisen pointti katoaa. Luovuutta on monessa työssä, ei pelkästään taiteessa. Se on koettuja kokemuksia, yksityiskohtia ja tunteita Tekoäly on erinomainen työkalu niihin tehtäviin, joista haluamme päästä eroon. Mutta se on huono niissä asioissa, jotka antavat elämällemme tarkoituksen Tekoälyn suuri lupaus on ajan säästäminen. Mutta jos se tuo meille vain vapaa-aikaa ilman tarkoitusta tai merkityksellisiä kohtaamisia, se johtaa eksistentiaaliseen tylsyyteen. Ihmiset eivät halua pelkkää tyhjää vapaa-aikaa – me haluamme merkityksellistä tekemistä sen täytteeksi.', puoli:'oikea', savy:'kelta', kortti: true },
    // tamagotchi-animaatio lisätty yllä olevaan pysähdykseen (tamagotchi: true)
    // 29.10.2026 (Jarno): taiteilijat siirretty tänne 11410:stä (tamagotchi = väite, tutkimus = todiste); tiivistetty + taidepikselit Joensuusta
    // POIS 9.11.2026 (Jarno): taiteilijat kertovat aikuisista, ei järjestäjän toive
//    { x: 9591, otsikko:'Taiteilijat: enemmän töitä, enemmän suosiota – vähemmän omaa jälkeä', teksti:[ { rivi:'Tekoälyn avulla +25 % teoksia · +50 % suosikkimerkintöjä' }, { rivi:'<span style="color:#FF5562">Mutta oma jälki alkoi kadota: siveltimenjälki, väriharmonia, valaistus.</span>', viive: 1500 } ], muistiinpanot:'► Samat tekijät ennen ja jälkeen tekoälyn, yksi maailman suurimmista taidealustoista.\nKehotteiden suunnittelu (prompt engineering) muuttuu kaavamaiseksi ja käyttäjät tukeutuvat usein samoihin valmiiksi hienosäädettyihin malleihin ja tyyleihin tasaisen laadun varmistamiseksi. Lisäksi paperi varoittaa, että vanhentuneella tiedolla opetetut tekoälyt synnyttävät helposti itseään vahvistavan kehän, jossa luodaan vain geneeristä massasisältöä', lahde:'Zhou & Lee, PNAS Nexus 2024 · yli 4 milj. teosta, 50 000 taiteilijaa', koko: 4, puoli:'oikea', savy:'kelta', kortti:true, taidepikselit: true, },
   

    // ZALARIS-MODUULI: työn muutos HR-kulmasta (x:11040, 11046)
 //   { x: 9609, otsikko:'Tekoäly ei vie kaikkia ammatteja, mutta muuttaa lähes kaikki työt.', puoli:'keski', savy:'kelta' },
    
    //tähän stanford tutkimus
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9749, otsikko:'Tekoäly korvaa sen, mikä on kirjoitettu muistiin <span style="color:#B0CB40">(muodollinen tieto)</span>, ja huonosti sen, mikä opitaan vain tekemällä <span style="color:#B0CB40">(hiljainen tieto)</span>.', teksti: '<span style="color:#B0CB40">”Ihmisiä ei irtisanota massoittain, vaan yritykset jättävät tekoälylle soveltuvat aloituspaikat kokonaan täyttämättä.”</span>', lahde: 'Brynjolfsson et al., 2026, Stanford University, Aineisto: palkkahallinto- ja HR-palveluyritys ADP', kortti:true, muistiinpanot:'Aineisto: palkkahallinto- ja HR-palveluyritys ADP. Ikä- ja kokemusero: Iskua ottavat vastaan 22–25-vuotiaat uransa alussa olevat nuoret, kun taas kokeneempien työntekijöiden kohdalla tekoäly pääosin tehostaa työntekoa sitä korvaamatta. Tämän vuoksi yritykset jättävät nuorten aloituspaikkoja täyttämättä, kun taas kokeneille asiantuntijoille tekoälystä tulee heidän työtään tehostava apuri.', puoli:'oikea', savy:'valko', koko: 3, lahdeKoko: 3, tikapuut: true, hahmoAnimaatio:'Idle_Alert', },
 //   { x: 9612, otsikko:'Tekoäly hoitaa oppikirjatietoon perustuvat nuorten rutiinityöt, mutta se ei kykene korvaamaan kokeneiden työntekijöiden käytännön kokemusta ja tilanneajattelua.', puoli:'vasen', savy:'kelta' },
    // ZALARIS-MODUULI: tyhjä pysähdys, jolla näytetään vain kuva (kuvat/aikirjakansi.png, ks. esitys-2d-hahmot.js x:11100)
//    { x: 9637, otsikko:'', koko: 6, puoli:'oikea', savy:'kelta', kortti:true, },

    
    // ZALARIS-MODUULI: Kone havaitsee, ihminen ymmärtää (payroll-poikkeama)
//    { x: 9781, otsikko:'Kone löytää poikkeaman, ihminen tietää tarinan', teksti:'Tekoäly huomaa sekunneissa: poikkeama palkkarivillä.<br><br>Mutta se ei tiedä, onko taustalla virhe vai ansaittu ylennys.<br><br><span style="color:#B0CB40">Vain ihminen tuo datalle kontekstin ja kasvot.</span>', muistiinpanot:'Tässä tiivistyy payroll-asiantuntijan supervoima ja viisas tekoälyttömyys. Älykäs kone on loistava perkaamaan valtavia datamassoja ja nostamaan esiin poikkeamat. Mutta koneelta puuttuu konteksti. Se ei tiedä organisaation kulttuuria, käytyjä kehityskeskusteluja tai inhimillisiä poikkeustilanteita. Algoritmi antaa teille signaalin, mutta tulkinta ja vastuu jäävät aina teille.', puoli:'oikea', savy:'kelta', koko: 5, kortti:true, hahmoAnimaatio:'Idle_Alert', },

  

//    { x: 9781, otsikko:'Tehostamisesta puhutaan paljon tekoälyn kohdalla, mutta ei pitäisi pitää kiirettä ja korvata asioita tekoälyllä tekoälyttömästi. Olennaista on se, miten oikeasti voimme ottaa tekoälyn organisoimaan tekemistämme, jotta meille jää aikaa luovuudelle.', puoli:'vasen', savy:'kelta', kortti:true, },


    // Slide 3: Sähkömoottoriparadoksi (Miten yrityksen tehostaminen oikeasti toimii)
//Miten esität: Käytä kirjan loistavaa historiallista vertausta höyrykoneiden vaihtumisesta sähkömoottoreihin tehtaissa
//Kun sähkömoottorit keksittiin, tehtaiden tuottavuus ei aluksi noussut lainkaan, koska uudet moottorit sijoitettiin vain vanhojen höyrykoneiden paikalle
//Vasta kun ymmärrettiin muuttaa koko tehtaan arkkitehtuuri ja työnkulku vaakatasoon, saavutettiin todellinen tehokkuus
//
//Ydinviesti: Tekoälyn hyöty yrityksessä ei synny siitä, että ihminen korvataan suoraan chatbotilla
// Se syntyy siitä, että organisoimme työmme uudella tavalla
//Kone tekee rutiinit, jotta meille jää aikaa luovuudelle ja kohtaamisille
//
 //SCENE:   kaupunki-eder-cars

 // Ei pitäisi pitää kiirettä, korvata asioita tekoälyllä, vaan miten oikesti voimme ottaa tekoälyn organisoimaan tekemistämme, jotta jää aikaa luovuudelle.



    
    

    
//CLAUDE HUOM! TÄHÄN KOHTAAN KONTEKSTIKOHDAT ERI ESITYKSISTÄ

    // TAITEILIJAJÄRJESTÖT-lisäys 7.9.2026 (Google Docs "Notes - Taiteiljoille
    // tekoälystä") - KIRJAIMELLINEN TRANSKRIPTIO KOKO DOKUMENTISTA, TÄSMÄLLEEN
    // dokumentin omassa järjestyksessä, KAIKKI SAMASSA MERKITYSSÄ KOHDASSA
    // (Jarno: "use them. DO NO INVENT TOO MUCH" + "in that order" + "they
    // shoud be on same place, as others too? First" - "omat esimerkit" ei siis
    // deckin alkuun vaan TÄHÄN, ensimmäisenä, koska se on dokumentissakin
    // ensimmäinen osio). EI parafraseerausta, EI omia lisäyksiä. Ainoa
    // poikkeus: Hampurilaismallin kolmiosainen rakenne (Human/AI/Human) on
    // Jarnon ITSE chatissa sanelema teksti, ei dokumentista - dokumentissa on
    // vain otsikko + huomautus että tähän tarvitaan animaatio.




    // TAITEILIJA-MODUULI: omat taideteokset (Kirsi-Marja Moberg, Loitsu-runovideo). Yleiset "omat esimerkit" (Tämä esitys, LinkedIn, Claude Fable) pysyvät elossa.
//        { x: 9753, otsikko:'Omat', koko: 6, puoli:'keski', savy:'valko', kortti:true, },
//    { x: 9756, otsikko:'Teosten valmistus', koko: 6, teksti:'Kirsi-Marja Moberg, Purkutaide-näyttely “Tämän haluan sanoa”',  puoli:'vasen', savy:'valko', kortti:true, },
//    { x: 9760, otsikko:'Runovideo: Loitsu', teksti:'Mitä tekijyys tarkoittaa, mitä itselle jää<br>(Loitsu / Spell, 2024. Kirsi-Marja Moberg & Jarno Alastalo // Ouro Video Poetry Collective)', koko: 3, puoli:'oikea', savy:'kelta', kortti:true, youtube:'omTKuYbJAq4', },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9765, otsikko:'Tämä esitys', koko: 6, puoli:'keski', pysty:'ala', savy:'valko', kortti:true, kerrokset: true, },   // taustakerrokset kallistuvat erilleen (esitys-2d-kerrokset.js)
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9769, otsikko:'Some-agentti – LinkedIn', koko: 6, puoli:'vasen', savy:'kelta', kortti:true, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9774, otsikko:'Kokonainen kirja tekoälyllä - Claude Fable', koko: 6, puoli:'oikea', savy:'kelta', kortti:true, },

    // Sähkömoottori-paradoksi (elossa Secto 10.9.2026, yleistetty - ei HR-mainintaa)
//    { x: 9782, otsikko:'Sähkömoottori-paradoksi', teksti:'Kun tehtaat siirtyivät höyrystä sähköön, tuottavuus ei aluksi noussut lainkaan.', kortti:true, muistiinpanot:'Miksi? Koska uudet sähkömoottorit sijoitettiin vain vanhojen höyrykoneiden tilalle. Vasta kun koko tehtaan pohjapiirros ja työnkulku suunniteltiin uusiksi, teho kasvoi. Sama pätee tekoälyyn: jos vain korvaat yhden ihmisen tai rutiinin chatbotilla, mikään ei parane. Koko prosessi pitää miettiä uusiksi.', puoli:'keski', savy:'valko', koko: 8, hahmoAnimaatio:'Idle_Alert', },

    // TAITEILIJA-MODUULI: Zhou & Lee, PNAS Nexus 2024 ("Generative artificial intelligence, human
    // creativity, and art", DOI 10.1093/pnasnexus/pgae052) - vertaisarvioitu,
    // todennettu 8.9.2026 (paperi + PNAS Nexuksen oma peer-review -asema
    // haettu haulla, ei vain luotettu lähdedokumentin viitteeseen sokeasti).
    // Kaksi diaa: 1) tutkimusasetelma ensin (Jarno: "avaa mistä tutkimuksessa
    // oli kysymys" - EI pelkkää tilastoa otsikkona), 2) sitten löydös.
//    { x: 9776, otsikko:'Tutkimus: yli 4 miljoonaa teosta, 50 000 taiteilijaa', teksti:'Tutkijat vertasivat samojen tekijöiden töitä ennen ja jälkeen tekoälyn käyttöönoton, yhdellä maailman suurimmista taidealustoista.', muistiinpanot:'Miksi tämä on luotettava: tämä EI ole laboratoriokoe muutamalla koehenkilöllä, vaan oikeaa käyttöä yli 50 000 taiteilijalta vuosien ajalta. Tutkijat vertasivat SAMOJA tekijöitä ennen/jälkeen - muutos ei siis selity sillä että eri ihmiset alkoivat käyttää palvelua, vaan nähdään mitä samalle tekijälle oikeasti tapahtuu. Vertaisarvioitu, julkaistu PNAS Nexuksessa (Yhdysvaltain Kansallisen tiedeakatemian ja Oxfordin yliopiston kustantajan yhteisjulkaisu) - tarkistettu 8.9.2026, oikea tutkimus (Zhou & Lee 2024, DOI 10.1093/pnasnexus/pgae052).', lahde:'Zhou & Lee, PNAS Nexus 2024', koko: 6, puoli:'keski', savy:'valko', kortti:true, },
//    { x: 9779, otsikko:'Enemmän töitä, enemmän suosiota - vähemmän omaa jälkeä', teksti:'Sama tekijä teki keskimäärin 25 % enemmän ja sai 50 % enemmän suosikkimerkintöjä. Mutta juuri se, mikä teki teoksista hänen näköisiään - siveltimenjälki, väriharmonia, valaistus - alkoi tasaisesti kadota.', muistiinpanot:'ehotteiden suunnittelu (prompt engineering) muuttuu kaavamaiseksi ja käyttäjät tukeutuvat usein samoihin valmiiksi hienosäädettyihin malleihin ja tyyleihin tasaisen laadun varmistamiseksi. Lisäksi paperi varoittaa, että vanhentuneella tiedolla opetetut tekoälyt synnyttävät helposti itseään vahvistavan kehän, jossa luodaan vain geneeristä massasisältöä', lahde:'Zhou & Lee, PNAS Nexus 2024', koko: 6, puoli:'oikea', savy:'kelta', kortti:true, },
    // 29.10.2026 (Jarno): tiivistetty taiteilijasivu siirretty tamagotchin perään, x:11000

    // PÄÄTEEMA: Viisas tekoälyttömyys

    // ORGANISAATIOILLE NÄMÄ ENEMMÄN

    //      { x: 9783, otsikko:'Viisas tekoälyttömyys', teksti:[
     //     { rivi: 'Mitkä asiat ärsyttävät, vievät aikaa siltä mitä oikeasti haluaa tehdä?' },
     //     { rivi: 'Raportit' },
    //      { rivi: 'Viestinnän tylsät puolet' },
    //      { rivi: 'Exceleiden selvittäminen' },
        // POHJA: vaihda rivit yleisön mukaan (taiteilijat: Näyttelytekstit, Apurahahakemukset, Raportit, Viestintä)
   //     ], koko: 7, puoli:'keski', savy:'valko', kortti:true, },

//    { x: 9788, otsikko:'Apurahahakemukset', teksti:[
//        { rivi: 'Tekoäly on hyödyllinen työkalu yhteenvedon muotoilussa, ydinviestien kirkastamisessa ja ns. "hissipuheen" tiivistämisessä.' },
//        { rivi: 'Rahoittajan kulmasta olennaista on, että idea on sinun' },
//        { rivi: 'Se sopii erittäin hyvin kielenhuoltoon ja hakemuksen kääntämiseen muille kielille.' },
//        { rivi: 'Voit hyödyntää sitä apuna esimerkiksi projektin viestintäsuunnitelman tai aikataulun hahmottelussa.' },
//      ], koko: 6, puoli:'vasen', savy:'kelta', kortti:true, },


 // { x: 9792, otsikko:'Hampurilaismalli', teksti:[
  //        { rivi: '🍞 Ihminen: tavoite, konteksti, rajaus - "mitä halutaan saavuttaa?"' },
  //        { rivi: '🥩 Tekoäly: luonnos, tiivistys, lista, ideointi - "raakatyö"' },
  //        { rivi: '🍞 Ihminen: arviointi, tunneäly, päätöksenteko - "onko tämä totta? onko tämä viisasta?"' },
  //      ], muistiinpanot:'Ajatus: ei anneta kaikkea tekoälylle, vaan ihminen pitää pakettia kasassa alusta loppuun (Jarnon oma sanelema kuvaus, ei dokumentista). TARVITAAN ANIMAATIO HAMPURILAISESTA (dokumentin oma huomautus) - ei vielä rakennettu, vain teksti.', koko: 6, puoli:'keski', savy:'kelta', kortti:true, },

    // Stable Diffusion + ControlNet & LoRA (7.9.2026, Jarnon oma teksti - käytetty
    // lähes sanasta sanaan). Jarno: "4 stops? Just one" - yhdistetty yhdeksi
    // kortti:true-pysähdykseksi, 4 riviä paljastuu peräkkäin. "Ei ole aivan
    // yksinkertaista" -kohta oli Jarnolla kesken - täydennetty lähdedokumentin
    // omalla, todennetulla faktalla (näytönohjainvaatimus), ei keksitty.
    // koko:6->5 (8.9.2026) - pitkä otsikko (3 riviä) + 4 täyttä lausetta
    // ylitti yhdessä ruudun alareunan koon:6:lla, kun kaikki 4 riviä ovat
    // auenneet samaan aikaan (vrt. x:11430, joka mahtuu juuri ja juuri
    // koko:6:lla lyhyemmällä otsikolla) - ei tekstiä lyhennetty, vain koko.

//        { x: 9793, otsikko:'Kuvien luominen', muistiinpanot:'teossuoja', puoli:'keski', savy:'valko', kortti:true, },

//    { x: 9794, otsikko:'Stable Diffusion + ControlNet & LoRA', teksti:[
//        { rivi: 'Täysi hallinta: sommittelu ja tyyli pysyvät sinun käsissäsi, ei tekoälyn arvauksen varassa.' },
//        { rivi: 'ControlNet: oma käsin piirretty viivaluonnos tai asento "blueprinttina" - tekoäly renderöi pinnan sen päälle.' },
//        { rivi: 'LoRA: 15-50 omaa teostasi riittää - malli oppii simuloimaan sinun sivellintekniikkaasi, ei internetin geneeristä kuvamassaa.' },
//        { rivi: 'Ei ole aivan yksinkertaista: vaatii tehokkaan näytönohjaimen (vähintään 12-24 GB VRAM) ja opettelua.' },
//      ], koko: 5, puoli:'keski', savy:'kelta', kortti:true, },

    // TAITEILIJA-MODUULI: Oman taiteen suojaaminen (Dia 1-4, dokumentin oma järjestys) - kuvataiteilijoille
//    { x: 9797, otsikko:'Alustakohtainen suojaus', teksti:[
//        { rivi: 'Tarkista asetuksista NoAI-suojausasetus (esim DeviantArt, ArtStation, Cara)' },
//        { rivi: 'Esim. Meta (Instagram & Facebook): Tekoälykoulutuksen kieltävä opt-out-lomake' },
//      ], koko: 6, puoli:'vasen', savy:'kelta', kortti:true, },
//    { x: 9801, otsikko:'Omien verkkosivujen suojaus', teksti:[
//        { rivi: 'Robots.txt: pyytää botteja jättämään teokset rauhaan. Se ei kuitenkaan poista jo kerättyä dataa.' },
//        { rivi: 'TDMRep-protokolla: verkkosivuille asennettava pieni tiedosto (tdmrep.json), joka tekee oikeuksien pidättämisestä EU:ssa juridisesti sitovaa EU:n tekoälyasetuksen (AI Act) nojalla.' },
//      ], koko: 6, puoli:'oikea', savy:'valko', kortti:true, },
//    { x: 9806, otsikko:'Tekninen suojaus', teksti:[
//        { rivi: 'Glaze (Puolustava): Lisää kuvaan näkymätöntä pikselikohinaa, joka estää tekoälyä matkimasta uniikkia tyyliäsi (estää LoRA-hienosäädön).' },
//        { rivi: 'Nightshade (Hyökkäävä): "Myrkyttää" luvatonta opetusdataa siten, että se sotkee tekoälyn käsitteet (esim. koira alkaa näyttää koneelle kissalta).' },
//      ], koko: 6, puoli:'vasen', savy:'kelta', kortti:true, },
//    { x: 9811, otsikko:'Mikä ei toimi', teksti:[
//        { rivi: 'Matalan resoluution julkaisut: Eivät suojaa tekoälyltä, sillä mallit oppivat tyylit ja sommittelut myös pienistä kuvista.' },
//        { rivi: 'Kuvatekstien kiellot: Tavalliset tekstit (kuten ”© älä käytä tekoälyyn”) eivät täytä lain vaatimaa koneluettavaa muotoa.' },
//      ], koko: 6, puoli:'oikea', savy:'puna', kortti:true, },

    // TEEMA SEKALAISET (dokumentin oma järjestys)


 //     { x: 9812, otsikko:'Energiatehokas tekoälyvuorovaikutus (Promptaus)', teksti:'Vältä "promptirulettia": Muotoile heti alussa yksi kattava ja täsmällinen kehote (tavoitteet, tyyli ja tarkat rajaukset).', koko: 6, puoli:'keski', savy:'kelta', kortti:true, },
  //    { x: 9812, otsikko:'Lokaalit kielimallit (Offline-tekoäly omalla koneella)', teksti:[
  //        { rivi: 'Esim. Ollama: Pieniä ja tehokkaita tekoälymalleja voi ladata ja ajaa kokonaan paikallisesti omalla tietokoneella.' },
  //        { rivi: 'Mutta paikallinen laskenta käyttää oman laitteesi sähköä.' },
  //        { rivi: 'Tietoturva: Data ei karkaa opetusmateriaaliksi tai ulkopuolisille palvelimille' },
  //      ], koko: 6, puoli:'vasen', savy:'kelta', kortti:true, },
 //     { x: 9813, otsikko:'Pilvikielimallit & oman aineiston hallinta', teksti:[
  //        { rivi: 'NotebookLM ja oman rajatun aineiston käyttö: RAG (Retrieval-Augmented Generation) eli sitoo kielimallin käyttäjän omiin dokumentteihin.' },
  //        { rivi: 'Muista Opt-out-asetukset myös muissa käyttämässäsi tekoälysovelluksissa' },
 //       ], koko: 6, puoli:'oikea', savy:'kelta', kortti:true, },

 //     { x: 9814, otsikko:'NotebookLM', teksti:'', koko: 6, puoli:'keski', savy:'kelta', kortti:true, },

 //     { x: 9814, otsikko:'"95-malli" & Ketjun hallinta', teksti:[
  //        { rivi: 'Pidä ketjut lyhyinä: Pitkissä keskusteluketjuissa malli lukee koko aiemman historian uudelleen jokaisella viestillä, mikä moninkertaistaa sähkönkulutuksen. Aloita tarvittaessa uusi keskustelu.' },
  //        { rivi: '"<span style="color:#B0CB40">Jos et ole 95 % varma asiasta, kysy ja varmista minulta ennen kuin teet mitään.</span>"' },
  //      ], koko: 6, puoli:'keski', savy:'valko', kortti:true, },



    // ZALARIS-MODUULI: Tekoäly HR:n sivuaivoina / ajattelun GPS
//    { x: 9813, otsikko:'Tekoäly on ajattelun GPS-laite', teksti:[
//        { rivi: 'Navigaattori auttaa löytämään oikean TES-säännön tai kaavan.' },
//        { rivi: 'Se varoittaa ajoissa matkan varrella olevista poikkeamista.' },
//        { rivi: '<span style="color:#B0CB40">Mutta autoa ajat ja päätökset teet aina sinä itse.</span>' }
//      ], muistiinpanot:'Kone hoitaa datan perkaamisen valonnopeudella. Teille jää tulkinta, kontekstin ymmärtäminen ja päätöksenteko.', puoli:'vasen', savy:'kelta', koko: 5, kortti:true, },


    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 9815, otsikko:'Jos tekoäly vapauttaa tunnin säätämisestä, se on tunti lisää elämälle.', teksti:'Tekoäly on erinomainen siinä, mistä haluamme päästä eroon ja huono siinä, mikä antaa tekemiselle tarkoituksen.', muistiinpanot:'"Te ette opiskele täällä tullaksenne hyviksi raporttien kirjoittajiksi, vaan tullaksenne hyviksi ihmisten kohtaajiksi."', puoli:'oikea', savy:'kelta', kortti:true, hahmoAnimaatio:'Sit', koko: 5, },





 //   { x: 9884, otsikko:'Kone kumppanina', teksti:'Tekoäly ja automaatio vievät rutiinit, mutta samalla ne luovat uuden, asiantuntijan roolin. Työmäärä vähenee, mutta samalla saadaan enemmän aikaan.', puoli:'vasen', savy:'kelta' },



  //SCENE:    kaupunki-eder-close
    // ZALARIS-MODUULI: digitaaliset taidot
 //   { x: 9953, otsikko:'Tulevaisuus edellyttää digitaalisia taitoja ja kykyä työskennellä koneen kanssa.', puoli:'oikea', savy:'kelta', kortti:true, },
    // POIS 9.11.2026 (Jarno): ei Oulun kaaressa
//     { x: 10021, otsikko:'Kone ei ajattele', teksti:'…ja ajattelu on kaiken luovuuden lähtökohta', muistiinpanot:'Luovuus ei ole sitä että tekee taidetta vaan myös sitä mitä teette', puoli:'vasen', savy:'kelta', koko: 6, kortti:true, hahmoAnimaatio:'Sit', },


    //SCENE:  kaupunki-eder-distance


    // POIS 9.11.2026 (Jarno): "saarikivi pois"
//     { x: 10390, otsikko:'', teksti:'Katri Saarikivi', lahde:'Video: Verke.org, CC BY 4.0', lahdeKoko: 2, pysty:'ala', puoli:'oikea', savy:'kelta', kortti:true, },   // 28.10.2026 (Jarno): CC-maininta
    // ZALARIS-MODUULI: HUOM x:12390 on Zalariksessa TÄMÄ teksti (ei Katri-videota) - Pohjassa siirretty
    // x:12395:een, jotta molemmat voivat olla samassa tiedostossa. Valitse jompikumpi kopioon.
//    { x: 10395, otsikko:'Rutiinit ja prosessit voidaan automatisoida, mutta työntekijän kokemus huolenpidosta ja arvostuksesta vaatii aina toisen ihmisen. <span style="color:#FBFCE2">Vain aito inhimillinen huomio ja läsnäolo vaikuttavat meihin syvällä.</span>', puoli:'oikea', savy:'kelta', kortti:true, },
    
    // SECTO-MODUULI (10.9.2026, Jarnon oma teksti): yleisön oma 'inhimillinen ydin' heti kilpikonna/jänis-vertailun jälkeen.
//    { x: 10785, otsikko:'"Ajaton muotoilu, uusiutuva koivu ovat supervoimanne tuotoksia"', teksti:'Secto Designin valaisimien inhimillinen ydin: Käsityön merkitys ja uniikki muotoilu, jota algoritmi ei voi simuloida.', puoli:'oikea', savy:'kelta', koko: 6, kortti:true, hahmoAnimaatio:'Sit', },


//SCENE:  kukkulat-eder-muniz-hill

 // POIS 11.11.2026 (Jarno): yleisön enemmistö kulttuurityöntekijöitä, ei opettajia
 //   { x: 10874, tytto: true, /* 10.11.2026 (Jarno): tyttö + Mikael 74–79 */ otsikko:'Nuoret kysyvät tekoälystä teiltä', /* 11.11.2026 (Jarno: A, prosentit vihreällä) */ muistiinpanot:'Huolestaan aikuiselle kertoisi alakoulussa 73 %, toisella asteella 52 %.\nVanhemmilta tietoa 62 % → 24 %. Somesta 15 % → 46 %. Opettajilta 56 % koko ajan. (Itla & Digirauha 2026)\n► Kysymys: "Keneltä olet saanut tietoa tekoälyn käytöstä?" Opettajilta 58 / 58 / 53 % ikäryhmittäin; itse kokeilemalla myös 56 %.', teksti:[ { rivi:'Alakoululaisista <span style="color:#B0CB40;font-weight:700">73 %</span> kertoisi huolestaan aikuiselle, toisella asteella enää <span style="color:#B0CB40;font-weight:700">52 %</span>. Tietoa tekoälystä on saanut opettajilta <span style="color:#B0CB40;font-weight:700">56 %</span>, iästä riippumatta.', viive: 1500 } ], lahde:'Itla & Digirauha 2026 · 11–17 v., N = 1 067', lahdeKoko: 3, puoli:'keski', savy:'kelta', koko: 7, kortti:true },   // OULU 9.11.2026 (kysely A1)   // 9.11.2026 ilta (Jarno: "mene noilla"): selittävä rivi
 //   { x: 10957, teksti:'Ihmisäly: empatiaa, tilannetajua, hiljaista tietoa, jaettua kokemusta ja ympäristön ymmärrystä — kykyä istua toisen ihmisen kanssa hiljaa.<br>:)<br>Tekoäly: työkalu, navigaattori joka auttaa löytämään perille, mutta ei korvaa matkan kokemusta.', koko: 4, puoli:'vasen', savy:'valko', kortti:true, hahmoAnimaatio:'Sit', },
 // POIS 10.11.2026 (Jarno): kommentoitu pois auditoinnin aikana
 //   { x: 11046, muistiinpanot:'Tekoälyttömyys ei tarkoita, että kone heitetään pois. Se tarkoittaa, että valitaan.', otsikko:'Viisas tekoälyttömyys on kykyä valita – <span style="color:#FBFCE2">milloin tekoäly tukee ihmisyyttä ja milloin se heikentää sitä.</span>', puoli:'keski', savy:'kelta', kortti:true, hahmoAnimaatio:'Sit', },

//SCENE:  metsa-eder-muniz 

  //  { x: 11136, otsikko:'Kirjastotyöntekijät = sosiaalisia insinöörejä', muistiinpanot:'Koska tekoälyn myötä kuka tahansa voi tuottaa massoittain uskottavan kuuloista (mutta mahdollisesti täysin virheellistä tai synteettistä) sisältöä, tarvitsemme entistä enemmän luotettavia portinvartijoita – kuten kirjastoja, kustantamoita ja faktantarkistajia – jotka valikoivat ja kuratoivat luotettavaa tietoa\n.', puoli:'vasen', savy:'kelta' },
  //  { x: 11225, otsikko:'Algoritminen lukutaito on uusi kansalaistaito', teksti:'Lukutaidoton on muiden tulkintojen varassa myös digitaalisessa koodin maailmassa. Tekoälyaikana tarvitsemme entistä enemmän luotettavia portinvartijoita – kirjastoja, kustantamoita ja faktantarkistajia.', muistiinpanot:'Koska tekoälyn myötä kuka tahansa voi tuottaa massoittain uskottavan kuuloista (mutta mahdollisesti täysin virheellistä tai synteettistä) sisältöä, tarvitsemme entistä enemmän luotettavia portinvartijoita – kuten kirjastoja, kustantamoita ja faktantarkistajia – jotka valikoivat ja kuratoivat luotettavaa tietoa\n.', puoli:'oikea', savy:'kelta' },
    // POIS 10.11.2026 (Jarno): tyhjä sivu, ei enää tarvita (tyttö mukana 74–79)
  //  { x: 11440, tytto: true, muistiinpanot:'► Ensi kerralla, kun hän kysyy, sanon samat kolme sanaa: en tiedä. Ja sitten: selvitetään yhdessä.' },   // OULU 9.11.2026 (TF 61), ei tekstiä
    // linkki isommaksi (8.9.2026, Jarno: "on presentation Kiitos page, can
    // link be there bigger?") - oma rivi + font-size:1.7em erottaa sen
    // nimi/sähköposti-rivistä, jotta yleisö ehtii huomata/kirjoittaa sen
    // muistiin dian näkyessä.
        // ZALARIS-MODUULI: näyteikkuna - kaikki piilotetut yritysesineet yhdessä (spritesheet, ks. esitys-2d-hahmot.js x:13800)
//    { x: 11390, otsikko:'', lahde:'', puoli:'vasen', savy:'valko', hahmoAnimaatio:'Bark', },
    // FINAALI (6.9.2026, Jarno: "what will be great touch to end
    // presentation... game like screen, Valitse polkusi") - ks. polkupeli-
    // kentän dokumentaatio yllä. Ei otsikko/teksti-kenttiä lainkaan (koko
    // ruutu peittävä oma overlay hoitaa kaiken sisällön, sama käytäntö
    // kuin esim. x:855/x:1365 tyhjillä pysähdyksillä).
    // POIS 28.10.2026 (Jarno): pelisivu, tilalle TF:n loppusivu x:13950
//     { x: 11630, puoli:'keski', savy:'kelta', polkupeli: true },
  //  { x: 11630(vanha, nyt polkupeli käyttää tätä x:ää yllä), otsikko:'Tekoälyn energiankulutus kasvaa nopeasti', teksti:'Yksi Copilot-kehote = n. 4 min 5W LED-valoa', muistiinpanot:'Pitkä ChatGPT-viesti voi vastata noin 20 minuutin 10 watin LED-valon energiankulutusta', puoli:'oikea', savy:'kelta' },
  //  { x: 11780, otsikko:'Tämä taustakuva', teksti:'≈ 1h 20min 5W LED-valoa', muistiinpanot:'Pitkä ChatGPT-viesti voi vastata noin 20 minuutin 10 watin LED-valon energiankulutusta', puoli:'vasen', savy:'kelta' },
  //  { x: 11930, teksti:'Tekoälyllä on kuitenkin merkittävä rooli ympäristöongelmien ratkaisemisessa. Tekoäly tehostaa energiankäyttöä teollisuudessa, liikenteessä ja rakennuksissa, mikä vähentää kulutusta ja päästöjä.', puoli:'vasen', savy:'valko', hahmoZ: -250, hahmoAnimaatio:'Rest_Pose' },

    // ---------------------------------------------------------------------
    // 31.8.2026: Jarno vei tuoreen Keynote-viennin (Zalaris_esitys.pptx,
    // 135 diaa - ks. files/Zalaris_esitys_teksti.md ja muistion §34) joka
    // sisälsi ENEMMÄN sisältöä kuin tämä tiedosto siihen asti. Jarno:
    // "Just add textes to current, then we do matching" - lisätty TÄHÄN
    // (x:9560 jälkeen, EI sekoitettu olemassa olevien 99 pysähdyksen
    // sekaan välttääkseen niiden huolella viritettyjen puoli/savy/koko/
    // hahmoZ/hahmoAnimaatio-arvojen tai 3D-maailman hahmosijoittelun
    // rikkomista) 6 AIDOSTI UUTTA pysähdystä, jotka eivät löytyneet
    // vanhasta datasta (tarkistettu ohjelmallisesti sanajoukko-
    // vertailulla jokaista 135 diaa vastaan, kynnys 50% päällekkäisyys -
    // katso muistion §35 tarkka menetelmä). puoli/savy/koko VASTA
    // ALUSTAVASTI aseteltu tyylin mukaisesti, EI vielä Jarnon itse
    // tarkistamaa - odottaa tekstivastaavuuspassia (kohtaus + lopullinen
    // asettelu) sekä sisällön kertausta.
    //
    // Nämä diat TIETOISESTI JÄTETTY POIS (ei aitoa lisättävää tekstiä,
    // mutta merkitty tähän ettei tieto katoa - hyödyllistä myöhemmin
    // "how to add video" -työlle, ks. muistion avoin lista):
    // - dia 1 "Äänitesti" - testimerkintä, ei sisältöä.
    // - dia 30 "Video: Verke.org CC 4.0, Haastattelijana: Jarno Alastalo /
    //   Esko Valtaoja, Emeritusprofessori" - VIDEOhaastattelun nimikyltti,
    //   ei lainaustekstiä sellaisenaan.
    // - dia 88 "Hi" - täytemerkintä.
    // - dia 107 "Taulukko / Raportti / >" - kaavion/taulukon omia UI-
    //   nappilappuja, ei narratiivia.
    // - dia 120 "Katri Saarikivi, aivotutkija" (muistiinpanot:
    //   "Kontekstin ymmärrys") - toisen VIDEOhaastattelun nimikyltti.
    // - dia 128 "Sosiaalisia insinöörejä" + "Rescue Rabbit" 3D-mallin
    //   attribuutio - lähes identtinen jo olemassa olevan x:8960-
    //   pysähdyksen kanssa (sama muistiinpanoteksti), käsitelty
    //   duplikaattina.
    // - dia 14 "energiankulutus" + pitkä sovellus/järjestelmälista
    //   (ChatGPT/Claude/DeepSeek/...) - sanapilvi-tyyppinen visuaalinen
    //   dia, ei narratiivia lisättäväksi sellaisenaan.

 
    // x:14790 KOMMENTOITU POIS 6.9.2026 (Jarno: "ah sorry, 'jos organisaatiosi'
    // is just old, not part of presentation") - vanhaa 135-dian aineistoa,
    // ei osa esitystä, jätetty tähän vain historian vuoksi (sama käytäntö
    // kuin muillakin tämän lohkon kommentoiduilla dioilla yllä).
    //  { x: 12380, otsikko:'Jos organisaatio luottaa sokeasti pelkkään tekoälyyn tai ulkoistaa prosessit ymmärtämättä niiden logiikkaa, se ei enää ymmärrä, miten lopputuloksiin on päädytty', puoli:'vasen', savy:'kelta' },


    
      // ===== OULU 9.11.2026: ALKU TOOL FAIRIN RYTMILLÄ (TF:n x + 16000, oma metsänauha oulu-tf-metsa) =====
    // POIS 10.11.2026 (Jarno): Gilgameshin paluu lopussa jäi irralliseksi – tyttö (13850) sulkee kehyksen, hyppy poistuu
//     { x: -2545, setri: true, muistiinpanot:'► Gilgamesh ei kysynyt miksi. Ei katsonut kauempaa. Ei etsinyt toista tapaa. Päätti yksin, oman nimensä vuoksi.\n► Nykyajan kuninkaat rakentavat datakeskuksia ja syötteitä. Älkää antako heidän päättää yksin.' },   // OULU: Gilgameshin paluu lopussa (hyppy)
    // POIS 10.11.2026 (Jarno): karsinta
 //   { x: -1090, ylarivi:'Olisin voinut kertoa hänelle:', ylariviPaikka:'yla', puoli:'keski', pysty:'keski', savy:'valko', koko: 10, tyttoAnimaatio: 'confused', muistiinpanot:"► Olisin voinut kertoa hänelle:" },   // OULU TF-alku (TF 1910)
];

// ============================================================================
// PUURO 7.12.2026: rakennettu Jarnon rungon mukaan (SISALTO.md). pois: true = punainen "pois?" laskurin vieressä.
// OULU 9.11.2026: ESITYSJÄRJESTYS (Jarnon kaari, ks. SISALTO.md)
// Sivut pysyvät Pohjan x-paikoillaan (taustat, ylitykset ja kohtaukset
// toimivat), mutta ne kuljetaan tässä järjestyksessä. Iso siirtymä tai
// paluu taaksepäin = hyppy (esitys-2d.html, HYPPY_RAJA), ei rullausta.
// Muuta järjestystä vain tästä listasta.
// ============================================================================
// 9.11.2026 (Jarno: "järjestys sama kuin pohjassa… uusia asioita väliin"): Tool Fairin alku ensin,
// sitten kaikki sivut Pohjan järjestyksessä (x-järjestys). Poikkeukset: Gilgameshin paluu (16455) ennen 13290:aa;
// Jarno 9.11.: taiteilijat (11000) ja murrokset (12090) tamagotchin eteen ("katsotaan toimiiko");
// Lawrence (12240) juuri ennen "Kasvattajat = sosiaalisia insinöörejä" (13810);
// "Sama kone, uusi tehtävä" -ryhmä (9540, 9550, 9560) murrosten (12090) perään (Jarno 9.11.: "siirrä nyt");
// kolme tekoa (11010–11050) hitausosion jälkeen, 12990:n perään (Jarno 9.11.: "hitaus selitetään vasta noiden jälkeen").
// 7.12.2026 (Puuro): järjestys = x (feedback ei-hyppyjä), ei käsin kirjoitettua listaa.
const OULU_JARJESTYS = PYSAHDYKSET.map(p => p.x).sort((a, b) => a - b);
// ============================================================================
// LUKITUT JATKUMOT (9.11.2026): Jarnon hyväksymät ja Pohjassa toimiviksi todetut
// peräkkäiset sivut. Tarkistin (node Pohja/tarkista-esitys.js Oulu) antaa VIRHEEN,
// jos jokin näistä rikkoutuu järjestysmuutoksessa. Lisää tänne aina, kun Jarno
// hyväksyy jatkumon. Älä poista ilman Jarnon päätöstä.
// ============================================================================
const LUKITUT_JATKUMOT = [
  // 7.12.2026 (Puuro): Jarnon runko korvasi Oulun järjestyksen. Voimassa vain Oulun jatkumot, jotka säilyivät ennallaan.
  { nimi: 'Elias', lahde: 'Pohja', x: [7209, 7219] },
  { nimi: 'Lukija → suodatettu elämä', lahde: 'Jarno 9.11. ja runko 7.12.2026', x: [9000, 9109] },
  { nimi: 'Murros → sama kone, uusi tehtävä → 80 %', lahde: 'Jarno 9.11. ja runko 7.12.2026', x: [10090, 10110, 10140] },
  { nimi: 'Oligarkit → raha', lahde: 'Jarno 9.11.: Pohjan järjestys', x: [6000, 6075, 6300] },
];

(function(){
  const paikka = new Map(OULU_JARJESTYS.map((x, i) => [x, i]));
  const ulkona = PYSAHDYKSET.filter(p => !paikka.has(p.x));
  if (ulkona.length) console.warn('OULU_JARJESTYS: listalta puuttuu', ulkona.map(p => p.x));
  const puuttuu = OULU_JARJESTYS.filter(x => !PYSAHDYKSET.some(p => p.x === x));
  if (puuttuu.length) console.warn('OULU_JARJESTYS: sivua ei löydy', puuttuu);
  PYSAHDYKSET.sort((a, b) => (paikka.has(a.x) ? paikka.get(a.x) : 1e9 + a.x) - (paikka.has(b.x) ? paikka.get(b.x) : 1e9 + b.x));
})();

