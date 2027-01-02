export type TarotCard = {
  name: string;
  image: string;
  arcana: "major" | "swords" | "wands" | "cups" | "pentacles";
  meaning: string;
  longMeaning?: string;
  loveMeaning: string;
  workMeaning: string;
  moneyMeaning: string;
  reversedMeaning: string;
  reversedLoveMeaning: string;
  reversedWorkMeaning: string;
  reversedMoneyMeaning: string;
};

const tarotCardData: Omit<
  TarotCard,
  | "loveMeaning"
  | "workMeaning"
  | "moneyMeaning"
  | "reversedMeaning"
  | "reversedLoveMeaning"
  | "reversedWorkMeaning"
  | "reversedMoneyMeaning"
>[] = [
  {
    name: "Narri / The Fool",
    image: "/cards/the_fool.jpg",
    arcana: "major",
    meaning: "Uusia alkuja, seikkailua, spontaaniutta ja rohkeaa luottamusta tuntemattomaan.",
    longMeaning:
      "Narri merkitsee uuden matkan alkua ja avoimuutta sille, mitä et vielä tunne. Kortti kannustaa suhtautumaan mahdollisuuksiin uteliaasti ja luottamaan siihen, että voit oppia matkan varrella. Kaikkea ei tarvitse suunnitella etukäteen, mutta innostuksen rinnalla kannattaa säilyttää terve harkinta: rohkea askel on parhaimmillaan silloin, kun tiedät, mihin olet valmis sitoutumaan. Narri voi viitata myös tarpeeseen päästää irti vanhoista oletuksista ja antaa itsellesi lupa aloittaa alusta.",
  },
  {
    name: "Maagi / The Magician",
    image: "/cards/the_magician.jpg",
    arcana: "major",
    meaning: "Taitoa toteuttaa suunnitelmia, kekseliäisyyttä, voimaa ja inspiroitunutta toimintaa.",
    longMeaning: "Maagi muistuttaa, että sinulla on jo käytössäsi monia tarvittavia taitoja ja välineitä. Keskity siihen, mitä haluat saada aikaan, ja suuntaa energiasi tarkoituksella kohti tavoitetta. Kortti kannustaa aloitteellisuuteen ja luovuuteen, mutta myös rehellisyyteen: vaikutusvaltaa kannattaa käyttää vastuullisesti."
  },
  {
    name: "Ylipapitar / The High Priestess",
    image: "/cards/the_high_priestess.jpg",
    arcana: "major",
    meaning: "Intuitiota, tiedostamatonta tietoa ja salaperäisyyttä.",
    longMeaning: "Ylipapitar liittyy hiljaiseen tietoon, jota ei aina voi perustella heti järjellä. Tilanne saattaa sisältää vielä piilossa olevia puolia, joten maltti ja havainnointi voivat olla kiirehtimistä hyödyllisempiä. Kuuntele intuitiotasi, anna ajatusten selkiytyä ja pidä omat rajasi."
  },
  {
    name: "Ruhtinatar / The Empress",
    image: "/cards/the_empress.jpg",
    arcana: "major",
    meaning: "Hedelmällisyyttä, naisellisuutta, kauneutta ja yhteyttä luontoon.",
    longMeaning: "Ruhtinatar kuvaa hoivaa, luovuutta ja elämän kukoistamista. Se voi viitata projektiin tai suhteeseen, joka tarvitsee huomiota kasvaakseen, tai kehottaa nauttimaan aistillisista ja arkisista hyvistä asioista. Huolehdi myös omasta hyvinvoinnistasi samalla kun annat muille tilaa kasvaa."
  },
  {
    name: "Ruhtinas / The Emperor",
    image: "/cards/the_emperor.jpg",
    arcana: "major",
    meaning: "Auktoriteettia, järjestystä, hallintaa ja vastuullista johtajuutta.",
    longMeaning: "Ruhtinas tuo esiin rakenteiden, suunnitelmallisuuden ja selkeiden rajojen merkityksen. Tilanne voi vaatia vastuunkantoa tai pitkäjänteistä johtamista. Vakaus syntyy parhaimmillaan johdonmukaisuudesta ja oikeudenmukaisuudesta, ei pelkästä kontrollista."
  },
  {
    name: "Ylipappi / The Hierophant",
    image: "/cards/the_hierophant.jpg",
    arcana: "major",
    meaning: "Perinteitä, hengellistä viisautta ja yhteisön sääntöihin sopeutumista.",
    longMeaning: "Ylipappi liittyy opettamiseen, perinteisiin ja yhteisiin arvoihin. Se voi rohkaista etsimään neuvoa luotettavalta opettajalta tai tutustumaan hyväksi havaittuun käytäntöön. Samalla kortti kutsuu pohtimaan, mitkä uskomukset todella tuntuvat omilta ja mitkä ovat vain ulkoa omaksuttuja."
  },
  {
    name: "Rakastavaiset /The Lovers",
    image: "/cards/the_lovers.jpg",
    arcana: "major",
    meaning: "Rakkautta, harmoniaa, ihmissuhteita ja merkityksellisiä valintoja.",
    longMeaning: "Rakastavaiset korostavat yhteyttä, vastavuoroisuutta ja valintoja, jotka vastaavat omia arvoja. Kortti voi kertoa läheisestä suhteesta, mutta myös tärkeästä päätöksestä, jossa sydän ja järki on sovitettava yhteen. Avoin keskustelu ja rehellisyys auttavat rakentamaan kestävää harmoniaa."
  },
  {
    name: "Vaunut / The Chariot",
    image: "/cards/the_chariot.jpg",
    arcana: "major",
    meaning: "Itsehillintää, tahdonvoimaa, voittoa ja päättäväisyyttä.",
    longMeaning: "Vaunut merkitsevät etenemistä, joka vaatii keskittymistä ja ristiriitaisten voimien ohjaamista samaan suuntaan. Sinulla voi olla mahdollisuus saavuttaa tavoite, kun pidät suunnan selkeänä ja toimit johdonmukaisesti. Päättäväisyys auttaa, mutta vältä ajamasta muiden tai omien tarpeidesi yli."
  },
  {
    name: "Voima / Strength",
    image: "/cards/strength.jpg",
    arcana: "major",
    meaning: "Rohkeutta, sisäistä voimaa, itsevarmuutta ja myötätuntoa.",
    longMeaning: "Voima kuvaa lempeää rohkeutta ja kykyä kohdata vaikeat tunteet ilman, että annat niiden hallita toimintaasi. Kärsivällisyys, myötätunto ja luottamus voivat tässä tilanteessa toimia paremmin kuin pakottaminen. Kortti muistuttaa myös siitä, että todellinen vahvuus voi näkyä rauhallisuutena."
  },
  {
    name: "Erakko / The Hermit",
    image: "/cards/the_hermit.jpg",
    arcana: "major",
    meaning: "Itsetutkiskelua, pohdintaa ja oman sisäisen viisauden etsimistä.",
    longMeaning: "Erakko ehdottaa hetkellistä vetäytymistä hälystä, jotta kuulet paremmin omat ajatuksesi. Vastaus ei ehkä löydy muiden neuvoista, vaan rauhallisesta pohdinnasta ja kokemuksen tarkastelusta. Yksinolo voi auttaa selkeyttämään suuntaa, mutta muista palata yhteyteen muiden kanssa, kun olet valmis."
  },
  {
    name: "Kohtalon pyörä / Wheel of Fortune",
    image: "/cards/wheel_of_fortune.jpg",
    arcana: "major",
    meaning: "Elämän kiertokulkua, muutosta ja kohtalon käänteitä.",
    longMeaning: "Kohtalon pyörä kuvaa vaiheita, joissa olosuhteet muuttuvat ja asiat lähtevät liikkeelle odottamattomasti. Kaikkea ei voi hallita, mutta voit vaikuttaa siihen, miten suhtaudut muutokseen ja mihin suuntaan tartut tilaisuuden avautuessa. Kortti muistuttaa, että sekä suotuisat että haastavat vaiheet ovat ohimeneviä."
  },
  {
    name: "Oikeus / Justice",
    image: "/cards/justice.jpg",
    arcana: "major",
    meaning: "Oikeudenmukaisuutta, totuutta ja vastuuta teoistasi.",
    longMeaning: "Oikeus kehottaa katsomaan tilannetta mahdollisimman selkeästi ja punnitsemaan tekojen seurauksia. Rehellisyys, tasapuolisuus ja vastuun ottaminen ovat nyt tärkeitä. Kortti voi viitata myös sopimukseen tai päätökseen, jossa tosiasiat ja kaikkien osapuolten oikeudet on syytä huomioida."
  },
  {
    name: "Hirtetty / The Hanged Man",
    image: "/cards/the_hanged_man.jpg",
    arcana: "major",
    meaning: "Luopumista, irti päästämistä ja asioiden näkemistä uudesta näkökulmasta.",
    longMeaning: "Hirtetty ehdottaa taukoa ja valmiutta tarkastella tilannetta eri kulmasta. Etenemisen viivästyminen ei välttämättä tarkoita epäonnistumista; se voi antaa aikaa ymmärtää, mistä kannattaa päästää irti. Pakottamisen sijaan kokeile hyväksyä hetkellinen epävarmuus ja huomaa, mitä se opettaa."
  },
  {
    name: "Kuolema / Death",
    image: "/cards/death.jpg",
    arcana: "major",
    meaning: "Päättymistä, muutosta ja siirtymää uuteen vaiheeseen.",
    longMeaning: "Kuolema merkitsee jonkin vaiheen päättymistä ja tilan tekemistä uudelle. Muutos voi tuntua haikealta, mutta vanhasta kiinni pitäminen ei aina palvele nykyistä elämääsi. Kortti kannustaa hyväksymään väistämättömän muutoksen ja pohtimaan, mitä haluat ottaa mukaasi seuraavaan vaiheeseen."
  },
  {
    name: "Kohtuus /Temperance",
    image: "/cards/temperance.jpg",
    arcana: "major",
    meaning: "Tasapainoa, kohtuullisuutta ja kärsivällisyyttä.",
    longMeaning: "Kohtuus kutsuu yhdistämään erilaisia tarpeita ja löytämään kestävän rytmin. Tilanne saattaa hyötyä maltillisesta etenemisestä, yhteistyöstä ja siitä, että annat asioille aikaa asettua. Ääripäiden sijaan etsi käytännöllistä tasapainoa, joka tukee hyvinvointiasi pitkällä aikavälillä."
  },
  {
    name: "Paholainen / The Devil",
    image: "/cards/the_devil.jpg",
    arcana: "major",
    meaning: "Sidonnaisuuksia, aineellisuuteen takertumista ja houkutuksia.",
    longMeaning: "Paholainen nostaa esiin sidoksia, tapoja tai houkutuksia, jotka voivat kaventaa valinnanvapauttasi. Kortti ei tuomitse, vaan auttaa huomaamaan, mihin energiaasi tai valtaasi on kiinnittynyt. Kun tunnistat tilanteen ja omat rajasi, voit vähitellen valita toisin."
  },
  {
    name: "Torni / The Tower",
    image: "/cards/the_tower.jpg",
    arcana: "major",
    meaning: "Äkillistä muutosta, mullistusta ja vanhojen rakenteiden hajoamista.",
    longMeaning: "Torni kuvaa äkillistä paljastumista tai muutosta, joka horjuttaa aiempaa käsitystä tilanteesta. Vaikka kokemus voi olla järkyttävä, se saattaa myös paljastaa rakenteen, joka ei enää ollut kestävällä pohjalla. Keskity ensin turvallisuuteen ja käytännön asioihin; uuden suunnan voi rakentaa, kun pöly laskeutuu."
  },
  {
    name: "Tähti / The Star",
    image: "/cards/the_star.jpg",
    arcana: "major",
    meaning: "Toivoa, luottamusta ja uudistumista.",
    longMeaning: "Tähti tuo toivoa ja muistuttaa, että toipuminen voi tapahtua vähitellen. Se kannustaa olemaan uskollinen omalle suunnalle ja antamaan tilaa inspiraatiolle, vaikka kaikki vastaukset eivät olisi vielä selvillä. Pienetkin merkit edistymisestä voivat auttaa palauttamaan luottamusta tulevaan."
  },
  {
    name: "Kuu / The Moon",
    image: "/cards/the_moon.jpg",
    arcana: "major",
    meaning: "Harhakuvia, pelkoja ja epävarmuutta.",
    longMeaning: "Kuu kertoo tilanteesta, jossa kaikki ei ole vielä näkyvissä ja tunteet voivat värittää tulkintaa. Unet, mielikuvitus ja intuitio voivat olla vahvoja, mutta tarkista oletuksesi ennen suuria päätöksiä. Etene rauhassa ja odota, että epäselvät asiat saavat lisää valoa."
  },
  {
    name: "Aurinko / The Sun",
    image: "/cards/the_sun.jpg",
    arcana: "major",
    meaning: "Iloa, menestystä ja myönteistä energiaa.",
    longMeaning: "Aurinko tuo näkyvyyttä, lämpöä ja elinvoimaa. Se voi viitata onnistumiseen tai hetkeen, jolloin oma osaamisesi ja ilosi pääsevät esiin. Nauti edistyksestä ja jaa hyvää energiaa muiden kanssa, samalla kun muistat, että avoimuus auttaa pitämään onnistumisen kestävänä."
  },
  {
    name: "Tuomio / Judgment",
    image: "/cards/judgment.jpg",
    arcana: "major",
    meaning: "Heräämistä, uudistumista ja sisäiseen kutsumukseen vastaamista.",
    longMeaning: "Tuomio merkitsee arvioinnin ja uudelleen suuntautumisen aikaa. Menneitä kokemuksia voi olla hyödyllistä tarkastella rehellisesti, mutta tarkoitus ei ole jäädä syyllisyyteen vaan ymmärtää, mitä olet oppinut. Kortti kannustaa vastaamaan kutsuun, joka tuntuu aidosti omalta."
  },
  {
    name: "Maailma /The World",
    image: "/cards/the_world.jpg",
    arcana: "major",
    meaning: "Päämäärän saavuttamista, onnistumista ja uusien ympyröiden avautumista.",
    longMeaning: "Maailma kertoo tärkeän vaiheen valmistumisesta ja siitä, että olet koonnut kokemuksistasi jotakin kokonaiseksi. Saavutusta kannattaa pysähtyä juhlimaan ennen seuraavan tavoitteen asettamista. Kortti voi myös viitata laajentumiseen, matkustamiseen tai yhteyteen itseäsi suuremman kokonaisuuden kanssa."
  },
  {
    name: "Miekkojen ässä",
    image: "/cards/rwaceswords.jpg",
    arcana: "swords",
    meaning: "Läpimurtoa, kirkasta ajatusta ja rohkeutta puhua totta.",
    longMeaning: "Miekkojen ässä tuo terävän oivalluksen tai mahdollisuuden nähdä asia aiempaa selkeämmin. Se kannustaa nimeämään ongelman, kysymään oikeat kysymykset ja viestimään suoraan. Uusi ajatus voi avata tien eteenpäin, kun sitä tukevat rehellisyys ja harkittu toiminta."
  },
  {
    name: "Miekkojen kaksi",
    image: "/cards/rw02swords.jpg",
    arcana: "swords",
    meaning: "Vaikeaa valintaa, pattitilannetta tai tärkeän totuuden välttelyä.",
    longMeaning: "Miekkojen kaksi kuvaa hetkeä, jolloin vaihtoehtojen välillä on vaikea päättää tai tietoa tuntuu puuttuvan. Päätöksen lykkääminen voi tuoda lyhyen hengähdystauon, mutta pitkään jatkuessaan se ylläpitää pattitilannetta. Yritä tunnistaa, mitä et vielä halua nähdä, ja hanki tarvittaessa lisätietoa."
  },
  {
    name: "Miekkojen kolme",
    image: "/cards/rw03swords.jpg",
    arcana: "swords",
    meaning: "Sydänsurua, surua ja tunteista toipumisen alkua.",
    longMeaning: "Miekkojen kolme kuvaa pettymystä tai menetystä, joka tuntuu erityisesti sydämessä. Tunteiden tunnustaminen ja niille tilan antaminen voi olla ensimmäinen askel kohti toipumista. Kortti ei lupaa kivun katoavan heti, mutta muistuttaa, ettei surua tarvitse kantaa yksin."
  },
  {
    name: "Miekkojen neljä",
    image: "/cards/rw04swords.jpg",
    arcana: "swords",
    meaning: "Lepohetkeä, toipumista ja aikaa ajatusten kokoamiseen.",
    longMeaning: "Miekkojen neljä kehottaa pysähtymään ennen kuin jatkat ponnistelua. Lepo, rauhallinen ympäristö ja ajatusten järjestäminen voivat palauttaa voimia ja auttaa tekemään parempia päätöksiä. Tauko ei ole luovuttamista, vaan tietoinen tapa huolehtia jaksamisesta."
  },
  {
    name: "Miekkojen viisi",
    image: "/cards/rw05swords.jpg",
    arcana: "swords",
    meaning: "Ristiriitoja, tyhjää voittoa ja hintaa, jonka voittaminen hinnalla millä hyvänsä vaatii.",
    longMeaning: "Miekkojen viisi nostaa esiin konfliktin ja sen, että voitto voi jäädä ontoksi, jos se saavutetaan muiden kustannuksella. Mieti, onko riidan jatkamisella enää hyötyä ja mitä sovinto tai tilanteesta poistuminen vaatisi. Omien rajojen pitäminen on tärkeää, mutta yhtä tärkeää on nähdä tilanteen kokonaisvaikutus."
  },
  {
    name: "Miekkojen kuusi",
    image: "/cards/rw06swords.jpg",
    arcana: "swords",
    meaning: "Vaikeuksista eteenpäin siirtymistä kohti rauhallisempaa aikaa.",
    longMeaning: "Miekkojen kuusi kertoo siirtymästä pois kuormittavasta tilanteesta. Kaikki ongelmat eivät ehkä ratkea heti, mutta etäisyyden ottaminen voi auttaa näkemään ne selvemmin ja löytämään rauhallisemman suunnan. Ota mukaasi opit, älä kaikkea vanhaa painolastia."
  },
  {
    name: "Miekkojen seitsemän",
    image: "/cards/rw07swords.jpg",
    arcana: "swords",
    meaning: "Strategiaa, itsenäisyyttä ja tarvetta toimia rehellisesti.",
    longMeaning: "Miekkojen seitsemän liittyy harkittuun strategiaan, itsenäiseen toimintaan ja joskus asioiden salaamiseen. Kysy itseltäsi, suojeletko perustellusti yksityisyyttäsi vai vältteletkö vaikeaa keskustelua. Pitkällä aikavälillä avoimuus ja rehellisyys rakentavat vahvemman pohjan kuin kiertely."
  },
  {
    name: "Miekkojen kahdeksan",
    image: "/cards/rw08swords.jpg",
    arcana: "swords",
    meaning: "Ahtaalle joutumisen tunnetta ja rajoitteita, joita omat pelot voivat ylläpitää.",
    longMeaning: "Miekkojen kahdeksan kuvaa tunnetta, ettei ulospääsyä ole, vaikka kaikki rajoitteet eivät ehkä ole pysyviä. Pelko ja epävarmuus voivat kaventaa näkökenttää, joten aloita tutkimalla yhtä pientä vaihtoehtoa kerrallaan. Tukea pyytämällä voit nähdä mahdollisuuksia, joita et yksin huomannut."
  },
  {
    name: "Miekkojen yhdeksän",
    image: "/cards/rw09swords.jpg",
    arcana: "swords",
    meaning: "Ahdistusta, valvottavaa huolta ja vaikeasti vaiennettavia ajatuksia.",
    longMeaning: "Miekkojen yhdeksän kertoo mieltä painavista ajatuksista ja huolista, jotka saattavat kasvaa erityisesti hiljaisina hetkinä. Kaikki pelätyt seuraukset eivät välttämättä toteudu, joten tosiasioiden ja oletusten erottelu voi auttaa. Puhu huolista luotettavalle ihmiselle ja hae tarvittaessa tukea."
  },
  {
    name: "Miekkojen kymmenen",
    image: "/cards/rw10swords.jpg",
    arcana: "swords",
    meaning: "Kivuliasta loppua, joka raivaa tilaa uudelle alulle.",
    longMeaning: "Miekkojen kymmenen kuvaa raskaan vaiheen päätepistettä ja tunnetta, että voimat ovat vähissä. Loppu voi olla kivulias, mutta se myös merkitsee, ettei samaa suuntaa tarvitse jatkaa loputtomiin. Anna itsellesi aikaa palautua ja keskity ensimmäiseen pieneen askeleeseen kohti uutta."
  },
  {
    name: "Miekkojen lähetti",
    image: "/cards/rwpageswords.jpg",
    arcana: "swords",
    meaning: "Uteliaisuutta, uusia ajatuksia ja innokasta halua oppia.",
    longMeaning: "Miekkojen lähetti tarkkailee, kyselee ja etsii uusia tapoja ymmärtää maailmaa. Kortti voi viitata tärkeään uutiseen tai opiskeluun, mutta myös siihen, että kannattaa tarkistaa tiedot ennen niiden jakamista. Uteliaisuus on vahvuus, kun siihen yhdistyy harkinta."
  },
  {
    name: "Miekkojen ritari",
    image: "/cards/rwknightswords.jpg",
    arcana: "swords",
    meaning: "Nopeaa toimintaa, kunnianhimoa ja tarvetta harkita ennen kuin ryntäät eteenpäin.",
    longMeaning: "Miekkojen ritari toimii nopeasti ja tavoittelee päämääräänsä voimakkaasti. Tilanne voi vaatia rohkeutta ja ripeyttä, mutta ennen päätöstä kannattaa varmistaa, että ymmärrät seuraukset ja kuuntelet myös muita. Selkeä suunta auttaa muuttamaan vauhdin rakentavaksi edistykseksi."
  },
  {
    name: "Miekkojen kuningatar",
    image: "/cards/rwqueenswords.jpg",
    arcana: "swords",
    meaning: "Selkeää arvostelukykyä, itsenäisyyttä ja rehellistä viestintää.",
    longMeaning: "Miekkojen kuningatar edustaa tarkkaa ajattelua ja kykyä ilmaista asiat selkeästi. Hän kannustaa tekemään päätöksiä kokemuksen perusteella ja asettamaan terveitä rajoja. Suoruus voi olla arvokasta, kun sen rinnalla säilyy kunnioitus ja myötätunto."
  },
  {
    name: "Miekkojen kuningas",
    image: "/cards/rwkingswords.jpg",
    arcana: "swords",
    meaning: "Älyllistä auktoriteettia, harkintakykyä ja periaatteellista johtajuutta.",
    longMeaning: "Miekkojen kuningas kuvaa johdonmukaista ajattelua, asiantuntemusta ja päätöksentekoa, joka perustuu perusteluihin. Hän voi merkitä tarvetta ottaa vastuuta tai hakea neuvoa kokeneelta henkilöltä. Käytä valtaasi oikeudenmukaisesti ja pidä mieli avoimena uudelle tiedolle."
  },
  {
    name: "Sauvojen ässä",
    image: "/cards/rwacewands.jpg",
    arcana: "wands",
    meaning: "Inspiraation kipinää, uutta energiaa ja luovaa potentiaalia.",
    longMeaning: "Sauvojen ässä tuo mukanaan aloitteen, joka herättää innostusta ja halun toimia. Se voi olla luova idea, uusi projekti tai elämänalue, johon energia alkaa palata. Tartu kipinään ja anna sille käytännön muoto, mutta varmista samalla, että voimavarasi riittävät."
  },
  {
    name: "Sauvojen kaksi",
    image: "/cards/rw02wands.jpg",
    arcana: "wands",
    meaning: "Tulevaisuuden suunnittelua, vaihtoehtojen punnitsemista ja suunnan valitsemista.",
    longMeaning: "Sauvojen kaksi kuvaa hetkeä, jolloin olet valmis katsomaan nykyistä tilannetta pidemmälle. Suunnittele tavoitteitasi ja vertaa vaihtoehtoja, mutta älä jää odottamaan täydellistä varmuutta. Kun suunta alkaa tuntua omalta, seuraava askel tekee suunnitelmasta todellisen."
  },
  {
    name: "Sauvojen kolme",
    image: "/cards/rw03wands.jpg",
    arcana: "wands",
    meaning: "Laajentumista, tulevaisuuteen katsomista ja aiempien ponnistelujen tuottamaa edistystä.",
    longMeaning: "Sauvojen kolme kertoo, että aiemmin tehty työ alkaa avata uusia näkymiä. Nyt voi olla aika etsiä yhteistyötä, laajentaa suunnitelmia tai valmistautua pidemmän aikavälin mahdollisuuksiin. Edistyminen vaatii yhä kärsivällisyyttä, mutta horisontissa näkyy kasvun varaa."
  },
  {
    name: "Sauvojen neljä",
    image: "/cards/rw04wands.jpg",
    arcana: "wands",
    meaning: "Juhlaa, yhteenkuuluvuutta ja vakaata, tervetullutta hetkeä.",
    longMeaning: "Sauvojen neljä juhlistaa saavutettua välitavoitetta ja ihmisiä, joiden kanssa voit jakaa ilon. Se voi merkitä kodikasta kokoontumista, tervetullutta muutosta tai tunnetta siitä, että olet löytänyt paikkasi. Pysähdy arvostamaan turvallista pohjaa ennen seuraavaa ponnistusta."
  },
  {
    name: "Sauvojen viisi",
    image: "/cards/rw05wands.jpg",
    arcana: "wands",
    meaning: "Kilpailua, ristiriitaisia näkemyksiä ja haasteiden kautta oppimista.",
    longMeaning: "Sauvojen viisi kuvaa erimielisyyttä, kilpailua tai monta yhtäaikaista vaatimusta. Kaikki kitka ei ole haitallista: rakentava väittely voi auttaa kehittämään ideoita ja löytämään oman äänesi. Pyri kuitenkin pitämään keskustelu reiluna ja erottamaan tärkeät kysymykset turhasta vastakkainasettelusta."
  },
  {
    name: "Sauvojen kuusi",
    image: "/cards/rw06wands.jpg",
    arcana: "wands",
    meaning: "Tunnustusta, itsevarmuutta ja ansaittua menestystä.",
    longMeaning: "Sauvojen kuusi liittyy onnistumiseen, näkyvyyteen ja muiden antamaan tunnustukseen. Olet ehkä saanut tärkeän asian valmiiksi tai edennyt tavoitteessasi. Ota kiitos vastaan, mutta muista myös ne ihmiset ja teot, jotka auttoivat sinua saavuttamaan tämän vaiheen."
  },
  {
    name: "Sauvojen seitsemän",
    image: "/cards/rw07wands.jpg",
    arcana: "wands",
    meaning: "Puolensa pitämistä ja itselle tärkeiden asioiden puolustamista.",
    longMeaning: "Sauvojen seitsemän pyytää pitämään kiinni siitä, minkä eteen olet tehnyt työtä. Vastustus voi tuntua väsyttävältä, mutta se ei yksin tarkoita, että olet väärällä tiellä. Valitse taistelusi huolella, ilmaise rajasi selkeästi ja muista suojella myös omaa jaksamistasi."
  },
  {
    name: "Sauvojen kahdeksan",
    image: "/cards/rw08wands.jpg",
    arcana: "wands",
    meaning: "Nopeaa etenemistä, saapuvia uutisia ja kiihtyvää tapahtumien kulkua.",
    longMeaning: "Sauvojen kahdeksan tuo vauhtia tilanteeseen, joka on ehkä aiemmin tuntunut pysähtyneeltä. Viestit, päätökset tai matkat voivat edetä nopeasti, joten ole valmis tarttumaan tilaisuuteen. Pidä kuitenkin tavoitteesi selvänä, jotta kiire ei hajota huomiota liian moneen suuntaan."
  },
  {
    name: "Sauvojen yhdeksän",
    image: "/cards/rw09wands.jpg",
    arcana: "wands",
    meaning: "Sinnikkyyttä, varovaisuutta ja voiman löytämistä vielä yhteen ponnistukseen.",
    longMeaning: "Sauvojen yhdeksän kertoo kokemuksen tuomasta varovaisuudesta ja sitkeydestä jatkaa vastoinkäymisistä huolimatta. Olet saattanut joutua puolustamaan rajojasi jo pitkään, joten tarkista myös, tarvitsetko lepoa tai apua. Valmius ei tarkoita sitä, että sinun pitäisi selvitä kaikesta yksin."
  },
  {
    name: "Sauvojen kymmenen",
    image: "/cards/rw10wands.jpg",
    arcana: "wands",
    meaning: "Raskaita vastuita ja muistutus siitä, että taakkaa kannattaa jakaa.",
    longMeaning: "Sauvojen kymmenen kuvaa tilannetta, jossa vastuuta ja tehtäviä on kertynyt liikaa yhden ihmisen kannettavaksi. Sitoutumisesi on arvokasta, mutta kaikkea ei tarvitse hoitaa itse. Arvioi, mitkä velvollisuudet ovat olennaisia, ja pyydä tai järjestä apua ennen kuin uupumus kasvaa."
  },
  {
    name: "Sauvojen lähetti",
    image: "/cards/rwpagewands.jpg",
    arcana: "wands",
    meaning: "Innostusta, tutkimusmatkailua ja halua kokeilla jotakin uutta.",
    longMeaning: "Sauvojen lähetti tuo uutisen, idean tai kutsun tutkia jotakin innostavaa. Hän muistuttaa, että oppiminen alkaa usein kokeilusta eikä täydellisestä suunnitelmasta. Seuraa uteliaisuuttasi, mutta anna uudelle hankkeelle aikaa kehittyä ennen kuin sitoudut kaikkeen."
  },
  {
    name: "Sauvojen ritari",
    image: "/cards/rwknightwands.jpg",
    arcana: "wands",
    meaning: "Rohkeaa toimintaa, seikkailua ja energiaa, joka tarvitsee selkeän suunnan.",
    longMeaning: "Sauvojen ritari on täynnä liikettä ja halua tarttua tilaisuuteen. Hän kannustaa rohkeuteen ja seikkailuun, mutta muistuttaa, että innostus voi muuttua hätäilyksi, jos suunta puuttuu. Valitse tavoite, joka tuntuu merkitykselliseltä, ja ohjaa energiasi siihen."
  },
  {
    name: "Sauvojen kuningatar",
    image: "/cards/rwqueenwands.jpg",
    arcana: "wands",
    meaning: "Lämmintä itsevarmuutta, itsenäisyyttä ja muiden luovuuden innostamista.",
    longMeaning: "Sauvojen kuningatar yhdistää lämpimän läsnäolon, itsenäisyyden ja rohkean luovuuden. Hän rohkaisee luottamaan omiin kykyihin ja näyttämään innostuksesi avoimesti. Voit vaikuttaa muihin olemalla oma itsesi ja samalla antamalla tilaa myös heidän vahvuuksilleen."
  },
  {
    name: "Sauvojen kuningas",
    image: "/cards/rwkingwands.jpg",
    arcana: "wands",
    meaning: "Ennakkoluulotonta johtajuutta, rohkeita suunnitelmia ja vastuun kantamista.",
    longMeaning: "Sauvojen kuningas katsoo pitkälle ja osaa innostaa muita yhteisen vision äärelle. Kortti kannustaa ottamaan aloitteen ja tekemään suunnitelmista konkreettisia. Johtajuus toimii parhaiten, kun rohkeiden tavoitteiden rinnalla on kuuntelemista, suunnittelua ja vastuun jakamista."
  },
  {
    name: "Maljojen ässä",
    image: "/cards/rwacecups.jpg",
    arcana: "cups",
    meaning: "Tunne-elämän uudistumista, myötätuntoa ja sydämellisen yhteyden alkua.",
    longMeaning: "Maljojen ässä avaa tilaa uusille tunteille, läheisyydelle tai luovalle inspiraatiolle. Se voi merkitä uuden suhteen alkua, sovintoa tai syvempää yhteyttä itseesi. Ota tunteet vastaan avoimesti ja huolehdi siitä, että annat myös omille tarpeillesi tilaa."
  },
  {
    name: "Maljojen kaksi",
    image: "/cards/rw02cups.jpg",
    arcana: "cups",
    meaning: "Keskinäistä vetovoimaa, kumppanuutta ja huomaavaista kohtaamista.",
    longMeaning: "Maljojen kaksi korostaa vastavuoroista yhteyttä ja halua kohdata toinen tasavertaisesti. Se voi viitata romanttiseen suhteeseen, ystävyyteen tai toimivaan yhteistyöhön. Luottamus vahvistuu, kun molemmat osapuolet ilmaisevat tarpeensa ja pitävät huolta yhteisestä tasapainosta."
  },
  {
    name: "Maljojen kolme",
    image: "/cards/rw03cups.jpg",
    arcana: "cups",
    meaning: "Ystävyyttä, yhteistä iloa ja yhdessä juhlimista.",
    longMeaning: "Maljojen kolme kutsuu jakamaan iloa ystävien ja läheisten kanssa. Yhteisön tuki voi auttaa palauttamaan keveyttä ja muistuttaa, ettei kaikkea tarvitse tehdä yksin. Juhlan keskellä kannattaa myös huomata, ketkä ovat olleet rinnallasi tärkeissä vaiheissa."
  },
  {
    name: "Maljojen neljä",
    image: "/cards/rw04cups.jpg",
    arcana: "cups",
    meaning: "Tyytymättömyyttä tai vetäytymistä sekä tilaisuutta huomata, mitä sinulle tarjotaan.",
    longMeaning: "Maljojen neljä kuvaa tyytymättömyyttä tai tunnetta siitä, ettei mikään tarjolla oleva vaihtoehto innosta. Vetäytyminen voi auttaa ymmärtämään, mitä oikeasti kaipaat, mutta se voi myös saada ohittamaan uuden mahdollisuuden. Tarkastele tilannetta rauhassa ja kysy, mikä pieni muutos voisi palauttaa kiinnostuksen."
  },
  {
    name: "Maljojen viisi",
    image: "/cards/rw05cups.jpg",
    arcana: "cups",
    meaning: "Pettymystä ja surua, mutta myös jäljellä olevaa toivoa.",
    longMeaning: "Maljojen viisi suuntaa huomion siihen, mikä on mennyt pieleen tai mitä olet menettänyt. Surulle on tärkeää antaa tilaa, mutta kaikki ei välttämättä ole kadonnut: jäljellä olevat suhteet ja mahdollisuudet voivat tarjota tukea. Kun olet valmis, voit vähitellen kääntyä niitä kohti."
  },
  {
    name: "Maljojen kuusi",
    image: "/cards/rw06cups.jpg",
    arcana: "cups",
    meaning: "Nostalgiaa, ystävällisyyttä ja muistoja yksinkertaisemmista ajoista.",
    longMeaning: "Maljojen kuusi liittyy menneisiin muistoihin, ystävällisyyteen ja tuttuuden tuomaan lämpöön. Vanha yhteys tai aiempi kokemus voi palata mieleen ja auttaa ymmärtämään nykyhetkeä. Nauti hyvistä muistoista, mutta tarkista, että teet tämän päivän valinnat nykyisten tarpeidesi mukaan."
  },
  {
    name: "Maljojen seitsemän",
    image: "/cards/rw07cups.jpg",
    arcana: "cups",
    meaning: "Houkuttelevia vaihtoehtoja ja tarvetta erottaa unelmat todellisuudesta.",
    longMeaning: "Maljojen seitsemän tarjoaa runsaasti haaveita ja vaihtoehtoja, joista kaikki eivät ole yhtä realistisia tai omien arvojesi mukaisia. Ennen päätöstä selvitä, mitä kukin mahdollisuus vaatii käytännössä. Mielikuvitus auttaa näkemään uusia polkuja, kun sitä tasapainottaa selkeä arviointi."
  },
  {
    name: "Maljojen kahdeksan",
    image: "/cards/rw08cups.jpg",
    arcana: "cups",
    meaning: "Luopumista siitä, mikä ei enää tunnu täyttävältä, ja syvemmän merkityksen etsimistä.",
    longMeaning: "Maljojen kahdeksan kuvaa päätöstä lähteä tilanteesta, joka näyttää ulospäin riittävältä mutta ei enää vastaa sisäisiä tarpeitasi. Muutos voi olla haikea, vaikka se olisi oikea. Anna itsellesi lupa etsiä syvempää merkitystä ja etene askel kerrallaan kohti sitä."
  },
  {
    name: "Maljojen yhdeksän",
    image: "/cards/rw09cups.jpg",
    arcana: "cups",
    meaning: "Tyytyväisyyttä, kiitollisuutta ja toiveen täyttymistä.",
    longMeaning: "Maljojen yhdeksän kertoo tyytyväisyydestä ja siitä, että jokin sinulle tärkeä toive voi olla lähempänä toteutumista. Pysähdy huomaamaan, mitä olet jo saanut aikaan ja mistä voit olla kiitollinen. Kortti muistuttaa myös, että todellinen tyytyväisyys rakentuu omien arvojen, ei pelkän ulkoisen menestyksen varaan."
  },
  {
    name: "Maljojen kymmenen",
    image: "/cards/rw10cups.jpg",
    arcana: "cups",
    meaning: "Tunne-elämän harmoniaa, kestäviä siteitä ja yhteistä onnea.",
    longMeaning: "Maljojen kymmenen kuvaa yhteenkuuluvuutta, turvallisia suhteita ja jaettua iloa. Se voi nostaa esiin perheen, ystäväpiirin tai yhteisön merkityksen hyvinvoinnillesi. Harmonia ei tarkoita täydellisyyttä, vaan halua rakentaa yhteyttä, jossa jokainen voi tuntea olevansa arvostettu."
  },
  {
    name: "Maljojen lähetti",
    image: "/cards/rwpagecups.jpg",
    arcana: "cups",
    meaning: "Herkkyyttä, mielikuvitusta ja odottamatonta sydämellistä viestiä.",
    longMeaning: "Maljojen lähetti tuo mukanaan herkän viestin, luovan idean tai tunteen, jota kannattaa kuunnella. Hän kannustaa suhtautumaan maailmaan avoimesti ja ilmaisemaan itseään lempeästi. Pidä mielikuvitus elävänä, mutta tarkista samalla, että tulkitset toisten viestit realistisesti."
  },
  {
    name: "Maljojen ritari",
    image: "/cards/rwknightcups.jpg",
    arcana: "cups",
    meaning: "Romantiikkaa, viehätysvoimaa ja ihanteen seuraamista avoimin mielin.",
    longMeaning: "Maljojen ritari seuraa sydäntään ja lähestyy asioita mielikuvituksella sekä hienotunteisuudella. Hän voi merkitä romanttista elettä, sovintoa tai kutsua luovaan toimintaan. Ihanteita kannattaa vaalia, mutta muista nähdä myös todellinen ihminen ja tilanne haavekuvien takana."
  },
  {
    name: "Maljojen kuningatar",
    image: "/cards/rwqueencups.jpg",
    arcana: "cups",
    meaning: "Empatiaa, tunne-elämän viisautta ja huolenpitoa omat tarpeet huomioiden.",
    longMeaning: "Maljojen kuningatar osaa kuunnella tunteita ja tarjota myötätuntoa ilman kiirettä korjata kaikkea. Kortti kannustaa luottamaan tunneälyyn ja suhtautumaan itseesi yhtä lempeästi kuin muihin. Huolenpito pysyy tasapainossa, kun muistat myös omat rajasi ja tarpeesi."
  },
  {
    name: "Maljojen kuningas",
    image: "/cards/rwkingcups.jpg",
    arcana: "cups",
    meaning: "Tunne-elämän tasapainoa, kärsivällisyyttä ja myötätuntoista johtajuutta.",
    longMeaning: "Maljojen kuningas kuvaa kykyä pysyä rauhallisena voimakkaiden tunteiden keskellä. Hän osaa ottaa toiset huomioon ja tehdä harkittuja päätöksiä ilman tunteiden kieltämistä. Kortti voi kannustaa tarjoamaan tukea tai etsimään neuvoa ihmiseltä, joka yhdistää viisauden ja myötätunnon."
  },
  {
    name: "Pentaakkelien ässä",
    image: "/cards/rwacepentacles.jpg",
    arcana: "pentacles",
    meaning: "Lupaavaa käytännön tilaisuutta, aineellista kasvua tai uutta alkua.",
    longMeaning: "Pentaakkelien ässä tuo esiin konkreettisen mahdollisuuden, joka voi liittyä työhön, opiskeluun, kotiin tai talouteen. Tilaisuus tarvitsee käytännön huomiota ja johdonmukaista hoitamista kasvaakseen. Aloita realistisesti ja rakenna kestävää perustaa sen sijaan, että odottaisit välitöntä tulosta."
  },
  {
    name: "Pentaakkelien kaksi",
    image: "/cards/rw02pentacles.jpg",
    arcana: "pentacles",
    meaning: "Muuttuvien tärkeysjärjestysten, vastuiden ja voimavarojen tasapainottamista.",
    longMeaning: "Pentaakkelien kaksi kuvaa arjen joustavuutta, kun monta asiaa vaatii huomiota yhtä aikaa. Kaikkea ei tarvitse hallita täydellisesti, mutta omien voimavarojen seuraaminen auttaa pitämään kokonaisuuden kasassa. Aseta tärkeysjärjestys ja tee muutoksia, kun olosuhteet vaihtuvat."
  },
  {
    name: "Pentaakkelien kolme",
    image: "/cards/rw03pentacles.jpg",
    arcana: "pentacles",
    meaning: "Yhteistyötä, ammattitaidon kehittämistä ja huolellista rakentamista.",
    longMeaning: "Pentaakkelien kolme korostaa osaamisen kehittämistä ja eri ihmisten taitojen yhdistämistä. Työn laatu paranee, kun tavoitteet ovat selkeät ja palautetta uskalletaan antaa sekä vastaanottaa. Kortti kannustaa arvostamaan omaa ammattitaitoasi ja tekemään yhteistyötä niiden kanssa, jotka täydentävät osaamistasi."
  },
  {
    name: "Pentaakkelien neljä",
    image: "/cards/rw04pentacles.jpg",
    arcana: "pentacles",
    meaning: "Turvallisuutta ja säästämistä sekä tarvetta varoa liiallista kiinnipitämistä.",
    longMeaning: "Pentaakkelien neljä liittyy turvallisuuden rakentamiseen ja resurssien suojelemiseen. Säästäväisyys voi olla tarpeen, mutta liiallinen kontrolli tai pelko menettämisestä voi estää kasvua ja jakamista. Pohdi, mikä tuo todellista turvaa ja missä voisit hellittää otetta hieman."
  },
  {
    name: "Pentaakkelien viisi",
    image: "/cards/rw05pentacles.jpg",
    arcana: "pentacles",
    meaning: "Vaikeuksia tai turvattomuutta, mutta myös saatavilla olevaa tukea.",
    longMeaning: "Pentaakkelien viisi kuvaa niukkuuden, ulkopuolisuuden tai epävarmuuden kokemusta. Vaikeassa tilanteessa avun pyytäminen voi tuntua raskaalta, mutta tukea saattaa olla lähempänä kuin huomaat. Kortti rohkaisee ottamaan ensimmäisen yhteydenoton ja suhtautumaan itseesi myötätuntoisesti."
  },
  {
    name: "Pentaakkelien kuusi",
    image: "/cards/rw06pentacles.jpg",
    arcana: "pentacles",
    meaning: "Anteliaisuutta, avun vastaanottamista ja tasapainon luomista jakamalla.",
    longMeaning: "Pentaakkelien kuusi käsittelee antamisen ja vastaanottamisen tasapainoa. Se voi kertoa avusta, reilusta korvauksesta tai mahdollisuudesta jakaa omia voimavaroja. Anteliaisuus on kestävää, kun se perustuu omiin mahdollisuuksiisi eikä vaadi sinua unohtamaan omia tarpeitasi."
  },
  {
    name: "Pentaakkelien seitsemän",
    image: "/cards/rw07pentacles.jpg",
    arcana: "pentacles",
    meaning: "Kärsivällisyyttä, edistymisen arviointia ja tulosten kypsymistä rauhassa.",
    longMeaning: "Pentaakkelien seitsemän muistuttaa, että merkittävät tulokset vaativat usein aikaa. Pysähdy arvioimaan, mihin työsi on johtanut ja palveleeko nykyinen suunnitelma yhä tavoitettasi. Kärsivällisyys ei tarkoita passiivisuutta: tarvittaessa voit muuttaa lähestymistapaa ja jatkaa sitten johdonmukaisesti."
  },
  {
    name: "Pentaakkelien kahdeksan",
    image: "/cards/rw08pentacles.jpg",
    arcana: "pentacles",
    meaning: "Harjoittelua, omistautumista ja taitojen määrätietoista kehittämistä.",
    longMeaning: "Pentaakkelien kahdeksan kuvaa keskittymistä ja taitojen hiomista työn kautta. Edistyminen syntyy pienistä toistoista, laadukkaasta palautteesta ja halusta oppia myös virheistä. Kortti kannustaa sitoutumaan harjoitteluun, mutta pitämään huolta siitä, että työ ja lepo pysyvät tasapainossa."
  },
  {
    name: "Pentaakkelien yhdeksän",
    image: "/cards/rw09pentacles.jpg",
    arcana: "pentacles",
    meaning: "Itsenäisyyttä, ansaittua hyvinvointia ja työn tuloksista nauttimista.",
    longMeaning: "Pentaakkelien yhdeksän juhlistaa itsenäisyyttä ja oman työn hedelmiä. Se voi viitata aikaan, jolloin voit nauttia rakentamastasi vakaudesta ja arvostaa omaa osaamistasi. Hyvinvointi ei ole vain saavutuksia, vaan myös kykyä antaa itsellesi lupa levätä ja nauttia."
  },
  {
    name: "Pentaakkelien kymmenen",
    image: "/cards/rw10pentacles.jpg",
    arcana: "pentacles",
    meaning: "Pitkäaikaista turvaa, perheen juuria ja ajan myötä rakentuvaa perintöä.",
    longMeaning: "Pentaakkelien kymmenen liittyy pitkäjänteisesti rakennettuun turvallisuuteen ja sukupolvien välisiin siteisiin. Se voi nostaa esiin perheen, yhteisen omaisuuden tai arvoja, joita haluat välittää eteenpäin. Kestävä perintö syntyy aineellisten asioiden lisäksi huolenpidosta, tiedosta ja yhteisistä kokemuksista."
  },
  {
    name: "Pentaakkelien lähetti",
    image: "/cards/rwpagepentacles.jpg",
    arcana: "pentacles",
    meaning: "Uutta käytännön tavoitetta, uteliaisuutta ja halua oppia.",
    longMeaning: "Pentaakkelien lähetti lähestyy uusia taitoja ja tavoitteita uteliaasti mutta käytännönläheisesti. Hän voi viitata opiskeluun, työhön tai ideaan, joka vaatii ensimmäisiä konkreettisia askelia. Ole valmis oppimaan perusteet huolella ja anna suunnitelman kasvaa kokemuksen myötä."
  },
  {
    name: "Pentaakkelien ritari",
    image: "/cards/rwknightpentacles.jpg",
    arcana: "pentacles",
    meaning: "Luotettavuutta, kärsivällisyyttä ja tasaista etenemistä kohti tavoitetta.",
    longMeaning: "Pentaakkelien ritari arvostaa rutiinia, vastuuta ja huolellista tekemistä. Nopeiden tulosten sijaan hän rakentaa luottamusta sillä, että pitää lupauksensa ja jatkaa sovittua työtä. Kortti kannustaa etenemään vakaasti, mutta muistuttaa välillä tarkistamaan, ettei varovaisuus muutu tarpeettomaksi pysähtyneisyydeksi."
  },
  {
    name: "Pentaakkelien kuningatar",
    image: "/cards/rwqueenpentacles.jpg",
    arcana: "pentacles",
    meaning: "Käytännönläheistä huolenpitoa, kekseliäisyyttä ja viihtyisän kodin luomista.",
    longMeaning: "Pentaakkelien kuningatar yhdistää käytännöllisyyden, lämpimän huolenpidon ja kyvyn luoda turvallista ympäristöä. Hän muistuttaa, että arjen pienet teot voivat olla merkittäviä rakkauden ja vakauden osoituksia. Huolehdi muista, mutta varaa aikaa myös omalle palautumisellesi."
  },
  {
    name: "Pentaakkelien kuningas",
    image: "/cards/rwkingpentacles.jpg",
    arcana: "pentacles",
    meaning: "Aineellista viisautta, vakautta ja vastuullisesti rakennettua menestystä.",
    longMeaning: "Pentaakkelien kuningas kuvaa vastuullisesti rakennettua vakautta ja taitoa hallita aineellisia resursseja. Hän suosii pitkäaikaisia ratkaisuja, jotka hyödyttävät sekä itseä että ympärillä olevia. Kortti kannustaa käyttämään kokemusta harkiten ja mittaamaan menestystä myös sillä, millaista turvaa ja luottamusta luot muille."
  }
];

const tarotContextMeanings: Record<
  string,
  Pick<TarotCard, "loveMeaning" | "workMeaning" | "moneyMeaning">
> = {
  "Narri / The Fool": {
    loveMeaning: "Rakkaudessa Narri avaa oven uudelle tuttavuudelle tai suhteessa raikkaalle vaiheelle. Ole avoin, mutta tutustu toiseen rauhassa.",
    workMeaning: "Työssä kortti kannustaa kokeilemaan uutta suuntaa tai ideaa. Aloita innokkaasti ja selvitä samalla, mitä sitoutuminen käytännössä vaatii.",
    moneyMeaning: "Taloudessa Narri voi merkitä uutta mahdollisuutta tai impulsiivista päätöstä. Pidä pieni turvavara ennen kuin otat taloudellisen riskin.",
  },
  "Maagi / The Magician": {
    loveMeaning: "Rakkaudessa Maagi rohkaisee ilmaisemaan kiinnostuksesi selkeästi ja luomaan yhteyttä omilla vahvuuksillasi. Varmista, että viehätys ja sanat vastaavat aitoja aikomuksiasi.",
    workMeaning: "Työssä sinulla on taitoja ja välineitä edistää tärkeää hanketta. Aloitteellisuus, viestintä ja keskittyminen voivat muuttaa idean konkreettiseksi tulokseksi.",
    moneyMeaning: "Rahaan liittyen Maagi kannustaa käyttämään osaamistasi uusien tulonlähteiden tai ratkaisujen löytämiseen. Suunnittele huolellisesti äläkä luota pelkkiin lupauksiin.",
  },
  "Ylipapitar / The High Priestess": {
    loveMeaning: "Rakkaudessa Ylipapitar kehottaa kuuntelemaan tunteita ja huomioimaan myös sen, mitä ei sanota ääneen. Anna luottamuksen rakentua ennen johtopäätöksiä.",
    workMeaning: "Työssä kaikki tieto ei ehkä ole vielä näkyvissä. Havainnoi, tutki taustoja ja odota oikeaa hetkeä ennen kuin paljastat suunnitelmasi.",
    moneyMeaning: "Taloudessa kortti pyytää perehtymään yksityiskohtiin ja kuuntelemaan varovaisuuttasi. Älä tee sijoitus- tai ostospäätöstä epäselvien tietojen varassa.",
  },
  "Ruhtinatar / The Empress": {
    loveMeaning: "Rakkaudessa Ruhtinatar tuo lämpöä, läheisyyttä ja hoivaa. Suhde voi kasvaa, kun molemmat tuntevat olonsa arvostetuiksi ja saavat olla omia itsejään.",
    workMeaning: "Työssä luova idea voi alkaa kukoistaa, kun sille annetaan aikaa ja tukea. Yhteistyö ja kannustava ilmapiiri vahvistavat tuloksia.",
    moneyMeaning: "Rahassa kortti liittyy kasvuun, mukavuuteen ja resurssien viisaaseen hoitamiseen. Nauti hyvästä, mutta vältä kuluttamasta yli omien mahdollisuuksiesi.",
  },
  "Ruhtinas / The Emperor": {
    loveMeaning: "Rakkaudessa Ruhtinas korostaa luotettavuutta ja selkeitä rajoja. Vakaus vahvistuu, kun huolenpito ei muutu kontrolloinniksi.",
    workMeaning: "Työssä tarvitaan järjestystä, vastuunkantoa ja johdonmukaista johtamista. Selkeät tavoitteet auttavat viemään suunnitelman käytäntöön.",
    moneyMeaning: "Taloudessa kortti kannustaa budjetointiin ja pitkän aikavälin suunnitteluun. Vakaat rakenteet tuovat turvaa, kun päätökset perustuvat realistisiin tietoihin.",
  },
  "Ylipappi / The Hierophant": {
    loveMeaning: "Rakkaudessa Ylipappi voi viitata yhteisiin arvoihin tai vakavampaan sitoutumiseen. Keskustelkaa siitä, millaiset odotukset ja perinteet tuntuvat teistä omilta.",
    workMeaning: "Työssä opiskelu, mentorointi tai vakiintuneiden toimintatapojen hyödyntäminen voi auttaa. Pyydä neuvoa luotettavalta osaajalta ja arvioi samalla uusia ideoita avoimesti.",
    moneyMeaning: "Raha-asioissa turvalliset ja hyväksi havaitut käytännöt ovat nyt hyödyksi. Harkitse asiantuntijan neuvoa ennen merkittäviä taloudellisia sitoumuksia.",
  },
  "Rakastavaiset /The Lovers": {
    loveMeaning: "Rakkaudessa Rakastavaiset kuvaa vahvaa yhteyttä ja vastavuoroista valintaa. Rehellinen keskustelu auttaa rakentamaan suhdetta yhteisten arvojen varaan.",
    workMeaning: "Työssä onnistuminen voi riippua tärkeästä valinnasta tai toimivasta kumppanuudesta. Valitse suunta, joka vastaa periaatteitasi, älä vain muiden odotuksia.",
    moneyMeaning: "Taloudessa päätös kannattaa tehdä yhdessä niiden kanssa, joihin se vaikuttaa. Punnitse vaihtoehtoja arvojesi ja pitkän aikavälin tavoitteidesi kautta.",
  },
  "Vaunut / The Chariot": {
    loveMeaning: "Rakkaudessa Vaunut auttavat viemään suhdetta eteenpäin, jos molemmat haluavat samaa suuntaa. Pidä tavoitteet yhteisinä äläkä yritä hallita toista.",
    workMeaning: "Työssä määrätietoisuus auttaa voittamaan esteitä ja saavuttamaan tavoitteen. Keskity olennaiseen ja ohjaa kilpailuhenkisyys rakentavaan tekemiseen.",
    moneyMeaning: "Taloudessa suunnitelmallinen eteneminen voi parantaa tilannetta. Pidä menot hallinnassa ja vältä tekemästä kiireisiä päätöksiä voiton tavoittelussa.",
  },
  "Voima / Strength": {
    loveMeaning: "Rakkaudessa Voima korostaa kärsivällisyyttä, lempeyttä ja luottamusta. Vaikea keskustelu voi lähentää, kun molemmat kohtaavat toisensa kunnioittavasti.",
    workMeaning: "Työssä sisäinen sitkeys auttaa ratkaisemaan haastavan tilanteen ilman tarpeetonta vastakkainasettelua. Rauhallinen itsevarmuus tekee osaamisesi näkyväksi.",
    moneyMeaning: "Raha-asioissa itsehillintä auttaa pitämään suunnitelmasta kiinni. Suhtaudu huoliin lempeästi ja rakenna turvallisuutta pienillä johdonmukaisilla päätöksillä.",
  },
  "Erakko / The Hermit": {
    loveMeaning: "Rakkaudessa Erakko voi kertoa oman tilan tarpeesta tai rauhallisesta itsensä tutkimisesta. Vetäytyminen auttaa, kun siitä myös viestitään toiselle.",
    workMeaning: "Työssä itsenäinen keskittyminen tai kokeneen mentorin neuvo voi selkeyttää suuntaa. Ota aikaa pohtia, mikä työ tuntuu aidosti merkitykselliseltä.",
    moneyMeaning: "Taloudessa harkinta ja omien tavoitteiden arviointi ovat hyödyksi. Vältä vertailua muihin ja tee päätökset oman tilanteesi pohjalta.",
  },
  "Kohtalon pyörä / Wheel of Fortune": {
    loveMeaning: "Rakkaudessa olosuhteet voivat muuttua tai suhde siirtyä uuteen vaiheeseen. Joustavuus auttaa kohtaamaan käänteen ilman, että yrität hallita kaikkea.",
    workMeaning: "Työssä uusi mahdollisuus tai odottamaton muutos voi avata toisen suunnan. Tartu tilaisuuteen harkiten ja varaudu mukauttamaan suunnitelmaa.",
    moneyMeaning: "Taloudessa vaihtelut ovat mahdollisia, joten vältä laskemasta kaiken yhden oletuksen varaan. Pidä varasuunnitelma ja suhtaudu onnenpotkuihin maltilla.",
  },
  "Oikeus / Justice": {
    loveMeaning: "Rakkaudessa Oikeus pyytää tasapuolisuutta ja rehellisyyttä. Suhde vahvistuu, kun vastuut ja odotukset ovat molemmille selvät.",
    workMeaning: "Työssä päätöksiä kannattaa tarkastella tosiasioiden ja oikeudenmukaisuuden kautta. Sopimukset ja vastuut on hyvä lukea huolellisesti.",
    moneyMeaning: "Taloudessa kortti kehottaa hoitamaan velvoitteet täsmällisesti ja tekemään perusteltuja ratkaisuja. Tarkista ehdot ennen sopimusten hyväksymistä.",
  },
  "Hirtetty / The Hanged Man": {
    loveMeaning: "Rakkaudessa tauko tai uuden näkökulman etsiminen voi auttaa ymmärtämään suhteen tarpeita. Älä uhraa omia rajojasi vain rauhan säilyttämiseksi.",
    workMeaning: "Työssä viivästys voi antaa aikaa arvioida, onko nykyinen lähestymistapa toimiva. Kokeile katsoa ongelmaa toisen henkilön näkökulmasta.",
    moneyMeaning: "Taloudessa kannattaa välttää hätiköityjä ratkaisuja ja tarkastella tilannetta uudesta kulmasta. Joskus odottaminen tai prioriteettien muuttaminen auttaa.",
  },
  "Kuolema / Death": {
    loveMeaning: "Rakkaudessa jokin vanha toimintatapa voi päättyä, jotta suhteelle syntyy tilaa muuttua. Muutos vaatii rehellisyyttä siitä, mikä ei enää toimi.",
    workMeaning: "Työssä päättyvä vaihe voi vapauttaa tilaa uudelle suunnalle tai roolille. Päätä keskeneräiset asiat ja vie opit mukanasi seuraavaan vaiheeseen.",
    moneyMeaning: "Taloudessa vanha suunnitelma tai kulutustapa saattaa kaivata perusteellista uudistamista. Luovu siitä, mikä ei enää palvele tavoitteitasi, ja rakenna uusi pohja.",
  },
  "Kohtuus /Temperance": {
    loveMeaning: "Rakkaudessa Kohtuus auttaa sovittamaan yhteen erilaisia tarpeita ja löytämään rauhallisen rytmin. Kärsivällisyys ja kompromissit tukevat läheisyyttä.",
    workMeaning: "Työssä yhteistyö ja tasainen eteneminen tuottavat kestävää tulosta. Yhdistä eri vahvuuksia ja vältä äärimmäisiä ratkaisuja.",
    moneyMeaning: "Rahassa tasapainoinen budjetti ja maltillinen suunnittelu auttavat. Etsi säästämisen ja kohtuullisen nautinnon välistä itsellesi sopiva linja.",
  },
  "Paholainen / The Devil": {
    loveMeaning: "Rakkaudessa Paholainen nostaa esiin riippuvuuden, mustasukkaisuuden tai epätasapainoisen vallankäytön mahdollisuuden. Tunnista rajasi ja pyri rakentamaan yhteys, jossa molemmilla on valinnanvapaus.",
    workMeaning: "Työssä huomioi, sitooko sinua haitallinen tapa tai pelkkä aseman ja suoritusten tavoittelu. Tunnista vaikutusvaltasi ja aseta itsellesi terveet rajat.",
    moneyMeaning: "Taloudessa kortti varoittaa velkakierteestä, impulssiostoksista tai rahaan liittyvästä kontrollista. Tarkastele tapojasi rehellisesti ja hae tukea, jos tilanne tuntuu vaikealta hallita.",
  },
  "Torni / The Tower": {
    loveMeaning: "Rakkaudessa äkillinen paljastus tai muutos voi horjuttaa vanhaa käsitystä suhteesta. Rehellinen keskustelu auttaa näkemään, mitä voidaan rakentaa uudelleen.",
    workMeaning: "Työssä odottamaton rakennemuutos voi pakottaa arvioimaan suunnitelmia. Keskity ensin siihen, mikä on varmaa, ja tee seuraavat päätökset tiedon karttuessa.",
    moneyMeaning: "Taloudessa vältä nojaamasta hauraaseen suunnitelmaan ja tarkista riskit. Yllättävä meno voi vaatia käytännön järjestelyjä ja varasuunnitelmaa.",
  },
  "Tähti / The Star": {
    loveMeaning: "Rakkaudessa Tähti tuo toivoa ja auttaa palauttamaan luottamusta. Avoimuus ja lempeä rehellisyys voivat vahvistaa yhteyttä vähitellen.",
    workMeaning: "Työssä inspiraatio ja selkeä pitkän aikavälin visio auttavat löytämään suuntaa. Jaa ideasi ja tee niistä konkreettinen suunnitelma.",
    moneyMeaning: "Taloudessa tulevaisuuteen voi suhtautua luottavaisemmin, kun tavoitteet ovat realistisia. Pienet johdonmukaiset teot rakentavat vakaampaa tilannetta.",
  },
  "Kuu / The Moon": {
    loveMeaning: "Rakkaudessa tunteet voivat olla voimakkaita ja tilanteen todellinen laita vielä epäselvä. Kuuntele intuitiotasi, mutta tarkista oletukset avoimella keskustelulla.",
    workMeaning: "Työssä kaikki tieto ei ehkä ole näkyvissä tai oma epävarmuus vaikuttaa tulkintaan. Selvitä faktat ennen kuin teet merkittäviä päätöksiä.",
    moneyMeaning: "Taloudessa vältä epämääräisiä tarjouksia ja tarkista ehdot huolellisesti. Epävarmuuden aikana varovainen budjetointi tuo turvaa.",
  },
  "Aurinko / The Sun": {
    loveMeaning: "Rakkaudessa Aurinko lisää lämpöä, avoimuutta ja yhteistä iloa. Nauti hyvästä vaiheesta ja anna arvostuksen näkyä arjen teoissa.",
    workMeaning: "Työssä onnistuminen ja tunnustus voivat tulla näkyviksi. Ota vastuu saavutuksistasi ja jaa ansio myös yhteistyökumppaneille.",
    moneyMeaning: "Taloudessa voi olla myönteisen kehityksen tai helpotuksen aika. Käytä edistystä harkiten ja pidä säästäminen mukana suunnitelmassa.",
  },
  "Tuomio / Judgment": {
    loveMeaning: "Rakkaudessa Tuomio voi tuoda mahdollisuuden rehelliseen arviointiin, sovintoon tai uuteen vaiheeseen. Kuuntele, mitä olet oppinut aiemmista kokemuksista.",
    workMeaning: "Työssä kutsumus tai uusi suunta voi tuntua aiempaa selvemmältä. Arvioi mennyttä rakentavasti ja vastaa mahdollisuuteen, joka vastaa arvojasi.",
    moneyMeaning: "Taloudessa on hyvä hetki tarkistaa aiemmat valinnat ja tehdä tietoisia muutoksia. Menneiden virheiden sijaan keskity siihen, mitä voit nyt korjata.",
  },
  "Maailma /The World": {
    loveMeaning: "Rakkaudessa Maailma kuvaa yhteyden kypsymistä ja yhden tärkeän vaiheen valmistumista. Juhlistakaa saavutettua ja pohtikaa, mitä haluatte rakentaa seuraavaksi.",
    workMeaning: "Työssä pitkä projekti voi tulla päätökseen tai osaamisesi laajentua uudelle tasolle. Tunnista saavutuksesi ja aseta seuraava tavoite harkiten.",
    moneyMeaning: "Taloudessa pitkäjänteinen työ voi tuottaa vakautta tai tavoite täyttyä. Arvioi kokonaisuutta ja suunnittele, miten säilytät saavutetun tasapainon.",
  },
  "Miekkojen ässä": {
    loveMeaning: "Rakkaudessa suora keskustelu voi selventää väärinkäsityksen tai näyttää, mitä kumpikin todella haluaa. Puhu totta mutta vältä tarpeetonta terävyyttä.",
    workMeaning: "Työssä uusi oivallus tai selkeä päätös voi avata tien eteenpäin. Perustele ajatuksesi ja viesti tavoitteesta täsmällisesti.",
    moneyMeaning: "Taloudessa tiedon hankkiminen auttaa tekemään perustellun ratkaisun. Selvitä numerot, ehdot ja seuraukset ennen sitoutumista.",
  },
  "Miekkojen kaksi": {
    loveMeaning: "Rakkaudessa päätöksen välttely voi pitää suhteen epäselvässä tilassa. Kuuntele molempia näkökulmia ja puhu siitä, mitä tarvitset.",
    workMeaning: "Työssä valinta tai ristiriitainen tieto saattaa pysäyttää etenemisen. Kerää puuttuvat faktat ja aseta päätökselle selkeä aikaraja.",
    moneyMeaning: "Raha-asioissa epävarmuus voi houkutella lykkäämään päätöstä. Vertaa vaihtoehtoja rauhassa ja pyydä tarvittaessa asiantuntevaa neuvoa.",
  },
  "Miekkojen kolme": {
    loveMeaning: "Rakkaudessa pettymys tai suru kaipaa tunnustamista ennen kuin yhteys voi parantua. Anna itsellesi aikaa ja hae tukea luotettavalta ihmiseltä.",
    workMeaning: "Työssä kritiikki tai ristiriita voi tuntua henkilökohtaiselta. Käsittele tunteet, selvitä tapahtunut ja päätä sitten, mitä tilanteesta voi oppia.",
    moneyMeaning: "Taloudessa menetys tai pettymys voi vaatia vaikean tilanteen hyväksymistä. Hanki selkeä kokonaiskuva ja tee korjaussuunnitelma vaiheittain.",
  },
  "Miekkojen neljä": {
    loveMeaning: "Rakkaudessa tauko tai oma tila voi auttaa palauttamaan tasapainon. Kerro toiselle, tarvitsetko lepoa vai aikaa ajatella.",
    workMeaning: "Työssä palautuminen on tärkeää, jos olet kuormittunut. Pidä tauko ja palaa ongelmaan levänneenä, jotta näet vaihtoehdot kirkkaammin.",
    moneyMeaning: "Taloudessa vältä hätiköityjä liikkeitä ja tarkastele tilannetta rauhassa. Suunnittelutauko voi auttaa palauttamaan hallinnan tunteen.",
  },
  "Miekkojen viisi": {
    loveMeaning: "Rakkaudessa riita voi jättää molemmat osapuolet haavoittuneiksi, vaikka toinen saisi tahtonsa läpi. Etsi tapa puhua tarpeista ilman voittajan ja häviäjän asetelmaa.",
    workMeaning: "Työssä kilpailu tai konflikti voi heikentää yhteistyötä. Mieti, onko voitto tavoitteen arvoinen ja miten voit puolustaa kantaasi rakentavammin.",
    moneyMeaning: "Taloudellisissa neuvotteluissa varo epäedullista voiton tavoittelua tai vastakkainasettelua. Punnitse ehtoja ja suojaa etusi reilusti.",
  },
  "Miekkojen kuusi": {
    loveMeaning: "Rakkaudessa vaikeasta vaiheesta voi siirtyä rauhallisempaan suuntaan, vaikka kaikki tunteet eivät ole vielä käsiteltyjä. Edetkää askel kerrallaan.",
    workMeaning: "Työssä tehtävän, tiimin tai toimintatavan vaihto voi helpottaa kuormitusta. Ota aiemmista kokemuksista opit mukaan uuteen vaiheeseen.",
    moneyMeaning: "Taloudessa asteittainen siirtymä vakaampaan tilanteeseen on mahdollinen. Tee käytännöllinen suunnitelma ja vältä odottamasta välitöntä muutosta.",
  },
  "Miekkojen seitsemän": {
    loveMeaning: "Rakkaudessa salailu tai kiertely voi heikentää luottamusta. Pohdi, mitä yrität suojella, ja pyri rehelliseen keskusteluun oikealla hetkellä.",
    workMeaning: "Työssä strateginen ajattelu voi auttaa, mutta vältä tiedon pimittämistä tai oikoteitä. Toimi itsenäisesti ja pidä menettelysi läpinäkyvänä.",
    moneyMeaning: "Raha-asioissa tarkista sopimukset ja suojaa tietosi. Vältä epäselviä järjestelyjä sekä ratkaisuja, jotka vaikuttavat liian hyviltä ollakseen totta.",
  },
  "Miekkojen kahdeksan": {
    loveMeaning: "Rakkaudessa pelot tai oletukset voivat saada olon tuntumaan ahtaammalta kuin tilanne todellisuudessa on. Puhu luotettavasti ja etsi yksi pieni tapa avata keskustelua.",
    workMeaning: "Työssä rajoittunut olo voi johtua myös uskomuksesta, ettei vaihtoehtoja ole. Kysy neuvoa ja kartoita konkreettisesti, mitä voit muuttaa.",
    moneyMeaning: "Taloudessa huoli voi vaikeuttaa päätösten tekemistä. Kirjaa tulot, menot ja mahdolliset tuet, jotta näet käytettävissä olevat vaihtoehdot.",
  },
  "Miekkojen yhdeksän": {
    loveMeaning: "Rakkaudessa huoli voi kasvaa, jos asioista ei puhuta suoraan. Kerro tunteistasi rauhallisesti ja vältä tekemästä pelkoihin perustuvia päätelmiä.",
    workMeaning: "Työhuolet voivat seurata vapaa-ajalle ja tuntua suuremmilta yksin mietittyinä. Jaa kuormaa, selvitä tosiasiat ja sovi konkreettisista seuraavista askelista.",
    moneyMeaning: "Rahaan liittyvä stressi kannattaa kohdata tiedon eikä arvailun kautta. Tee realistinen tilannekuva ja hae apua, jos huolet tuntuvat ylivoimaisilta.",
  },
  "Miekkojen kymmenen": {
    loveMeaning: "Rakkaudessa kivulias päätös tai päättyvä vaihe voi tuntua lopulliselta. Anna surulle tilaa ja keskity ensin toipumiseen ennen uusia sitoumuksia.",
    workMeaning: "Työssä vanha toimintatapa tai projekti voi tulla tiensä päähän. Vaikka loppu olisi raskas, se voi auttaa suuntaamaan voimasi uudelleen.",
    moneyMeaning: "Taloudessa jokin suunnitelma saattaa vaatia päättäväistä lopettamista tai uudelleenjärjestelyä. Koosta faktat ja pyydä tukea seuraavien askelten suunnitteluun.",
  },
  "Miekkojen lähetti": {
    loveMeaning: "Rakkaudessa utelias keskustelu auttaa tutustumaan toiseen, mutta vältä tekemästä hätäisiä tulkintoja viesteistä. Kysy suoraan, jos jokin jää epäselväksi.",
    workMeaning: "Työssä uuden tiedon opiskelu tai kysymysten esittäminen avaa mahdollisuuksia. Tarkista lähteet ja käytä uteliaisuutta osaamisen kehittämiseen.",
    moneyMeaning: "Taloudessa perehdy ehtoihin ja opettele ymmärtämään päätösten vaikutukset. Pieni tutkimustyö voi auttaa välttämään turhia kuluja.",
  },
  "Miekkojen ritari": {
    loveMeaning: "Rakkaudessa nopea toiminta tai suorasukaisuus voi joko selventää tilannetta tai kärjistää sitä. Pysähdy kuuntelemaan ennen kuin toimit.",
    workMeaning: "Työssä kunnianhimo ja ripeys auttavat ratkaisemaan ongelman. Varmista, että vauhti ei johda virheisiin tai muiden tarpeiden sivuuttamiseen.",
    moneyMeaning: "Taloudessa impulsiivinen päätös voi aiheuttaa tarpeettoman riskin. Tarkista laskelmat ja anna itsellesi aikaa harkita ennen sitoutumista.",
  },
  "Miekkojen kuningatar": {
    loveMeaning: "Rakkaudessa selkeät rajat ja suora viestintä auttavat luomaan rehellisen yhteyden. Itsenäisyys ja lämpö voivat kulkea rinnakkain.",
    workMeaning: "Työssä analyyttinen ajattelu ja täsmällinen viestintä ovat vahvuuksia. Tee päätökset tiedon perusteella ja ilmaise odotukset selkeästi.",
    moneyMeaning: "Taloudessa käytä harkintaa ja tarkista yksityiskohdat ennen päätöksiä. Selkeä budjetti auttaa pitämään tavoitteet ja menot linjassa.",
  },
  "Miekkojen kuningas": {
    loveMeaning: "Rakkaudessa oikeudenmukainen keskustelu auttaa ratkaisemaan erimielisyyksiä. Muista, että tunteiden kuunteleminen on yhtä tärkeää kuin järkisyyt.",
    workMeaning: "Työssä asiantuntemus ja periaatteelliset päätökset voivat tuoda suuntaa. Käytä auktoriteettiasi vastuullisesti ja perustele ratkaisusi.",
    moneyMeaning: "Taloudessa suunnitelmallisuus ja asiantuntijatiedon hyödyntäminen tukevat vakautta. Tee päätökset pitkän aikavälin tavoitteiden mukaan.",
  },
  "Sauvojen ässä": {
    loveMeaning: "Rakkaudessa uusi kipinä tai yhteinen innostus voi sytyttää suhdetta. Anna kiinnostuksen näkyä ja katso, vastaako toinen siihen.",
    workMeaning: "Työssä innostava idea voi käynnistää uuden projektin tai suunnan. Tartu aloitteeseen ja muuta inspiraatio ensimmäiseksi konkreettiseksi tehtäväksi.",
    moneyMeaning: "Taloudessa uusi mahdollisuus voi tarjota kasvun alkua. Arvioi kustannukset ja riskit ennen kuin sijoitat siihen merkittävästi.",
  },
  "Sauvojen kaksi": {
    loveMeaning: "Rakkaudessa voi olla aika pohtia suhteen tulevaisuutta ja yhteisiä tavoitteita. Puhu toiveista ennen kuin teet päätöksiä toisen puolesta.",
    workMeaning: "Työssä suunnittelu ja vaihtoehtojen vertailu auttavat valitsemaan kasvun suunnan. Aseta tavoite ja määritä ensimmäinen toteutettava askel.",
    moneyMeaning: "Taloudessa katso nykyhetkeä pidemmälle ja vertaile vaihtoehtoisia suunnitelmia. Pitkän aikavälin tavoitteet auttavat välttämään hätiköintiä.",
  },
  "Sauvojen kolme": {
    loveMeaning: "Rakkaudessa yhteiset tulevaisuuden suunnitelmat voivat alkaa hahmottua. Anna suhteelle tilaa laajentua ja sovi, miten etenette yhdessä.",
    workMeaning: "Työssä aiemmat ponnistelut voivat avata yhteistyötä tai uusia markkinoita. Jatka suunnitelman kehittämistä ja seuraa, mistä mahdollisuudet tulevat.",
    moneyMeaning: "Taloudessa pitkäjänteinen suunnittelu voi alkaa tuottaa tulosta. Arvioi kasvun mahdollisuuksia, mutta varmista, että päätökset perustuvat realistisiin odotuksiin.",
  },
  "Sauvojen neljä": {
    loveMeaning: "Rakkaudessa kortti tuo yhteenkuuluvuutta ja syytä juhlia yhteistä saavutusta. Ystävät, perhe tai kodin viihtyisyys voivat vahvistaa suhdetta.",
    workMeaning: "Työssä välitavoitteen saavuttaminen kannattaa huomata ja jakaa tiimin kanssa. Vakaa yhteistyö luo hyvän pohjan seuraavalle vaiheelle.",
    moneyMeaning: "Taloudessa vakaus voi mahdollistaa kodin tai yhteisen juhlan kaltaisen hankinnan. Nauti saavutuksesta budjetin rajoissa.",
  },
  "Sauvojen viisi": {
    loveMeaning: "Rakkaudessa erilaiset toiveet voivat aiheuttaa sanaharkkaa tai kilpailua huomiosta. Kuunnelkaa toistenne tarpeita ilman, että keskustelusta tulee kamppailu.",
    workMeaning: "Työssä kilpailu ja idearistiriidat voivat tuoda kitkaa mutta myös kehittää suunnitelmaa. Pidä väittely asiallisena ja keskity yhteiseen tavoitteeseen.",
    moneyMeaning: "Taloudessa useat tavoitteet saattavat kilpailla samoista varoista. Priorisoi menot ja keskustele yhteisistä raha-asioista selkeästi.",
  },
  "Sauvojen kuusi": {
    loveMeaning: "Rakkaudessa huomio, arvostus ja yhteinen onnistuminen vahvistavat suhdetta. Muista antaa tunnustusta myös toiselle.",
    workMeaning: "Työssä saavutuksesi voivat saada tunnustusta tai näkyvyyttä. Ota kehu vastaan ja käytä asemaasi rakentavasti.",
    moneyMeaning: "Taloudessa aiempi työ voi tuoda palkkiota tai helpotusta. Käytä lisävarat harkiten ja varaa osa tulevien tavoitteiden tueksi.",
  },
  "Sauvojen seitsemän": {
    loveMeaning: "Rakkaudessa saatat joutua puolustamaan omia rajojasi tai suhdetta ulkopuolisilta paineilta. Pysy lujana mutta kuuntele, mistä erimielisyys syntyy.",
    workMeaning: "Työssä omaa osaamista tai päätöstä voidaan haastaa. Perustele kantasi rauhallisesti ja valitse, mihin vastustukseen kannattaa käyttää energiaa.",
    moneyMeaning: "Taloudessa omien resurssien suojaaminen on tärkeää. Pidä kiinni suunnitelmastasi, mutta tarkista se, jos olosuhteet muuttuvat.",
  },
  "Sauvojen kahdeksan": {
    loveMeaning: "Rakkaudessa viestit ja tapahtumat voivat edetä nopeasti. Vastaa avoimesti, mutta anna itsellesi aikaa varmistaa, että olette samalla sivulla.",
    workMeaning: "Työssä päätökset, yhteydenotot tai projektit voivat kiihtyä. Järjestä tehtävät tärkeysjärjestykseen, jotta nopeus ei heikennä laatua.",
    moneyMeaning: "Taloudessa nopeat muutokset tai tarjoukset vaativat ripeää mutta huolellista arviointia. Tarkista ehdot ennen kuin toimit.",
  },
  "Sauvojen yhdeksän": {
    loveMeaning: "Rakkaudessa aiemmat pettymykset voivat tehdä varovaiseksi. Suojele rajojasi, mutta anna luottamukselle mahdollisuus kasvaa tekojen kautta.",
    workMeaning: "Työssä olet ehkä lähellä tavoitetta, vaikka väsymys painaa. Jatka harkiten ja pyydä apua ennen kuin kuormitus kasvaa liialliseksi.",
    moneyMeaning: "Taloudessa varovaisuus ja vararahaston suojaaminen voivat olla tarpeen. Tarkista riskit, mutta älä anna vanhan pelon estää kaikkia edistysaskelia.",
  },
  "Sauvojen kymmenen": {
    loveMeaning: "Rakkaudessa vastuut voivat tuntua epätasaisesti jakautuneilta. Puhukaa kuormasta ja sopikaa konkreettisesti, miten voitte tukea toisianne.",
    workMeaning: "Työssä tehtäviä saattaa olla liikaa yhden ihmisen hoidettavaksi. Karsi, delegoi ja neuvottele aikataulusta ennen uupumista.",
    moneyMeaning: "Taloudelliset velvoitteet voivat tuntua raskailta tai kasaantuneilta. Tee kokonaiskuva ja hae tarvittaessa neuvoa maksujen järjestämiseen.",
  },
  "Sauvojen lähetti": {
    loveMeaning: "Rakkaudessa uteliaisuus ja leikkisyys voivat tuoda uudenlaista energiaa. Tutustu toiseen avoimesti ja vältä lupaamasta enempää kuin tarkoitat.",
    workMeaning: "Työssä uusi idea, opiskelu tai kokeilu voi sytyttää innostuksen. Testaa sitä pienessä mittakaavassa ja opi palautteesta.",
    moneyMeaning: "Taloudessa uusi kiinnostus voi tuoda mahdollisuuden ansaita tai oppia. Selvitä käytännön ehdot ennen kuin käytät rahaa hankkeeseen.",
  },
  "Sauvojen ritari": {
    loveMeaning: "Rakkaudessa intohimo ja spontaanius voivat lisätä kipinää, mutta vauhti voi myös olla epätasaista. Keskustele odotuksista ja anna suhteelle aikaa juurtua.",
    workMeaning: "Työssä rohkea aloite tai muutos voi innostaa sinua. Suuntaa energiasi yhteen tavoitteeseen ja huolehdi, että suunnitelma kestää arjen.",
    moneyMeaning: "Taloudessa houkutus nopeaan kasvuun voi johtaa liian suuriin riskeihin. Tarkista suunnitelma ja pidä harkinta innostuksen rinnalla.",
  },
  "Sauvojen kuningatar": {
    loveMeaning: "Rakkaudessa itsevarmuus ja lämmin avoimuus auttavat luomaan vahvaa vetovoimaa. Säilytä oma itsenäisyytesi ja anna myös kumppanin loistaa.",
    workMeaning: "Työssä luova johtajuus ja kannustava asenne voivat innostaa koko ryhmää. Tuo osaamisesi esiin ja rohkaise muita osallistumaan.",
    moneyMeaning: "Taloudessa oma-aloitteisuus voi auttaa löytämään uusia mahdollisuuksia. Luota taitoihisi, mutta arvioi hankkeiden kulut ja tuotot käytännöllisesti.",
  },
  "Sauvojen kuningas": {
    loveMeaning: "Rakkaudessa selkeä suunta ja antelias tuki voivat vahvistaa yhteistä tulevaisuutta. Varmista, että kunnianhimosi jättää tilaa myös toisen toiveille.",
    workMeaning: "Työssä visio ja kyky ottaa vastuuta auttavat viemään laajoja hankkeita eteenpäin. Aseta suunta ja anna muille tilaa toteuttaa sitä.",
    moneyMeaning: "Taloudessa pitkän tähtäimen suunnitelma voi luoda kasvua. Käytä vaikutusvaltaa vastuullisesti ja vältä liiallista itsevarmuutta riskeissä.",
  },
  "Maljojen ässä": {
    loveMeaning: "Rakkaudessa uusi tunne, sovinto tai syvenevä yhteys voi avata sydäntä. Ole vastaanottavainen ja ilmaise välittämisesi aidosti.",
    workMeaning: "Työssä luova tai merkityksellinen uusi alku voi lisätä motivaatiota. Etsi tehtäviä, joissa voit käyttää empatiaa ja mielikuvitusta.",
    moneyMeaning: "Taloudessa uusi mahdollisuus voi tuntua innostavalta, mutta tunteet eivät yksin riitä arviointiperusteeksi. Tarkista käytännön hyödyt ja kulut.",
  },
  "Maljojen kaksi": {
    loveMeaning: "Rakkaudessa vastavuoroisuus ja yhteinen ymmärrys ovat keskiössä. Suhde syvenee, kun molemmat ilmaisevat tarpeensa ja kohtaavat toisensa tasavertaisesti.",
    workMeaning: "Työssä kumppanuus tai toimiva sopimus voi auttaa yhteistä tavoitetta. Rakenna luottamusta avoimella viestinnällä ja reilulla työnjaolla.",
    moneyMeaning: "Taloudessa yhteistyö voi tukea molempia osapuolia. Sopikaa yhteisistä vastuista ja kirjatkaa tärkeät ehdot selkeästi.",
  },
  "Maljojen kolme": {
    loveMeaning: "Rakkaudessa ystävien tuki ja yhteiset ilon hetket vahvistavat yhteyttä. Uudet kohtaamiset voivat syntyä sosiaalisissa tilanteissa.",
    workMeaning: "Työssä yhteishenki ja yhteistyö auttavat saavuttamaan tavoitteita. Jaa onnistumiset ja hyödynnä ryhmän erilaisia vahvuuksia.",
    moneyMeaning: "Taloudessa yhteiset menot tai juhlat voivat tuoda iloa, kun budjetti pysyy hallinnassa. Sopikaa kulujen jakamisesta etukäteen.",
  },
  "Maljojen neljä": {
    loveMeaning: "Rakkaudessa vetäytyminen tai tyytymättömyys voi estää huomaamasta toisen tarjoamaa yhteyttä. Mieti, mitä todella kaipaat ja sano se ääneen.",
    workMeaning: "Työssä motivaation puute voi kertoa tarpeesta arvioida nykyistä suuntaa. Tarkastele uusia vaihtoehtoja ennen kuin torjut ne automaattisesti.",
    moneyMeaning: "Taloudessa voi olla tarjolla mahdollisuus, jota et ole vielä huomannut. Vertaa sitä tarpeisiisi ja vältä päätöksiä pelkän kyllästymisen pohjalta.",
  },
  "Maljojen viisi": {
    loveMeaning: "Rakkaudessa pettymys tai menetys vaatii aikaa ja myötätuntoa. Kaikki yhteyden mahdollisuudet eivät ehkä ole kadonneet, mutta toipumista ei pidä kiirehtiä.",
    workMeaning: "Työssä epäonnistuminen voi peittää näkyvistä sen, mikä yhä toimii. Käsittele pettymystä ja arvioi sitten, mitä voit oppia tai korjata.",
    moneyMeaning: "Taloudellinen takaisku voi tuntua raskaalta, mutta tilannetta voi usein selvittää askel kerrallaan. Keskity jäljellä oleviin voimavaroihin ja hae neuvoa.",
  },
  "Maljojen kuusi": {
    loveMeaning: "Rakkaudessa menneisyys tai vanha tuttavuus voi nousta mieleen. Nauti lämpimistä muistoista, mutta arvioi nykyistä suhdetta sellaisena kuin se on nyt.",
    workMeaning: "Työssä aiempi kokemus tai tuttu yhteistyökumppani voi olla hyödyksi. Vanha taito saattaa saada uuden käyttötavan nykyisessä tilanteessa.",
    moneyMeaning: "Taloudessa menneet tavat vaikuttavat nykyisiin valintoihin. Tarkastele, mitkä opitut mallit palvelevat sinua ja mistä olisi hyvä päästää irti.",
  },
  "Maljojen seitsemän": {
    loveMeaning: "Rakkaudessa haaveet ja odotukset voivat peittää todellisen tilanteen. Tutustu ihmiseen sellaisena kuin hän on ja selvitä, mitä kumpikin haluaa.",
    workMeaning: "Työssä monta houkuttelevaa suuntaa voi vaikeuttaa valintaa. Rajaa vaihtoehtoja käytännön mahdollisuuksien ja omien arvojesi perusteella.",
    moneyMeaning: "Taloudessa varo liian houkuttelevilta vaikuttavia tarjouksia tai epärealistisia tuotto-odotuksia. Tarkista faktat ennen sitoutumista.",
  },
  "Maljojen kahdeksan": {
    loveMeaning: "Rakkaudessa voi olla aika jättää taakse suhdekuvio, joka ei enää täytä tarpeitasi. Tee päätös harkiten ja huolehdi omasta tuestasi muutoksen aikana.",
    workMeaning: "Työssä nykyinen rooli ei ehkä tunnu enää merkitykselliseltä. Etsi suuntaa, joka vastaa paremmin arvojasi, ja suunnittele siirtymä käytännössä.",
    moneyMeaning: "Taloudessa vanhasta tavoitteesta luopuminen voi olla tarpeen, jos se ei enää palvele hyvinvointiasi. Arvioi vaihtoehdot ennen resurssien siirtämistä.",
  },
  "Maljojen yhdeksän": {
    loveMeaning: "Rakkaudessa tyytyväisyys ja omien toiveiden tunteminen tukevat läheisyyttä. Jaa ilosi toisen kanssa odottamatta, että toinen arvaa tarpeesi.",
    workMeaning: "Työssä voit olla tyytyväinen saavutukseen tai saada haluamaasi tunnustusta. Nauti onnistumisesta ja päätä, mikä olisi seuraava merkityksellinen tavoitteesi.",
    moneyMeaning: "Taloudessa jokin toive voi olla toteutumassa, jos suunnitelmasi ovat realistisia. Nauti edistyksestä ja varaa osa resursseista tulevaan.",
  },
  "Maljojen kymmenen": {
    loveMeaning: "Rakkaudessa yhteinen ilo ja turvallisuuden tunne voivat vahvistua. Vaali suhteita arjen teoilla ja tee tilaa jokaisen tarpeille.",
    workMeaning: "Työssä hyvä yhteisö tai toimiva tiimi voi lisätä hyvinvointia. Rakenna ilmapiiriä, jossa onnistumisia jaetaan ja kaikkia kohdellaan arvostavasti.",
    moneyMeaning: "Taloudessa perheen tai yhteisön vakaus voi olla tärkeä tavoite. Suunnitelkaa yhteisiä menoja avoimesti ja rakentakaa turvaa pitkäjänteisesti.",
  },
  "Maljojen lähetti": {
    loveMeaning: "Rakkaudessa herkkä viesti tai uusi ihastus voi tuoda iloa. Ole avoin tunteille, mutta tutustu rauhassa ennen suuria odotuksia.",
    workMeaning: "Työssä mielikuvituksellinen idea tai palaute voi avata uuden näkökulman. Kokeile luovaa lähestymistapaa ja pyydä tarvittaessa ohjausta.",
    moneyMeaning: "Taloudessa tunneperäinen ostos tai houkutteleva tarjous kannattaa arvioida rauhassa. Käytä luovuutta säästämiseen, mutta pidä budjetti selkeänä.",
  },
  "Maljojen ritari": {
    loveMeaning: "Rakkaudessa romanttinen ele tai lämmin lähestyminen voi syventää yhteyttä. Pidä kuitenkin odotukset realistisina ja tutustu tekoihin sanojen rinnalla.",
    workMeaning: "Työssä voit saada kutsun tai mahdollisuuden, joka vastaa arvojasi. Käytä suostuttelutaitoa myönteisesti ja varmista, että ehdot ovat selkeät.",
    moneyMeaning: "Taloudessa idealistinen suunnitelma voi innostaa, mutta tarkista sen toteutettavuus. Älä anna hyvän vaikutelman korvata laskelmia.",
  },
  "Maljojen kuningatar": {
    loveMeaning: "Rakkaudessa empatia ja turvallinen kuuntelu auttavat luomaan syvän yhteyden. Huolehdi myös omista rajoistasi, jotta välittäminen pysyy vastavuoroisena.",
    workMeaning: "Työssä tunneäly auttaa yhteistyössä ja ihmisten tarpeiden ymmärtämisessä. Luova työ voi hyötyä herkkyydestäsi, kun pidät tavoitteet selkeinä.",
    moneyMeaning: "Taloudessa toisten auttaminen on arvokasta, mutta älä lupaa enempää kuin voit antaa. Tee raha-asioita koskevat päätökset myös tosiasioiden pohjalta.",
  },
  "Maljojen kuningas": {
    loveMeaning: "Rakkaudessa rauhallinen tunneilmaisu ja myötätunto auttavat vaikeissa keskusteluissa. Ole läsnä tunteille ilman, että yrität hallita toista.",
    workMeaning: "Työssä tasapainoinen johtajuus ja sovittelukyky tukevat yhteistyötä. Pysy rauhallisena paineessa ja kuuntele tiimin näkemyksiä.",
    moneyMeaning: "Taloudessa harkinta auttaa tekemään päätöksiä tunteiden kuohuessa. Etsi neuvoa luotettavalta ihmiseltä ja vältä tunnepohjaista kuluttamista.",
  },
  "Pentaakkelien ässä": {
    loveMeaning: "Rakkaudessa uusi suhde tai yhteinen käytännön tavoite voi luoda vakaata pohjaa. Osoita välittämistä teoilla ja anna luottamuksen kasvaa.",
    workMeaning: "Työssä konkreettinen mahdollisuus voi käynnistää pitkäjänteisen kehityksen. Tarttuminen vaatii suunnittelua, oppimista ja johdonmukaista työtä.",
    moneyMeaning: "Taloudessa voi avautua uusi tulonlähde tai hyödyllinen tilaisuus. Arvioi ehdot huolellisesti ja rakenna kasvua kestävälle pohjalle.",
  },
  "Pentaakkelien kaksi": {
    loveMeaning: "Rakkaudessa arjen kiireet voivat vaatia tasapainottamista läheisyyden kanssa. Sopikaa ajasta ja vastuista, jotta kumpikaan ei jää sivuun.",
    workMeaning: "Työssä useat tehtävät tai aikataulut vaativat joustavuutta. Priorisoi tärkeimmät asiat ja muuta suunnitelmaa, jos kuormitus kasvaa.",
    moneyMeaning: "Taloudessa tulojen ja menojen tasapainottaminen on keskeistä. Seuraa kassavirtaa ja jätä liikkumavaraa yllättäville kuluille.",
  },
  "Pentaakkelien kolme": {
    loveMeaning: "Rakkaudessa yhteinen rakentaminen ja toisen osaamisen arvostaminen vahvistavat suhdetta. Sopikaa käytännön tavoitteista yhteistyössä.",
    workMeaning: "Työssä taitojen kehittäminen ja yhteistyö tuottavat tulosta. Pyydä palautetta ja tunnista, miten eri osaamiset täydentävät toisiaan.",
    moneyMeaning: "Taloudessa yhteistyö tai ammattitaidon kehittäminen voi tuoda vakautta. Sovi vastuista selkeästi ja panosta laadukkaaseen työhön.",
  },
  "Pentaakkelien neljä": {
    loveMeaning: "Rakkaudessa turvallisuuden tarve voi muuttua mustasukkaisuudeksi tai liialliseksi kontrolliksi. Puhu peloista ja anna suhteelle tilaa hengittää.",
    workMeaning: "Työssä vakauden säilyttäminen voi tuntua tärkeältä, mutta varo takertumasta vanhaan toimintatapaan. Jaa tietoa ja ole avoin kehitykselle.",
    moneyMeaning: "Taloudessa säästäminen ja resurssien suojaaminen ovat hyödyksi. Vältä kuitenkin pelkoon perustuvaa niukkuutta ja pidä budjetti joustavana.",
  },
  "Pentaakkelien viisi": {
    loveMeaning: "Rakkaudessa yksinäisyyden tai ulkopuolisuuden tunne kaipaa yhteyttä ja tukea. Kerro tilanteestasi luotettavalle ihmiselle sen sijaan, että jäät yksin.",
    workMeaning: "Työssä epävarmuus tai ulkopuolisuuden kokemus voi painaa. Kysy apua, selvitä käytettävissä olevat vaihtoehdot ja muista, ettei takaisku määritä osaamistasi.",
    moneyMeaning: "Taloudellinen niukkuus voi vaatia käytännön tukea ja menojen priorisointia. Ota selvää avusta ja palveluista, joita tilanteessasi on saatavilla.",
  },
  "Pentaakkelien kuusi": {
    loveMeaning: "Rakkaudessa välittäminen näkyy antamisen ja vastaanottamisen tasapainona. Varmista, etteivät vastuut tai tuki kasaannu vain toiselle.",
    workMeaning: "Työssä mentorointi, reilu palkitseminen tai avun saaminen voi olla keskeistä. Jaa osaamistasi ja pyydä vastavuoroisesti tarvittavaa tukea.",
    moneyMeaning: "Taloudessa avustus, laina tai anteliaisuus vaatii selkeitä ehtoja. Auta omien mahdollisuuksiesi rajoissa ja ota tuki vastaan ilman häpeää.",
  },
  "Pentaakkelien seitsemän": {
    loveMeaning: "Rakkaudessa suhde kasvaa vähitellen ja tarvitsee kärsivällistä huomiota. Arvioikaa, tuottaako yhdessä tekemänne työ sellaista yhteyttä, jota molemmat haluavat.",
    workMeaning: "Työssä tulokset eivät ehkä näy heti, vaikka olet tehnyt paljon. Tarkista edistyminen ja säädä suunnitelmaa sen sijaan, että luovutat liian aikaisin.",
    moneyMeaning: "Taloudessa pitkäjänteiset säästöt tai sijoitukset vaativat aikaa. Seuraa kehitystä ja arvioi tavoitteet säännöllisesti, mutta vältä jatkuvaa hätiköintiä.",
  },
  "Pentaakkelien kahdeksan": {
    loveMeaning: "Rakkaudessa pienet toistuvat teot rakentavat luottamusta ja läheisyyttä. Panosta kuuntelemiseen ja opettele yhdessä parempia tapoja ratkaista arjen pulmia.",
    workMeaning: "Työssä harjoittelu ja huolellinen ammattitaidon kehittäminen tuottavat tulosta. Keskity laatuun ja anna itsellesi aikaa oppia vaikeatkin asiat.",
    moneyMeaning: "Taloudessa järjestelmällinen säästäminen ja osaamisen kehittäminen voivat vahvistaa tilannetta. Tee realistinen suunnitelma ja pidä siitä kiinni.",
  },
  "Pentaakkelien yhdeksän": {
    loveMeaning: "Rakkaudessa itsenäisyys ja oma hyvinvointi luovat hyvän pohjan läheisyydelle. Nauti omasta elämästäsi ja valitse suhde, joka kunnioittaa sitä.",
    workMeaning: "Työssä oma osaaminen ja aiempi työ voivat tuoda vapautta tai tunnustusta. Arvosta saavutuksiasi ja aseta seuraava tavoite omista lähtökohdistasi.",
    moneyMeaning: "Taloudessa itsenäisyys ja ansaittu mukavuus ovat mahdollisia. Nauti vakaudesta, mutta pidä huolta, että resurssit riittävät myös tuleviin tarpeisiin.",
  },
  "Pentaakkelien kymmenen": {
    loveMeaning: "Rakkaudessa perheen, yhteisten juurien ja pitkäaikaisten sitoumusten merkitys korostuu. Rakentakaa tulevaisuutta, jossa kaikkien tarpeet tulevat huomioiduiksi.",
    workMeaning: "Työssä pitkä ura, perheyritys tai yhteisön tuki voi vaikuttaa suuntaan. Suunnittele kestävyyttä ja mieti, mitä osaamista haluat siirtää eteenpäin.",
    moneyMeaning: "Taloudessa huomio kiinnittyy pitkäaikaiseen turvaan, omaisuuteen tai perheen yhteisiin resursseihin. Tee suunnitelmat avoimesti ja hae tarvittaessa asiantuntevaa neuvoa.",
  },
  "Pentaakkelien lähetti": {
    loveMeaning: "Rakkaudessa vakaa ja vilpitön lähestyminen voi luoda lupaavan alun. Osoita kiinnostusta johdonmukaisesti ja tutustu toiseen ilman kiirettä.",
    workMeaning: "Työssä uusi opintopolku tai käytännön tavoite vaatii uteliaisuutta ja harjoittelua. Aloita perusteista ja rakenna taitoja askel kerrallaan.",
    moneyMeaning: "Taloudessa uuden taidon tai suunnitelman opettelu voi avata mahdollisuuksia. Tutki vaihtoehtoja ja aloita pienellä, hallittavalla askeleella.",
  },
  "Pentaakkelien ritari": {
    loveMeaning: "Rakkaudessa luotettavuus ja pienet lupauksista kiinni pitävät teot vahvistavat yhteyttä. Rutiinien rinnalla kannattaa pitää yllä myös yhteistä iloa.",
    workMeaning: "Työssä ahkeruus ja johdonmukaisuus vievät tavoitetta eteenpäin. Tarkista kuitenkin aika ajoin, että työsi suunta vastaa yhä päämäärääsi.",
    moneyMeaning: "Taloudessa varovainen ja säännöllinen suunnittelu voi tuoda vakautta. Pidä kiinni toimivista tavoista ja vältä tarpeettomia riskejä.",
  },
  "Pentaakkelien kuningatar": {
    loveMeaning: "Rakkaudessa huolenpito ja turvallinen arki voivat syventää läheisyyttä. Muista, että vastavuoroisuus edellyttää myös omista tarpeista kertomista.",
    workMeaning: "Työssä käytännöllisyys ja muiden tukeminen auttavat saamaan asiat toimimaan. Arvosta osaamistasi ja luo kestävät rutiinit.",
    moneyMeaning: "Taloudessa resurssien huolellinen hoito tukee kodin ja arjen hyvinvointia. Suunnittele menot, mutta jätä tilaa myös kohtuulliselle nautinnolle.",
  },
  "Pentaakkelien kuningas": {
    loveMeaning: "Rakkaudessa vakaus ja luotettavuus luovat turvallisen pohjan yhteiselle tulevaisuudelle. Osoita tunteita myös läsnäololla, älä vain käytännön huolenpidolla.",
    workMeaning: "Työssä kokemus ja vastuullinen johtaminen voivat tuoda kestävää menestystä. Rakenna tuloksia pitkäjänteisesti ja kohtele yhteistyökumppaneita reilusti.",
    moneyMeaning: "Taloudessa suunnitelmallisuus ja harkittu resurssien hallinta tukevat vaurautta. Suosi kestäviä ratkaisuja ja vältä menestykseen liittyvää liiallista itsevarmuutta.",
  },
};

const tarotReversedMeanings: Record<
  string,
  Pick<
    TarotCard,
    | "reversedMeaning"
    | "reversedLoveMeaning"
    | "reversedWorkMeaning"
    | "reversedMoneyMeaning"
  >
> = {
  "Narri / The Fool": {
    reversedMeaning: "Narri nurinpäin voi kertoa hätäilystä, epävarmuudesta tai siitä, että uuden alun vaatimat valmistelut ovat jääneet tekemättä. Pysähdy tarkistamaan suunta ennen seuraavaa askelta.",
    reversedLoveMeaning: "Rakkaudessa sitoutumisen pelko tai huolimattomuus voi tehdä yhteydestä epävarman. Etene rauhassa ja puhu odotuksistasi suoraan.",
    reversedWorkMeaning: "Työssä keskeneräiset suunnitelmat tai impulsiivinen päätös voivat tuoda viivettä. Tee pohjatyö ja varmista, että tiedät mihin sitoudut.",
    reversedMoneyMeaning: "Taloudessa harkitsematon riski tai huoleton kulutus voi horjuttaa turvaa. Tarkista budjetti ennen uuden mahdollisuuden tavoittelua.",
  },
  "Maagi / The Magician": {
    reversedMeaning: "Maagi nurinpäin viittaa hajanaiseen tekemiseen tai taitojen käyttämiseen tavalla, joka ei ole täysin rehellinen. Selkeytä aikomuksesi ja keskity yhteen asiaan kerrallaan.",
    reversedLoveMeaning: "Rakkaudessa sanat ja teot eivät ehkä vastaa toisiaan tai toinen yrittää ohjata tilannetta liikaa. Etsi avoimuutta ja vastavuoroisuutta.",
    reversedWorkMeaning: "Työssä resurssit voivat jäädä käyttämättä tai suunnitelma tuntua epäselvältä. Tarkenna tavoitteet ja vältä liioittelemasta osaamistasi.",
    reversedMoneyMeaning: "Rahassa varo epäselviä lupauksia, hutiloituja päätöksiä tai osaamisen aliarviointia. Selvitä faktat ja käytä taitojasi vastuullisesti.",
  },
  "Ylipapitar / The High Priestess": {
    reversedMeaning: "Ylipapitar nurinpäin voi kuvata oman intuition sivuuttamista tai tiedon salaamista. Etsi selkeyttä rauhassa ja varmista, ettet tulkitse epävarmuutta varmuudeksi.",
    reversedLoveMeaning: "Rakkaudessa vaikeneminen tai epäluottamus voi kasvattaa välimatkaa. Sano ääneen, mikä mietityttää, ja kuuntele vastausta avoimesti.",
    reversedWorkMeaning: "Työssä tärkeää tietoa voi jäädä huomaamatta tai viestintä olla puutteellista. Kysy tarkentavia kysymyksiä äläkä tee oletuksia.",
    reversedMoneyMeaning: "Taloudessa piilossa olevat ehdot tai epäselvä tieto vaativat tarkistamista. Älä tee päätöstä ennen kuin kokonaisuus on näkyvissä.",
  },
  "Ruhtinatar / The Empress": {
    reversedMeaning: "Ruhtinatar nurinpäin voi kertoa uupumisesta, luovuuden tukahduttamisesta tai liiallisesta muiden hoivaamisesta. Palauta huomio myös omiin tarpeisiisi.",
    reversedLoveMeaning: "Rakkaudessa epätasapainoinen huolenpito tai mustasukkaisuus voi kuormittaa suhdetta. Pyri vastavuoroisuuteen ja anna molemmille tilaa.",
    reversedWorkMeaning: "Työssä ideat voivat jäädä hoivaamatta tai ilmapiiri tuntua tukahduttavalta. Rajaa kuormitusta ja etsi luovuudelle käytännön tilaa.",
    reversedMoneyMeaning: "Rahassa liiallinen hemmottelu tai turvattomuuden tunne voi johtaa epätasapainoon. Tee realistinen suunnitelma ja vältä tunnepohjaista kuluttamista.",
  },
  "Ruhtinas / The Emperor": {
    reversedMeaning: "Ruhtinas nurinpäin voi viitata jäykkyyteen, liialliseen kontrolliin tai rakenteiden puutteeseen. Etsi vastuullinen tapa palauttaa järjestys ilman tarpeetonta vallankäyttöä.",
    reversedLoveMeaning: "Rakkaudessa määräily tai tunteiden pidättely voi heikentää läheisyyttä. Sopikaa rajoista ja jakakaa päätösvaltaa tasapuolisemmin.",
    reversedWorkMeaning: "Työssä epäselvä johtajuus tai joustamattomuus voi estää edistymistä. Määrittele vastuut ja kuuntele myös muiden näkemyksiä.",
    reversedMoneyMeaning: "Taloudessa huono hallinta tai liiallinen tiukkuus voi lisätä painetta. Tarkista rakenteet ja tee kestävä, joustava budjetti.",
  },
  "Ylipappi / The Hierophant": {
    reversedMeaning: "Ylipappi nurinpäin kehottaa kyseenalaistamaan vanhentuneita sääntöjä tai ulkoa omaksuttuja uskomuksia. Etsi oma näkökulmasi ja vältä kapinointia vain kapinoinnin vuoksi.",
    reversedLoveMeaning: "Rakkaudessa erilaiset arvot tai odotukset voivat paljastua. Keskustelkaa siitä, mikä sitoutuminen merkitsee kummallekin.",
    reversedWorkMeaning: "Työssä jäykkä toimintatapa voi estää uuden oppimista. Kokeile perusteltua vaihtoehtoa ja arvioi, mitkä käytännöt todella palvelevat tavoitetta.",
    reversedMoneyMeaning: "Rahassa vältä seuraamasta neuvoja sokeasti tai sitoutumasta epäselvään järjestelmään. Tarkista ehdot ja tee oma harkittu päätös.",
  },
  "Rakastavaiset /The Lovers": {
    reversedMeaning: "Rakastavaiset nurinpäin voi kertoa ristiriitaisista arvoista, epävarmuudesta tai päätöksestä, jota lykätään. Palaa siihen, mikä on sinulle aidosti tärkeää.",
    reversedLoveMeaning: "Rakkaudessa väärinkäsitykset tai epätasapainoinen sitoutuminen voivat etäännyttää. Puhu tarpeista ja arvioi, kohtaavatko toiveenne.",
    reversedWorkMeaning: "Työssä yhteistyö tai valinta voi tuntua arvojesi vastaiselta. Selkeytä prioriteetit ennen sopimukseen tai hankkeeseen sitoutumista.",
    reversedMoneyMeaning: "Taloudessa yhteinen päätös voi jakaa mielipiteitä tai perustua epäselviin arvoihin. Sopikaa tavoitteista ja vastuista avoimesti.",
  },
  "Vaunut / The Chariot": {
    reversedMeaning: "Vaunut nurinpäin kuvaavat suunnan katoamista, yliyrittämistä tai vaikeutta hallita ristiriitaisia voimia. Hidasta ja palauta huomio tärkeimpään tavoitteeseen.",
    reversedLoveMeaning: "Rakkaudessa eri suuntiin vetävät toiveet tai kontrollointi voivat aiheuttaa kitkaa. Sopikaa yhteisestä suunnasta painostamatta toista.",
    reversedWorkMeaning: "Työssä kiire tai päämäärättömyys voi hajottaa keskittymisen. Rajaa tehtäviä ja palauta etenemiselle selkeä suunnitelma.",
    reversedMoneyMeaning: "Taloudessa impulsiiviset ratkaisut tai hallitsemattomat menot voivat viedä budjettia sivuun. Seuraa kuluja ja vältä riskien kasvattamista.",
  },
  "Voima / Strength": {
    reversedMeaning: "Voima nurinpäin voi viitata epävarmuuteen, kärsimättömyyteen tai tunteiden patoamiseen. Kohtele itseäsi lempeästi ja rakenna luottamusta vähitellen.",
    reversedLoveMeaning: "Rakkaudessa haavoittuvuus voi tuntua vaikealta tai reaktiot olla tavallista voimakkaampia. Kuuntele tunteita ennen kuin vastaat niihin.",
    reversedWorkMeaning: "Työssä itseluottamus voi horjua tai kuormitus kasvaa liialliseksi. Pyydä palautetta ja jaa vastuita, äläkä vähättele osaamistasi.",
    reversedMoneyMeaning: "Taloudessa pelko tai impulsiivisuus voi vaikeuttaa tasapainoa. Tee pieniä hallittavia päätöksiä ja vältä rankaisemasta itseäsi takaiskuista.",
  },
  "Erakko / The Hermit": {
    reversedMeaning: "Erakko nurinpäin voi kertoa liiallisesta eristäytymisestä tai siitä, että välttelet sisäistä pohdintaa. Hae sopiva tasapaino oman tilan ja yhteyden välille.",
    reversedLoveMeaning: "Rakkaudessa vetäytyminen voi muuttua etäisyydeksi, jos tarpeista ei puhuta. Kerro, tarvitsetko aikaa vai tukea.",
    reversedWorkMeaning: "Työssä yksin puurtaminen tai suunnan puute voi hidastaa edistymistä. Pyydä näkökulmaa ja jaa keskeneräinen ajatus luotettavan kanssa.",
    reversedMoneyMeaning: "Taloudessa huolten kanssa yksin jääminen voi vaikeuttaa ratkaisuja. Hanki luotettavaa tietoa ja pyydä neuvoa tarvittaessa.",
  },
  "Kohtalon pyörä / Wheel of Fortune": {
    reversedMeaning: "Kohtalon pyörä nurinpäin voi kuvata muutoksen vastustamista tai tunnetta siitä, että sama kuvio toistuu. Tunnista oma vaikutusvaltasi ja muuta yhtä toimintatapaa.",
    reversedLoveMeaning: "Rakkaudessa vanha suhdekuvio saattaa toistua tai ajoitus tuntua hankalalta. Huomaa, mitä voit itse tehdä toisin.",
    reversedWorkMeaning: "Työssä viive tai odottamaton käänne voi vaatia suunnitelman päivittämistä. Keskity siihen, mitä voit hallita, ja valmistaudu joustavasti.",
    reversedMoneyMeaning: "Taloudessa vaihtelu tai epäonninen ajoitus voi vaatia varovaisuutta. Vältä uhkapeliä ja pidä puskuria mahdollisuuksien mukaan.",
  },
  "Oikeus / Justice": {
    reversedMeaning: "Oikeus nurinpäin voi viitata puolueellisuuteen, vastuun välttelyyn tai siihen, että tosiasiat ovat puutteellisia. Tarkista tiedot ja pyri reiluun arvioon.",
    reversedLoveMeaning: "Rakkaudessa epäreilu työnjako tai syyttely voi horjuttaa luottamusta. Kuunnelkaa toistenne kokemukset ja ottakaa vastuu omista teoista.",
    reversedWorkMeaning: "Työssä epäselvät päätökset tai epäoikeudenmukainen kohtelu voivat vaatia selvittämistä. Dokumentoi tapahtumat ja hae tarvittaessa tukea.",
    reversedMoneyMeaning: "Taloudessa virheellinen tieto tai epäedullinen sopimus voi tulla esiin. Tarkista laskelmat, ehdot ja velvoitteet huolellisesti.",
  },
  "Hirtetty / The Hanged Man": {
    reversedMeaning: "Hirtetty nurinpäin voi kertoa turhasta odottamisesta tai siitä, että pidät kiinni tilanteesta, joka ei enää opeta. Valitse pieni askel eteenpäin.",
    reversedLoveMeaning: "Rakkaudessa epätasapainoinen uhrautuminen voi jatkua ilman muutosta. Kerro rajoistasi ja arvioi, onko jousto molemminpuolista.",
    reversedWorkMeaning: "Työssä viivyttely tai haluttomuus muuttaa näkökulmaa voi jumittaa hanketta. Tee päätös siitä, jatkatko, muutatko vai päätätkö projektin.",
    reversedMoneyMeaning: "Taloudessa odottaminen voi pahentaa tilannetta, jos tarvittavat toimet viivästyvät. Selvitä vaihtoehdot ja tee realistinen suunnitelma.",
  },
  "Kuolema / Death": {
    reversedMeaning: "Kuolema nurinpäin kuvaa muutoksen vastustamista tai päättyneen vaiheen pitkittämistä. Tunnista, mikä pitää sinua kiinni vanhassa ja päästä irti omaan tahtiisi.",
    reversedLoveMeaning: "Rakkaudessa vanha kaava voi jatkua, vaikka se ei enää tue suhdetta. Keskustelkaa muutoksen tarpeesta tai siitä, mitä on aika päättää.",
    reversedWorkMeaning: "Työssä muutos tai projektin päätös voi viivästyä epävarmuuden vuoksi. Selvitä, mikä estää etenemistä ja sovi konkreettisesta seuraavasta askeleesta.",
    reversedMoneyMeaning: "Taloudessa vanhoista kulutustavoista tai suunnitelmista irrottautuminen voi olla vaikeaa. Aloita pienellä muutoksella ja seuraa sen vaikutusta.",
  },
  "Kohtuus /Temperance": {
    reversedMeaning: "Kohtuus nurinpäin kertoo epätasapainosta, liiallisuuksista tai siitä, että eri tarpeet eivät sovi yhteen. Palauta rytmi pienillä muutoksilla.",
    reversedLoveMeaning: "Rakkaudessa kärsimättömyys tai joustamaton suhtautuminen voi kärjistää eroja. Etsikää kompromissia, jossa kummankin tarpeet huomioidaan.",
    reversedWorkMeaning: "Työssä ylikuormitus tai huono työnjako voi heikentää yhteistyötä. Priorisoi ja sovi selkeämmin vastuista.",
    reversedMoneyMeaning: "Taloudessa epätasainen kulutus tai epärealistinen suunnitelma vaatii korjausta. Tee budjetista yksinkertainen ja toteuttamiskelpoinen.",
  },
  "Paholainen / The Devil": {
    reversedMeaning: "Paholainen nurinpäin voi merkitä sidoksen tunnistamista ja mahdollisuutta vapautua siitä. Muutos vaatii rehellisyyttä sekä käytännön tukea, jos tapa on juurtunut.",
    reversedLoveMeaning: "Rakkaudessa kontrolloiva tai riippuvuutta ruokkiva kuvio voi alkaa paljastua. Aseta turvalliset rajat ja hae apua, jos tilanne sitä vaatii.",
    reversedWorkMeaning: "Työssä haitallisesta paineesta tai vallankäytöstä voi olla mahdollista irrottautua. Selvitä vaihtoehdot ja suojaa hyvinvointiasi.",
    reversedMoneyMeaning: "Taloudessa velka tai kulutustapa saattaa vaatia aktiivista muutosta. Tee realistinen suunnitelma ja hae neuvontaa ajoissa.",
  },
  "Torni / The Tower": {
    reversedMeaning: "Torni nurinpäin voi kuvata muutoksen pelkoa tai mullistuksen jälkeistä hidasta toipumista. Rakenna turvallisuutta uudelleen pala palalta.",
    reversedLoveMeaning: "Rakkaudessa vaikeaa keskustelua tai välttämätöntä muutosta voidaan yrittää lykätä. Rehellisyys auttaa estämään ongelman syvenemistä.",
    reversedWorkMeaning: "Työssä muutos voi olla sisäinen tai sitä voidaan vastustaa, vaikka vanhat rakenteet eivät toimi. Arvioi riskit ja valmistaudu hallittuun uudistukseen.",
    reversedMoneyMeaning: "Taloudessa vahingon rajoittaminen on tärkeämpää kuin ongelman peittäminen. Selvitä tilanne ja tee korjausliikkeet mahdollisimman varhain.",
  },
  "Tähti / The Star": {
    reversedMeaning: "Tähti nurinpäin voi kertoa lannistumisesta tai vaikeudesta nähdä toivoa. Palaa pieniin asioihin, jotka auttavat palauttamaan luottamusta ja suuntaa.",
    reversedLoveMeaning: "Rakkaudessa pettymys voi tehdä haavoittuvuudesta vaikeaa. Rakenna luottamusta hitaasti ja ilmaise, mitä tarvitset tunteaksesi olosi turvalliseksi.",
    reversedWorkMeaning: "Työssä inspiraatio voi olla vähissä tai tavoitteet tuntua kaukaisilta. Pilko suunnitelma pieniksi saavutettaviksi vaiheiksi.",
    reversedMoneyMeaning: "Taloudessa epärealistiset odotukset tai toivottomuus voivat hämärtää vaihtoehtoja. Tarkista luvut ja keskity yhteen toteuttamiskelpoiseen tavoitteeseen.",
  },
  "Kuu / The Moon": {
    reversedMeaning: "Kuu nurinpäin voi tuoda epäselvyyksiä vähitellen näkyviin tai paljastaa, että pelot ovat vaikuttaneet arvioon. Tarkista tosiasiat ja etene maltilla.",
    reversedLoveMeaning: "Rakkaudessa salaisuudet tai väärät oletukset voivat tulla esiin. Puhukaa rehellisesti, mutta antakaa tunteiden tasaantua ennen lopullisia päätöksiä.",
    reversedWorkMeaning: "Työssä hämmentävä tieto voi selkiytyä, kun kysyt suoraan ja tarkistat yksityiskohdat. Vältä huhujen levittämistä.",
    reversedMoneyMeaning: "Taloudessa epäselvä tilanne voi vähitellen ratketa, mutta kaikki tiedot on silti tarkistettava. Vältä päätöksiä pelon tai toiveajattelun pohjalta.",
  },
  "Aurinko / The Sun": {
    reversedMeaning: "Aurinko nurinpäin voi merkitä viivästynyttä iloa, liiallista itsevarmuutta tai vaikeutta huomata hyvää. Säädä odotuksia menettämättä toivoa.",
    reversedLoveMeaning: "Rakkaudessa väärinkäsitys tai huomion epätasapaino voi varjostaa yhteistä iloa. Palaa avoimuuteen ja osoita arvostusta arjessa.",
    reversedWorkMeaning: "Työssä tunnustus tai onnistuminen voi viivästyä tai jäädä huomaamatta. Jatka työtäsi ja varmista, että tavoitteet ovat realistisia.",
    reversedMoneyMeaning: "Taloudessa optimismi voi peittää kulut tai liian suuret odotukset. Tarkista budjetti ennen kuin lisäät menoja.",
  },
  "Tuomio / Judgment": {
    reversedMeaning: "Tuomio nurinpäin voi kertoa itsensä tuomitsemisesta tai tärkeän päätöksen lykkäämisestä. Ota opit menneestä ja valitse seuraava askel ilman kohtuutonta syyllisyyttä.",
    reversedLoveMeaning: "Rakkaudessa vanhat asiat voivat jäädä käsittelemättä tai anteeksianto tuntua vaikealta. Puhu siitä, mitä tarvitaan eteenpäin pääsemiseksi.",
    reversedWorkMeaning: "Työssä epäily omasta suunnasta voi estää tarttumasta mahdollisuuteen. Arvioi kokemuksiasi realistisesti ja päätä, mitä haluat kehittää.",
    reversedMoneyMeaning: "Taloudessa menneiden päätösten katuminen ei yksin muuta tilannetta. Tarkista nykyiset vaihtoehdot ja tee suunnitelma korjaaville toimille.",
  },
  "Maailma /The World": {
    reversedMeaning: "Maailma nurinpäin kuvaa keskeneräisyyttä tai vaikeutta saattaa tärkeä vaihe päätökseen. Tunnista puuttuva askel ja keskity viimeistelemiseen.",
    reversedLoveMeaning: "Rakkaudessa suhde voi jäädä välitilaan tai yhteinen tavoite olla epäselvä. Puhukaa siitä, mikä auttaisi saavuttamaan sulkeuman tai etenemään.",
    reversedWorkMeaning: "Työssä projekti voi viivästyä tai onnistumista ei vielä huomata. Rajaa viimeiset tehtävät ja pyydä tarvittavat resurssit.",
    reversedMoneyMeaning: "Taloudessa tavoite voi olla lähellä mutta vaatia vielä suunnittelua. Tarkista puuttuvat velvoitteet ennen kuin pidät asiaa valmiina.",
  },
  "Miekkojen ässä": {
    reversedMeaning: "Miekkojen ässä nurinpäin voi merkitä sekavaa ajattelua, väärinkäsitystä tai ajatusta, jota ei osata ilmaista. Hanki lisätietoa ja selkeytä viesti.",
    reversedLoveMeaning: "Rakkaudessa terävät sanat tai puhumatta jäänyt asia voivat aiheuttaa etäisyyttä. Valitse rauhallinen hetki ja ilmaise asiasi rakentavasti.",
    reversedWorkMeaning: "Työssä tiedonkulku voi olla epäselvää tai suunnitelman perustelut puutteellisia. Tarkista faktat ennen päätöksen tekemistä.",
    reversedMoneyMeaning: "Taloudessa väärä tieto tai hätäinen tulkinta voi johtaa huonoon ratkaisuun. Varmista luvut ja lue ehdot uudelleen.",
  },
  "Miekkojen kaksi": {
    reversedMeaning: "Miekkojen kaksi nurinpäin kertoo pattitilanteen purkautumisesta tai siitä, että vältelty päätös tulee tehtäväksi. Hanki tarvittava tieto ja valitse tietoisesti.",
    reversedLoveMeaning: "Rakkaudessa vaikeneminen voi vaihtua vaikeaksi mutta tarpeelliseksi keskusteluksi. Kerro, mitä olet vältellyt sanomasta.",
    reversedWorkMeaning: "Työssä päätöksenteko voi nopeutua, kun ristiriitainen tieto selviää. Älä kuitenkaan kiirehdi ennen kuin olennaiset asiat ovat tiedossa.",
    reversedMoneyMeaning: "Taloudessa lykätty ratkaisu vaatii huomiota. Vertaa vaihtoehtoja ja tee päätös todellisten lukujen perusteella.",
  },
  "Miekkojen kolme": {
    reversedMeaning: "Miekkojen kolme nurinpäin kuvaa toipumista surusta tai kivun pitämistä sisällä. Anna tunteille turvallinen tila ja hae tukea tarpeen mukaan.",
    reversedLoveMeaning: "Rakkaudessa luottamusta voidaan alkaa rakentaa uudelleen, mutta haavat tarvitsevat aikaa. Älä kiirehdi sovintoa ennen kuin asiat on käsitelty.",
    reversedWorkMeaning: "Työssä pettymyksestä toipuminen voi avata mahdollisuuden korjata yhteistyötä. Ota palautteesta opit, mutta älä määritä itseäsi takaiskun kautta.",
    reversedMoneyMeaning: "Taloudessa menetyksen jälkeen voi alkaa asteittainen toipuminen. Tee realistinen suunnitelma ja anna muutoksille aikaa.",
  },
  "Miekkojen neljä": {
    reversedMeaning: "Miekkojen neljä nurinpäin voi kertoa levon puutteesta tai vaikeudesta palata toimintaan. Kuuntele jaksamistasi ja etene vähitellen.",
    reversedLoveMeaning: "Rakkaudessa pitkä hiljaisuus voi alkaa purkautua tai oma tila käydä liian eristäväksi. Ota yhteyttä, kun olet siihen valmis.",
    reversedWorkMeaning: "Työssä palautumisen tarve on yhä olemassa, vaikka tehtävät odottavat. Järjestä työtaakka ennen kuin palaat täydellä teholla.",
    reversedMoneyMeaning: "Taloudessa huolien jatkuva lykkääminen voi lisätä painetta. Ota pieni käytännön askel ja hae apua, jos tarvitset sitä.",
  },
  "Miekkojen viisi": {
    reversedMeaning: "Miekkojen viisi nurinpäin voi merkitä sovinnon mahdollisuutta tai konfliktin jälkeistä katumusta. Päätä, mitä olet valmis korjaamaan ja mitä rajoja tarvitset.",
    reversedLoveMeaning: "Rakkaudessa anteeksipyyntö tai riidan lopettaminen voi avata tien eteenpäin. Sovinto edellyttää, että molemmat ottavat vastuuta.",
    reversedWorkMeaning: "Työssä kilpailuasetelma voi rauhoittua, kun osapuolet keskittyvät ratkaisuun. Tunnista, mitä yhteistyö vaatii sinulta.",
    reversedMoneyMeaning: "Taloudellisessa kiistassa sovinto tai ehtojen uudelleen neuvottelu voi olla mahdollinen. Pidä keskustelu asiallisena ja dokumentoi sopimukset.",
  },
  "Miekkojen kuusi": {
    reversedMeaning: "Miekkojen kuusi nurinpäin kertoo vaikeudesta jättää vanha tilanne taakse tai siitä, että muutos viivästyy. Selvitä, mikä pitää sinua paikallaan.",
    reversedLoveMeaning: "Rakkaudessa vanhat riidat voivat seurata mukana uuteen vaiheeseen. Käsitelkää ne ennen kuin yritätte vain siirtyä eteenpäin.",
    reversedWorkMeaning: "Työssä siirtymä tai muutos voi tuntua jumittuneelta. Selvitä esteet ja pyydä tarvittavaa tukea etenemiseen.",
    reversedMoneyMeaning: "Taloudessa vakaampaan vaiheeseen pääsy voi viivästyä vanhojen velvoitteiden vuoksi. Tee etenemissuunnitelma ja seuraa sitä.",
  },
  "Miekkojen seitsemän": {
    reversedMeaning: "Miekkojen seitsemän nurinpäin voi paljastaa salailun tai kannustaa toimimaan avoimemmin. Ota vastuu teoistasi ja korjaa mahdolliset väärinkäsitykset.",
    reversedLoveMeaning: "Rakkaudessa salaisuus tai kiertely voi tulla esiin. Rehellinen keskustelu on tarpeen luottamuksen palauttamiseksi.",
    reversedWorkMeaning: "Työssä epäselvä toimintatapa voi paljastua tai oma strategia kaivata tarkistusta. Toimi läpinäkyvästi ja korjaa virheet ajoissa.",
    reversedMoneyMeaning: "Taloudessa piilokulut tai aiemmin ohitetut yksityiskohdat voivat tulla näkyviin. Tarkista asiakirjat ja ilmoita virheistä rehellisesti.",
  },
  "Miekkojen kahdeksan": {
    reversedMeaning: "Miekkojen kahdeksan nurinpäin merkitsee mahdollisuutta vapautua rajoittavasta uskomuksesta tai alkaa nähdä vaihtoehtoja. Etene pienin, konkreettisin askelin.",
    reversedLoveMeaning: "Rakkaudessa pelko voi hellittää, kun tarpeista puhutaan avoimesti. Älä kuitenkaan painosta itseäsi tai toista nopeaan ratkaisuun.",
    reversedWorkMeaning: "Työssä voit huomata uuden ulospääsyn tai saada rohkeutta pyytää muutosta. Kartoita vaihtoehdot ja hyödynnä saatavilla oleva tuki.",
    reversedMoneyMeaning: "Taloudessa selkeämpi tieto voi auttaa purkamaan voimattomuuden tunnetta. Selvitä vaihtoehdot ja tee yksi hallittava muutos kerrallaan.",
  },
  "Miekkojen yhdeksän": {
    reversedMeaning: "Miekkojen yhdeksän nurinpäin voi kertoa huolien hellittämisestä tai niiden piilottamisesta. Puhu kuormituksesta ja hae tukea ennen kuin se kasvaa.",
    reversedLoveMeaning: "Rakkaudessa ahdistus voi vähentyä avoimen keskustelun avulla. Jos huoli jatkuu, älä jää sen kanssa yksin.",
    reversedWorkMeaning: "Työssä stressi voi alkaa helpottaa, kun kuormaa järjestellään uudelleen. Pyydä selkeät prioriteetit ja pidä kiinni palautumisesta.",
    reversedMoneyMeaning: "Taloudessa huoli voi lieventyä, kun tilanne kartoitetaan numeroina. Älä peitä ongelmaa, vaan hae apua ja tee realistinen suunnitelma.",
  },
  "Miekkojen kymmenen": {
    reversedMeaning: "Miekkojen kymmenen nurinpäin kuvaa toipumisen alkua tai vaikeutta hyväksyä päättynyt vaihe. Anna itsellesi aikaa ja rakenna voimia vähitellen.",
    reversedLoveMeaning: "Rakkaudessa suhteen haavoista voidaan toipua, jos molemmat haluavat käsitellä niitä. Älä palaa vanhaan ilman muutosta.",
    reversedWorkMeaning: "Työssä pahin vaihe voi olla ohi, mutta palautuminen ja suunnan löytäminen vievät aikaa. Aloita tärkeimmistä perusteista.",
    reversedMoneyMeaning: "Taloudessa vaikean jakson jälkeen voi näkyä ensimmäisiä helpotuksen merkkejä. Pidä kiinni suunnitelmasta ja vältä uusia riskejä.",
  },
  "Miekkojen lähetti": {
    reversedMeaning: "Miekkojen lähetti nurinpäin voi kertoa hätiköidyistä sanoista, huhujen levittämisestä tai tiedon puutteesta. Tarkista lähteet ennen viestin jakamista.",
    reversedLoveMeaning: "Rakkaudessa viestit voivat olla epäselviä tai liian teräviä. Kysy suoraan, mitä toinen tarkoittaa, ja vältä tulkitsemasta kaikkea pahimman kautta.",
    reversedWorkMeaning: "Työssä keskeneräinen tieto tai huolimaton viestintä voi aiheuttaa virheitä. Tarkista faktat ja viimeistele työ ennen esittämistä.",
    reversedMoneyMeaning: "Taloudessa kokemattomuus tai epäluotettava neuvo voi johtaa virheeseen. Perehdy asiaan ja pyydä asiantunteva toinen mielipide.",
  },
  "Miekkojen ritari": {
    reversedMeaning: "Miekkojen ritari nurinpäin varoittaa hätäilystä, riitaisuudesta tai toiminnasta ilman suunnitelmaa. Hidasta ja mieti sanojesi sekä tekojesi seuraukset.",
    reversedLoveMeaning: "Rakkaudessa impulsiiviset sanat tai riidan voittaminen voivat satuttaa. Pidä tauko ennen vastaamista ja kuuntele toisen näkökulma.",
    reversedWorkMeaning: "Työssä kiire voi aiheuttaa virheitä tai konflikteja. Tarkista prioriteetit ja sovi etenemisestä ennen kuin ryntäät toimintaan.",
    reversedMoneyMeaning: "Taloudessa hätäinen riskinotto tai harkitsematon ostos voi kostautua. Odota, tarkista ehdot ja päätä vasta sitten.",
  },
  "Miekkojen kuningatar": {
    reversedMeaning: "Miekkojen kuningatar nurinpäin voi kuvata liian kovaa arvostelua, kyynisyyttä tai vääristynyttä tulkintaa. Erota tosiasiat loukkaantumisesta ja puhu kunnioittavasti.",
    reversedLoveMeaning: "Rakkaudessa kylmyys tai jatkuva kritiikki voi vaikeuttaa läheisyyttä. Ilmaise rajasi lempeästi ja kuuntele myös toisen tunteita.",
    reversedWorkMeaning: "Työssä ankara viestintä tai puolueellisuus voi heikentää yhteistyötä. Perustele näkemyksesi ja anna palautetta rakentavasti.",
    reversedMoneyMeaning: "Taloudessa epäluulo tai liian tiukka kontrolli voi estää järkevän suunnittelun. Tarkista faktat ja tee päätökset ilman kostomotiivia.",
  },
  "Miekkojen kuningas": {
    reversedMeaning: "Miekkojen kuningas nurinpäin varoittaa vallan väärinkäytöstä, jäykästä ajattelusta tai puolueellisista päätöksistä. Arvioi perustelusi ja kuuntele vastanäyttöä.",
    reversedLoveMeaning: "Rakkaudessa kylmä järkeily tai määräily voi tukahduttaa tunteet. Tee tilaa haavoittuvuudelle ja päätöksille, jotka huomioivat molemmat.",
    reversedWorkMeaning: "Työssä autoritaarinen johtaminen tai epäselvät säännöt voivat aiheuttaa ongelmia. Dokumentoi sovitut asiat ja hae tarvittaessa tukea.",
    reversedMoneyMeaning: "Taloudessa liian itsevarma tai epäeettinen päätös voi lisätä riskiä. Hanki riippumatonta tietoa ja varmista, että toiminta on läpinäkyvää.",
  },
  "Sauvojen ässä": {
    reversedMeaning: "Sauvojen ässä nurinpäin kertoo viivästyneestä alusta tai hiipuneesta innostuksesta. Etsi, mikä estää energiaa virtaamasta ja aloita pienemmästä.",
    reversedLoveMeaning: "Rakkaudessa kipinä voi olla vähissä tai aloitteet jäädä yksipuolisiksi. Puhukaa läheisyyden tarpeista ilman syyttelyä.",
    reversedWorkMeaning: "Työssä idea voi jäädä käynnistymättä resurssien tai suunnan puutteen vuoksi. Testaa pienesti ennen kuin hylkäät sen.",
    reversedMoneyMeaning: "Taloudessa uusi mahdollisuus voi viivästyä tai olla vielä epäkypsä. Älä sijoita ennen kuin suunnitelma ja ehdot ovat selvät.",
  },
  "Sauvojen kaksi": {
    reversedMeaning: "Sauvojen kaksi nurinpäin voi kuvata päätöksen pelkoa tai suunnitelman puutteellisuutta. Valitse toteuttamiskelpoinen suunta täydellisen varmuuden odottamisen sijaan.",
    reversedLoveMeaning: "Rakkaudessa yhteinen tulevaisuus voi tuntua epäselvältä tai toinen epäröidä sitoutumista. Keskustele toiveista painostamatta.",
    reversedWorkMeaning: "Työssä liian varovainen suunnittelu voi estää etenemisen tai tavoitteet olla epärealistisia. Tarkista lähtökohdat ja sovi ensimmäisestä askeleesta.",
    reversedMoneyMeaning: "Taloudessa epäselvät tavoitteet voivat johtaa poukkoileviin päätöksiin. Aseta prioriteetit ja laadi realistinen suunnitelma.",
  },
  "Sauvojen kolme": {
    reversedMeaning: "Sauvojen kolme nurinpäin voi kertoa viivästyksistä tai odotuksista, jotka eivät vastaa todellisuutta. Tarkista suunnitelma ja etsi joustavampi reitti.",
    reversedLoveMeaning: "Rakkaudessa etäisyys tai eri tulevaisuudenkuvat voivat hidastaa etenemistä. Varmistakaa, että tavoitteet ovat yhteensopivia.",
    reversedWorkMeaning: "Työssä yhteistyö tai laajentuminen voi kohdata esteitä. Selvitä syy ja päivitä aikataulu ennen lisäresurssien käyttöä.",
    reversedMoneyMeaning: "Taloudessa odotettu tuotto tai edistys voi viivästyä. Perusta seuraavat päätökset toteutuneisiin lukuihin, älä pelkkään ennusteeseen.",
  },
  "Sauvojen neljä": {
    reversedMeaning: "Sauvojen neljä nurinpäin voi kuvata epävakaata kotia, keskeytynyttä juhlaa tai tunnetta, ettei kuulu joukkoon. Rakenna turvaa pienin keinoin.",
    reversedLoveMeaning: "Rakkaudessa yhteinen arki tai juhla voi tuntua kireältä. Puhukaa odotuksista ja tehkää tilaa myös omalle ajalle.",
    reversedWorkMeaning: "Työssä tiimin ilmapiiri tai välitavoitteen saavuttaminen voi olla epävakaa. Selkeyttäkää roolit ja tunnustakaa tehdyt ponnistelut.",
    reversedMoneyMeaning: "Taloudessa juhla- tai kotikulut voivat ylittää suunnitelman. Aseta rajat menoille ja sovi kustannuksista etukäteen.",
  },
  "Sauvojen viisi": {
    reversedMeaning: "Sauvojen viisi nurinpäin voi merkitä konfliktin rauhoittumista tai riidan välttelyä, joka jättää ongelman ratkaisematta. Etsi rakentava tapa käsitellä erimielisyys.",
    reversedLoveMeaning: "Rakkaudessa riita voi laantua, mutta taustalla oleva harmitus vaatii yhä keskustelua. Kuunnelkaa toistenne näkökulmia.",
    reversedWorkMeaning: "Työssä kilpailu voi muuttua yhteistyöksi tai jatkua piilossa. Tee pelisäännöt selväksi ja puutu epäasialliseen toimintaan.",
    reversedMoneyMeaning: "Taloudessa erimielisyys yhteisistä menoista voi jäädä kytemään. Sopikaa konkreettisista rajoista ja vastuista.",
  },
  "Sauvojen kuusi": {
    reversedMeaning: "Sauvojen kuusi nurinpäin voi kertoa tunnustuksen puutteesta, epävarmuudesta tai menestyksen liiallisesta tavoittelusta. Arvioi edistystä myös omilla mittareillasi.",
    reversedLoveMeaning: "Rakkaudessa huomion tarve tai mustasukkaisuus voi varjostaa yhteyttä. Osoittakaa arvostusta ilman kilpailua.",
    reversedWorkMeaning: "Työssä saavutuksesi voivat jäädä huomaamatta tai itsevarmuus horjua. Tuo tuloksesi esiin ja pyydä selkeää palautetta.",
    reversedMoneyMeaning: "Taloudessa palkkio tai odotettu onnistuminen voi viivästyä. Vältä kuluttamasta ennakoituja tuloja ennen niiden varmistumista.",
  },
  "Sauvojen seitsemän": {
    reversedMeaning: "Sauvojen seitsemän nurinpäin voi kuvata uupumista jatkuvaan puolustautumiseen tai rajojen pettämistä. Valitse taistelusi ja pyydä tukea.",
    reversedLoveMeaning: "Rakkaudessa ulkopuolinen paine tai jatkuva puolustuskanta voi väsyttää suhdetta. Sopikaa, miten suojelette yhteyttä yhdessä.",
    reversedWorkMeaning: "Työssä vastustus voi tuntua ylivoimaiselta tai omia rajoja ei huomioida. Arvioi, mistä kannattaa neuvotella ja mihin tarvitset tukea.",
    reversedMoneyMeaning: "Taloudessa resurssien suojaaminen voi olla vaikeaa tai riskit kasaantua. Tee rajat ja menojen seuranta näkyviksi.",
  },
  "Sauvojen kahdeksan": {
    reversedMeaning: "Sauvojen kahdeksan nurinpäin kertoo viiveistä, väärinymmärryksistä tai liian nopeasta etenemisestä. Tarkista aikataulut ja viestit ennen uusia toimia.",
    reversedLoveMeaning: "Rakkaudessa yhteydenpito voi katketa tai viestit ymmärretään väärin. Selvennä asia kasvotusten, jos mahdollista.",
    reversedWorkMeaning: "Työssä kiire tai myöhästyneet tiedot voivat sotkea projektin. Varmista, että kaikki tietävät ajantasaiset aikataulut.",
    reversedMoneyMeaning: "Taloudessa maksun, tarjouksen tai päätöksen viive voi vaatia kärsivällisyyttä. Älä yritä korjata tilannetta hätiköidyllä riskillä.",
  },
  "Sauvojen yhdeksän": {
    reversedMeaning: "Sauvojen yhdeksän nurinpäin voi merkitä uupumista, liiallista epäluuloa tai vaikeutta pyytää apua. Lepää ja arvioi, mitä todella on puolustettava.",
    reversedLoveMeaning: "Rakkaudessa vanhat haavat voivat tehdä luottamuksesta vaikeaa. Kerro rajoistasi ja anna turvallisuuden rakentua ilman painetta.",
    reversedWorkMeaning: "Työssä jatkuva ylikuormitus voi heikentää jaksamista ja keskittymistä. Rajaa tehtäviä ja neuvottele tuesta.",
    reversedMoneyMeaning: "Taloudessa jatkuva varuillaanolo voi kuluttaa voimavaroja tai riskit jäädä huomaamatta. Tarkista tilanne rauhallisesti ja hae neuvoa.",
  },
  "Sauvojen kymmenen": {
    reversedMeaning: "Sauvojen kymmenen nurinpäin kehottaa luopumaan liiallisesta taakasta tai pyytämään apua. Kaikkea vastuuta ei tarvitse kantaa yksin.",
    reversedLoveMeaning: "Rakkaudessa kuormitus tai epätasainen vastuunjako voi kasautua. Sopikaa konkreettisesta työnjaosta ja palautumisesta.",
    reversedWorkMeaning: "Työssä tehtäviä voidaan delegoida tai prioriteetteja karsia. Nosta ylikuormitus esiin ennen kuin se vaikuttaa terveyteen.",
    reversedMoneyMeaning: "Taloudessa velvoitteiden paino voi vaatia uudelleenjärjestelyä. Selvitä neuvottelu- ja tukivaihtoehdot ajoissa.",
  },
  "Sauvojen lähetti": {
    reversedMeaning: "Sauvojen lähetti nurinpäin voi kuvata hajanaista innostusta tai keskeneräisiä ideoita. Valitse yksi kokeilu ja vie se loppuun ennen seuraavaa.",
    reversedLoveMeaning: "Rakkaudessa viestit tai kiinnostus voivat olla epäjohdonmukaisia. Selvitä, mitä kumpikin todella etsii.",
    reversedWorkMeaning: "Työssä uusi idea voi jäädä puheeksi tai suunta vaihtua jatkuvasti. Tee pieni toteutussuunnitelma ja pidä siitä kiinni.",
    reversedMoneyMeaning: "Taloudessa kokemattomuus tai impulsiivinen innostus voi johtaa harkitsemattomaan menoon. Tutki vaihtoehdot ennen ostamista.",
  },
  "Sauvojen ritari": {
    reversedMeaning: "Sauvojen ritari nurinpäin varoittaa hätäilystä, levottomuudesta tai suunnan vaihtamisesta kesken kaiken. Hidasta ja päätä, mihin sitoudut.",
    reversedLoveMeaning: "Rakkaudessa kuuma-kylmä käytös tai kiire voi tehdä suhteesta epävarman. Puhu sitoutumisesta ja pidä lupauksesi.",
    reversedWorkMeaning: "Työssä impulsiivinen päätös tai keskeneräisten tehtävien kasautuminen voi hidastaa tavoitteita. Tee realistinen aikataulu.",
    reversedMoneyMeaning: "Taloudessa uhkarohkea sijoitus tai nopeat ostokset voivat aiheuttaa tappioita. Aseta rajat ja tarkista riskit.",
  },
  "Sauvojen kuningatar": {
    reversedMeaning: "Sauvojen kuningatar nurinpäin voi viitata epävarmuuteen, mustasukkaisuuteen tai muiden huomion liialliseen tavoitteluun. Palauta luottamus omaan arvoosi.",
    reversedLoveMeaning: "Rakkaudessa epävarmuus voi muuttua kontrolliksi tai kilpailuksi. Puhu tarpeista ja vahvista suhdetta ilman vertailua muihin.",
    reversedWorkMeaning: "Työssä itsevarmuuden puute tai dominoiva ilmapiiri voi estää luovuuden. Tuo ideasi esiin ja anna muillekin tilaa.",
    reversedMoneyMeaning: "Taloudessa näyttämisenhalu tai epävarmuus voi johtaa liialliseen kulutukseen. Tee valintoja omien tavoitteidesi, ei muiden vaikutelman mukaan.",
  },
  "Sauvojen kuningas": {
    reversedMeaning: "Sauvojen kuningas nurinpäin voi kuvata kärsimätöntä johtamista tai suuria suunnitelmia ilman toteutusta. Kuuntele muita ja palauta suunnitelma käytännön tasolle.",
    reversedLoveMeaning: "Rakkaudessa vahva tahto voi muuttua määräilyksi tai suhteen tarpeiden sivuuttamiseksi. Jaa päätösvaltaa ja kuuntele kumppania.",
    reversedWorkMeaning: "Työssä kunnianhimo ilman selkeää toteutusta voi kuormittaa tiimiä. Aseta realistiset tavoitteet ja vastuut.",
    reversedMoneyMeaning: "Taloudessa ylioptimistinen riski tai hallitsematon laajentuminen voi vaarantaa vakauden. Tarkista laskelmat ja kysy riippumatonta arviota.",
  },
  "Maljojen ässä": {
    reversedMeaning: "Maljojen ässä nurinpäin voi kertoa tunteiden patoamisesta tai vaikeudesta vastaanottaa läheisyyttä. Huolehdi tunne-elämästäsi ja anna itsellesi aikaa avautua.",
    reversedLoveMeaning: "Rakkaudessa torjutut tunteet tai epätasainen kiintymys voivat aiheuttaa etäisyyttä. Kerro tarpeistasi ilman painostusta.",
    reversedWorkMeaning: "Työssä luova virta tai motivaatio voi olla hetkellisesti tukossa. Pidä tauko ja etsi, mikä teki työstä aiemmin merkityksellistä.",
    reversedMoneyMeaning: "Taloudessa tunnepohjaiset ostokset voivat toimia lohdutuksena. Tunnista tarve ostoksen takana ja etsi muita tapoja huolehtia itsestäsi.",
  },
  "Maljojen kaksi": {
    reversedMeaning: "Maljojen kaksi nurinpäin voi viitata väärinymmärrykseen, epätasaiseen kumppanuuteen tai yhteyden hiipumiseen. Selvitä, ovatko odotukset molemminpuolisia.",
    reversedLoveMeaning: "Rakkaudessa ristiriidat tai epätasainen panostus kaipaavat avointa keskustelua. Kuunnelkaa toistenne tarpeet ennen päätöksiä.",
    reversedWorkMeaning: "Työssä yhteistyö tai sopimus voi olla epätasapainossa. Selkeyttäkää roolit ja sopikaa odotuksista uudelleen.",
    reversedMoneyMeaning: "Taloudessa yhteinen päätös tai kustannusten jako voi aiheuttaa kitkaa. Kirjatkaa vastuut ja sopikaa reiluista ehdoista.",
  },
  "Maljojen kolme": {
    reversedMeaning: "Maljojen kolme nurinpäin voi kertoa liiallisesta juhlimisesta, ulkopuolisuuden tunteesta tai sosiaalisesta ristiriidasta. Etsi yhteyttä, joka tuntuu aidolta.",
    reversedLoveMeaning: "Rakkaudessa ystävien vaikutus tai kolmas osapuoli voi sotkea tilannetta. Puhukaa rajoista ja siitä, mikä kuuluu suhteeseenne.",
    reversedWorkMeaning: "Työssä ryhmän sisäinen kitka tai puutteellinen yhteistyö voi hidastaa onnistumista. Palatkaa yhteiseen tavoitteeseen.",
    reversedMoneyMeaning: "Taloudessa yhteiset menot tai juhliminen voivat ylittää kohtuuden. Sopikaa budjetista ennen tapahtumaa.",
  },
  "Maljojen neljä": {
    reversedMeaning: "Maljojen neljä nurinpäin voi merkitä uutta kiinnostusta tai halua päästä irti pysähtyneisyydestä. Huomaa mahdollisuudet, mutta valitse harkiten.",
    reversedLoveMeaning: "Rakkaudessa vetäytyminen voi alkaa hellittää ja uusi yhteys kiinnostaa. Ole avoin, mutta tunnista, mitä todella haluat.",
    reversedWorkMeaning: "Työssä motivaatio voi palata tai uusi vaihtoehto tulla näkyviin. Tartu tilaisuuteen, jos se vastaa tavoitteitasi.",
    reversedMoneyMeaning: "Taloudessa aiemmin sivuutettu mahdollisuus voi olla tutkimisen arvoinen. Tarkista ehdot ja vältä päätöksiä pelkästä kyllästymisestä.",
  },
  "Maljojen viisi": {
    reversedMeaning: "Maljojen viisi nurinpäin kuvaa surusta toipumista tai halua päästää pettymyksestä irti. Huomaa, mitä tukea ja mahdollisuuksia on yhä jäljellä.",
    reversedLoveMeaning: "Rakkaudessa anteeksianto tai sovinto voi olla mahdollinen, jos tapahtunutta käsitellään rehellisesti. Toipuminen etenee omaan tahtiinsa.",
    reversedWorkMeaning: "Työssä takaiskusta voi alkaa palautua ja nähdä uusia vaihtoehtoja. Ota opit mukaan ilman, että jäät syyttämään itseäsi.",
    reversedMoneyMeaning: "Taloudellisesta pettymyksestä toipuminen voi alkaa pienillä korjaavilla päätöksillä. Keskity käytettävissä oleviin resursseihin.",
  },
  "Maljojen kuusi": {
    reversedMeaning: "Maljojen kuusi nurinpäin voi kertoa menneeseen takertumisesta tai tarpeesta kasvaa vanhoista rooleista ulos. Suuntaa huomio nykyisiin tarpeisiin.",
    reversedLoveMeaning: "Rakkaudessa vanha suhde tai muistot voivat estää näkemästä nykyhetkeä. Arvioi yhteyttä sen perusteella, miten se toimii nyt.",
    reversedWorkMeaning: "Työssä vanhat tavat eivät ehkä enää palvele nykyistä tilannetta. Ole valmis oppimaan uutta ja päivittämään osaamistasi.",
    reversedMoneyMeaning: "Taloudessa lapsuudesta tai menneistä kokemuksista opitut tavat voivat vaikuttaa valintoihin. Tarkista, ovatko ne yhä hyödyllisiä.",
  },
  "Maljojen seitsemän": {
    reversedMeaning: "Maljojen seitsemän nurinpäin voi merkitä vaihtoehtojen selkiytymistä tai haavekuplasta heräämistä. Valitse realistinen tavoite ja keskity siihen.",
    reversedLoveMeaning: "Rakkaudessa epärealistiset odotukset voivat väistyä ja todellinen yhteys tulla näkyviin. Keskustele siitä, mitä kumpikin on valmis antamaan.",
    reversedWorkMeaning: "Työssä valinnan tekeminen helpottuu, kun turhat vaihtoehdot karsitaan. Muuta paras idea konkreettiseksi toimintasuunnitelmaksi.",
    reversedMoneyMeaning: "Taloudessa houkuttelevan mutta epärealistisen tarjouksen luonne voi paljastua. Tee päätös tarkistettujen tietojen perusteella.",
  },
  "Maljojen kahdeksan": {
    reversedMeaning: "Maljojen kahdeksan nurinpäin voi kuvata lähtemisen pelkoa tai palaamista asiaan, joka ei ole muuttunut. Selvitä, mitä oikeasti tarvitset.",
    reversedLoveMeaning: "Rakkaudessa irrottautuminen voi viivästyä tai vanha suhdekuvio vetää takaisin. Arvioi, ovatko olosuhteet muuttuneet käytännössä.",
    reversedWorkMeaning: "Työssä tyytymättömyys voi jatkua, vaikka muutosta lykätään. Tutki vaihtoehdot ja laadi turvallinen siirtymäsuunnitelma.",
    reversedMoneyMeaning: "Taloudessa vanhasta suunnitelmasta luopuminen voi tuntua vaikealta, vaikka se ei enää toimi. Tarkista todelliset kustannukset ja hyödyt.",
  },
  "Maljojen yhdeksän": {
    reversedMeaning: "Maljojen yhdeksän nurinpäin voi viitata tyytymättömyyteen, liiallisuuksiin tai ulkoiseen menestykseen, joka ei tunnu täyttävältä. Palaa todellisiin tarpeisiisi.",
    reversedLoveMeaning: "Rakkaudessa omien toiveiden täyttyminen ei välttämättä tuo läheisyyttä, jos yhteys jää yksipuoliseksi. Huomioi molempien tarpeet.",
    reversedWorkMeaning: "Työssä tunnustus tai saavutus voi tuntua odotettua tyhjemmältä. Pohdi, mikä tekisi työstä merkityksellisempää.",
    reversedMoneyMeaning: "Taloudessa mukavuuden tavoittelu voi johtaa ylikulutukseen. Erota hetkellinen mielihyvä pitkäaikaisesta hyvinvoinnista.",
  },
  "Maljojen kymmenen": {
    reversedMeaning: "Maljojen kymmenen nurinpäin voi kuvata ristiriitoja läheisissä suhteissa tai kuvaa harmoniasta, joka ei vastaa todellisuutta. Puhu ongelmista lempeästi.",
    reversedLoveMeaning: "Rakkaudessa perheen tai kumppanin odotukset voivat olla ristiriidassa. Määritelkää yhdessä, millainen yhteinen hyvinvointi tuntuu aidolta.",
    reversedWorkMeaning: "Työssä tiimin ilmapiiri tai yhteiset arvot voivat olla epäselviä. Nosta huoli esiin rakentavasti ja etsi yhteinen pohja.",
    reversedMoneyMeaning: "Taloudessa perheen yhteiset menot tai tavoitteet voivat aiheuttaa erimielisyyttä. Sopikaa vastuista ja pitkän aikavälin prioriteeteista.",
  },
  "Maljojen lähetti": {
    reversedMeaning: "Maljojen lähetti nurinpäin voi merkitä tunneherkkyyttä, epäkypsää viestintää tai luovan ilmaisun tukosta. Puhu lempeästi ja tarkista tulkintasi.",
    reversedLoveMeaning: "Rakkaudessa viesti voi jäädä epäselväksi tai ihastus perustua haavekuvaan. Etene rauhassa ja katso, vastaavatko teot sanoja.",
    reversedWorkMeaning: "Työssä luova idea voi jäädä toteutumatta tai palaute tuntua henkilökohtaiselta. Pyydä konkreettisia neuvoja ja jatka harjoittelua.",
    reversedMoneyMeaning: "Taloudessa tunnepohjainen päätös tai kokemattomuus voi tuoda yllätyksen. Tarkista tiedot ennen ostamista tai sopimista.",
  },
  "Maljojen ritari": {
    reversedMeaning: "Maljojen ritari nurinpäin voi kuvata epärealistisia haaveita, vaihtelevia lupauksia tai tunteilla vaikuttamista. Arvioi tekoja ja pidä jalat maassa.",
    reversedLoveMeaning: "Rakkaudessa romanttiset lupaukset eivät ehkä toteudu tai suhde jää epäselväksi. Pyydä rehellisyyttä ja suojaa omia rajojasi.",
    reversedWorkMeaning: "Työssä innostava tarjous voi olla käytännössä hatara. Selvitä vastuut ja ehdot ennen kuin sitoudut.",
    reversedMoneyMeaning: "Taloudessa houkutteleva tarjous tai impulsiivinen sijoitus vaatii erityistä tarkistusta. Älä luota pelkkään hyvään vaikutelmaan.",
  },
  "Maljojen kuningatar": {
    reversedMeaning: "Maljojen kuningatar nurinpäin voi kertoa tunnekuormasta, rajojen hämärtymisestä tai omien tarpeiden sivuuttamisesta. Palauta huolenpito myös itseesi.",
    reversedLoveMeaning: "Rakkaudessa liiallinen uhrautuminen tai tunneperäinen kontrolli voi kuormittaa suhdetta. Kerro tarpeistasi ja aseta rajat lempeästi.",
    reversedWorkMeaning: "Työssä muiden tunteiden kantaminen voi viedä liikaa energiaa. Rajaa auttamista ja hae tukea kuormituksen jakamiseen.",
    reversedMoneyMeaning: "Taloudessa tunneperäinen kulutus tai toisten puolesta maksaminen voi heikentää omaa turvaa. Aseta selkeät rajat.",
  },
  "Maljojen kuningas": {
    reversedMeaning: "Maljojen kuningas nurinpäin voi viitata tunteiden tukahduttamiseen, ailahtelevuuteen tai hienovaraiseen manipulointiin. Tunnista tunne ja ilmaise se vastuullisesti.",
    reversedLoveMeaning: "Rakkaudessa tunteiden salaaminen tai vaihtelu voi vaikeuttaa luottamusta. Puhu suoraan ja vältä käyttämästä hiljaisuutta vallankäyttönä.",
    reversedWorkMeaning: "Työssä paine voi johtaa reaktioihin, jotka heikentävät yhteistyötä. Hae tasapainoa ja pyydä tukea ennen vaikeaa keskustelua.",
    reversedMoneyMeaning: "Taloudessa mielialan vaikutus päätöksiin voi kasvaa. Odota tunnekuohun laantumista ja tarkista päätösten perusteet.",
  },
  "Pentaakkelien ässä": {
    reversedMeaning: "Pentaakkelien ässä nurinpäin voi merkitä viivästynyttä mahdollisuutta tai heikkoa pohjatyötä. Tarkista resurssit ja vahvista suunnitelmaa ennen aloittamista.",
    reversedLoveMeaning: "Rakkaudessa suhde voi kaivata käytännön panostusta ja yhteistä aikaa. Älä anna kiireen tai epävarmuuden viedä pohjaa läheisyydeltä.",
    reversedWorkMeaning: "Työssä uusi mahdollisuus voi viivästyä tai vaatia lisävalmisteluja. Tarkista ehdot ja varmista tarvittavat taidot.",
    reversedMoneyMeaning: "Taloudessa odotettu tulo tai sijoitus voi jäädä toteutumatta suunnitellusti. Älä käytä rahaa ennen kuin mahdollisuus on varmistunut.",
  },
  "Pentaakkelien kaksi": {
    reversedMeaning: "Pentaakkelien kaksi nurinpäin kertoo ylikuormituksesta tai siitä, että resurssit eivät enää riitä kaikkeen. Karsi tehtäviä ja palauta tasapaino.",
    reversedLoveMeaning: "Rakkaudessa kiire ja vastuut voivat jättää yhteyden vähälle huomiolle. Sopikaa ajasta ja jakakaa arjen kuorma.",
    reversedWorkMeaning: "Työssä liian moni tehtävä yhtä aikaa voi johtaa virheisiin. Priorisoi ja neuvottele realistisemmasta aikataulusta.",
    reversedMoneyMeaning: "Taloudessa menot voivat ylittää tulot tai seuranta jäädä puutteelliseksi. Tee ajantasainen budjetti ja puutu ongelmaan ajoissa.",
  },
  "Pentaakkelien kolme": {
    reversedMeaning: "Pentaakkelien kolme nurinpäin voi viitata heikkoon yhteistyöhön tai työn laatuun, jota ei ole sovittu selkeästi. Selkeytä roolit ja pyydä palautetta.",
    reversedLoveMeaning: "Rakkaudessa arjen yhteistyö tai yhteiset tavoitteet voivat olla epätasapainossa. Sopikaa käytännön vastuista yhdessä.",
    reversedWorkMeaning: "Työssä osaamista ei ehkä huomioida tai tiimi ei toimi yhteisen suunnitelman mukaan. Selkeytä odotukset ja paranna viestintää.",
    reversedMoneyMeaning: "Taloudessa yhteishanke voi kärsiä epäselvistä rooleista tai huolimattomasta suunnittelusta. Sopikaa ehdot kirjallisesti.",
  },
  "Pentaakkelien neljä": {
    reversedMeaning: "Pentaakkelien neljä nurinpäin voi merkitä hallitsematonta kulutusta tai liiallisesta kontrollista hellittämistä. Etsi turvallinen, joustava tasapaino.",
    reversedLoveMeaning: "Rakkaudessa takertuminen tai omistushalu voi alkaa hellittää, mutta turvattomuus tarvitsee yhä keskustelua. Rakenna luottamusta tekojen avulla.",
    reversedWorkMeaning: "Työssä muutos voi vaatia luopumista vanhasta asemasta tai toimintatavasta. Arvioi riskit, mutta pysy avoimena kehitykselle.",
    reversedMoneyMeaning: "Taloudessa rahaa voi valua huomaamatta tai säästäminen olla liian jäykkää. Tarkista kulut ja luo realistiset rajat.",
  },
  "Pentaakkelien viisi": {
    reversedMeaning: "Pentaakkelien viisi nurinpäin voi kertoa avun löytymisestä tai toipumisen alkamisesta vaikean jakson jälkeen. Ota tuki vastaan ja etene käytännöllisesti.",
    reversedLoveMeaning: "Rakkaudessa ulkopuolisuuden tunne voi alkaa hellittää, kun yhteys palautetaan. Kerro, millaista tukea tarvitset.",
    reversedWorkMeaning: "Työssä vaikean vaiheen jälkeen voi avautua uusi mahdollisuus tai apu. Hyödynnä tarjolla olevat resurssit ja päivitä suunnitelmaa.",
    reversedMoneyMeaning: "Taloudessa helpotus voi alkaa järjestelyjen, neuvonnan tai tuen kautta. Tee realistinen suunnitelma ja etene yksi asia kerrallaan.",
  },
  "Pentaakkelien kuusi": {
    reversedMeaning: "Pentaakkelien kuusi nurinpäin voi viitata epätasaiseen antamiseen, velkaan tai avun ehdollisuuteen. Selvitä ehdot ja suojaa omat rajasi.",
    reversedLoveMeaning: "Rakkaudessa toinen voi antaa jatkuvasti enemmän tai käyttää apua vallan välineenä. Puhukaa tasapuolisuudesta ja odotuksista.",
    reversedWorkMeaning: "Työssä tunnustus, palkkio tai apu voi jakautua epäoikeudenmukaisesti. Dokumentoi sovitut asiat ja ota huoli esiin.",
    reversedMoneyMeaning: "Taloudessa laina tai avustus voi sisältää epäselviä ehtoja. Selvitä takaisinmaksu ja varmista, ettei järjestely vaaranna turvallisuuttasi.",
  },
  "Pentaakkelien seitsemän": {
    reversedMeaning: "Pentaakkelien seitsemän nurinpäin voi kuvata kärsimättömyyttä tai investointia, joka ei tuota odotetusti. Arvioi tulokset ja muuta suuntaa tarvittaessa.",
    reversedLoveMeaning: "Rakkaudessa odottaminen ilman vastavuoroista panostusta voi turhauttaa. Arvioi, onko suhde kasvamassa molempien toivomaan suuntaan.",
    reversedWorkMeaning: "Työssä ponnistelut voivat tuntua tuloksettomilta tai suunnitelma vaatia uudistamista. Tarkista mittarit ja keskity toimivimpiin keinoihin.",
    reversedMoneyMeaning: "Taloudessa odotettu tuotto voi viivästyä tai sijoitus olla huono. Tarkista tilanne ja vältä lisäpanostusta vain aiempien kulujen vuoksi.",
  },
  "Pentaakkelien kahdeksan": {
    reversedMeaning: "Pentaakkelien kahdeksan nurinpäin voi kertoa huolimattomuudesta, motivaation puutteesta tai täydellisyyden tavoittelusta. Palauta tekemiseen tarkoitus ja sopiva rytmi.",
    reversedLoveMeaning: "Rakkaudessa suhteen hoitaminen voi muuttua rutiiniksi tai jäädä yhden vastuulle. Tehkää pieniä yhteisiä tekoja ja jakakaa panostus.",
    reversedWorkMeaning: "Työssä laatu tai keskittyminen voi kärsiä kiireestä tai kyllästymisestä. Palaa perusteisiin ja pyydä palautetta kehityskohteista.",
    reversedMoneyMeaning: "Taloudessa huolimattomuus rutiineissa voi aiheuttaa turhia menoja. Tarkista maksut ja ota käyttöön yksinkertainen seuranta.",
  },
  "Pentaakkelien yhdeksän": {
    reversedMeaning: "Pentaakkelien yhdeksän nurinpäin voi viitata riippuvuuteen, ulkoisen vaikutelman tavoitteluun tai turvattomuuteen saavutusten takana. Määrittele hyvinvointi omilla ehdoillasi.",
    reversedLoveMeaning: "Rakkaudessa itsenäisyyden ja läheisyyden tasapaino voi horjua. Vältä käyttämästä rahaa tai asemaa kiintymyksen korvikkeena.",
    reversedWorkMeaning: "Työssä menestys voi tuntua tyhjältä tai saavutukset perustua liialliseen uhraukseen. Arvioi, mitä haluat työltä jatkossa.",
    reversedMoneyMeaning: "Taloudessa riippuvuus toisen resursseista tai ylellisyyskulutus voi heikentää vapautta. Rakenna omaa taloudellista turvaa realistisesti.",
  },
  "Pentaakkelien kymmenen": {
    reversedMeaning: "Pentaakkelien kymmenen nurinpäin voi kuvata perheen tai yhteisön taloudellista epävakautta ja sukupolvien välisiä erimielisyyksiä. Selkeytä vastuut ja odotukset.",
    reversedLoveMeaning: "Rakkaudessa perheen paineet tai erilaiset tulevaisuudenodotukset voivat kuormittaa suhdetta. Sopikaa rajat ja yhteiset arvot.",
    reversedWorkMeaning: "Työssä perheyrityksen, organisaation tai pitkän suunnitelman rakenteet voivat olla muutoksessa. Tee vastuut näkyviksi ja varaudu siirtymään.",
    reversedMoneyMeaning: "Taloudessa perintö, yhteinen omaisuus tai pitkäaikainen turva voi olla epävarma. Hanki selkeää neuvontaa ja dokumentoi sopimukset.",
  },
  "Pentaakkelien lähetti": {
    reversedMeaning: "Pentaakkelien lähetti nurinpäin voi merkitä huonoa valmistautumista tai tavoitteiden jäämistä haaveiksi. Palaa perusteisiin ja tee toteuttamiskelpoinen suunnitelma.",
    reversedLoveMeaning: "Rakkaudessa epäjohdonmukaiset teot voivat tehdä alusta epävarman. Näytä kiinnostuksesi luotettavasti äläkä lupaa liikaa.",
    reversedWorkMeaning: "Työssä opiskelun tai projektin aloittaminen voi viivästyä hajanaisuuden vuoksi. Jaa tavoite pieniin tehtäviin ja pidä aikataulusta kiinni.",
    reversedMoneyMeaning: "Taloudessa kokemattomuus tai huolimaton suunnittelu voi johtaa virheisiin. Opettele perusteet ja vältä impulsiivisia hankintoja.",
  },
  "Pentaakkelien ritari": {
    reversedMeaning: "Pentaakkelien ritari nurinpäin voi kertoa pysähtyneisyydestä, jääräpäisyydestä tai velvollisuuksien laiminlyönnistä. Muuta rutiinia niin, että se tukee tavoitetta.",
    reversedLoveMeaning: "Rakkaudessa suhde voi muuttua liian rutiininomaiseksi tai lupaukset jäädä täyttämättä. Palauttakaa yhteiseen aikaan tarkoitus ja lämpö.",
    reversedWorkMeaning: "Työssä edistyminen voi pysähtyä tai tarkkuus muuttua jäykkyydeksi. Arvioi menetelmät ja kokeile tehokkaampaa tapaa.",
    reversedMoneyMeaning: "Taloudessa säästösuunnitelma voi olla epärealistinen tai seuranta laiminlyöty. Päivitä budjetti nykytilannetta vastaavaksi.",
  },
  "Pentaakkelien kuningatar": {
    reversedMeaning: "Pentaakkelien kuningatar nurinpäin voi merkitä ylikuormittunutta hoivaamista tai kodin ja talouden laiminlyöntiä. Palauta käytännön tasapaino ja huolehdi myös itsestäsi.",
    reversedLoveMeaning: "Rakkaudessa huolenpito voi muuttua kontrolliksi tai omat tarpeet jäädä sivuun. Jaa vastuut ja pyydä vastavuoroista tukea.",
    reversedWorkMeaning: "Työssä liiallinen vastuun kantaminen tai epäjärjestys voi kuluttaa voimiasi. Rajaa tehtäviä ja huolehdi työtilanteen käytännöistä.",
    reversedMoneyMeaning: "Taloudessa arjen menot tai toisten tukeminen voivat ylittää omat mahdollisuudet. Tarkista rajat ja aseta oma turva etusijalle.",
  },
  "Pentaakkelien kuningas": {
    reversedMeaning: "Pentaakkelien kuningas nurinpäin voi varoittaa ahneudesta, jäykästä kontrollista tai vastuuttomasta resurssien käytöstä. Palauta päätöksiin reiluus ja pitkän aikavälin näkökulma.",
    reversedLoveMeaning: "Rakkaudessa aineellinen turvallisuus tai valta voi korvata tunteiden jakamisen. Osoita välittämistä läsnäololla ja jaa päätösvaltaa.",
    reversedWorkMeaning: "Työssä kunnianhimo tai asema voi muuttua hallitsevuudeksi. Johda reilusti ja tarkista, että tavoitteet ovat kestävällä pohjalla.",
    reversedMoneyMeaning: "Taloudessa yli-itsevarma riski, ahneus tai huono hallinta voi horjuttaa vakautta. Tarkista luvut ja hae riippumatonta neuvontaa.",
  },
};

export const tarotCards: TarotCard[] = tarotCardData.map((card) => ({
  ...card,
  loveMeaning: removeCardName(
    card.name,
    tarotContextMeanings[card.name].loveMeaning,
  ),
  workMeaning: removeCardName(
    card.name,
    tarotContextMeanings[card.name].workMeaning,
  ),
  moneyMeaning: removeCardName(
    card.name,
    tarotContextMeanings[card.name].moneyMeaning,
  ),
  reversedMeaning: removeReversedCardName(
    card.name,
    tarotReversedMeanings[card.name].reversedMeaning,
  ),
  reversedLoveMeaning: tarotReversedMeanings[card.name].reversedLoveMeaning,
  reversedWorkMeaning: tarotReversedMeanings[card.name].reversedWorkMeaning,
  reversedMoneyMeaning: tarotReversedMeanings[card.name].reversedMoneyMeaning,
}));

function getFinnishCardName(name: string) {
  return name.split(/\s*\/\s*/)[0];
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function removeCardName(name: string, meaning: string) {
  const finnishName = escapeRegExp(getFinnishCardName(name));
  const cardNamePattern = new RegExp(
    `(^|[^a-zA-ZåäöÅÄÖ])${finnishName}(?=$|[^a-zA-ZåäöÅÄÖ])`,
    "gi",
  );

  return meaning.replace(cardNamePattern, "$1kortti");
}

function removeReversedCardName(name: string, meaning: string) {
  const finnishName = escapeRegExp(getFinnishCardName(name));
  const reversedNamePattern = new RegExp(
    `^${finnishName} nurinpäin`,
    "i",
  );

  return meaning.replace(reversedNamePattern, "Käänteisenä kortti");
}