export type LenormandCard = {
  name: string;
  image: string;
  meaning: string;
  longMeaning?: string;
  loveMeaning: string;
  workMeaning: string;
  moneyMeaning: string;
};

const lenormandCardData: Omit<
  LenormandCard,
  "loveMeaning" | "workMeaning" | "moneyMeaning"
>[] = [
  {
    name: "Ratsastaja",
    image: "/cards/lenormand/1.png",
    meaning: "Uutisia, viestejä ja nopeasti eteneviä tapahtumia.",
    longMeaning: "Ratsastaja tuo usein mukanaan viestin, uutisen tai jonkun saapumisen. Kortti kertoo asioiden lähtevän liikkeelle ja kannustaa pysymään valppaana uusille yhteydenotoille. Tapahtumat voivat edetä nopeasti, joten arvioi saamaasi tietoa ennen kuin toimit sen perusteella. Jos kysymyksesi koski aikaa, asiat tapahtuvat parissa päivässä.",
  },
  {
    name: "Apila",
    image: "/cards/lenormand/2.png",
    meaning: "Pientä onnea, tilaisuus ja ohimenevä ilon hetki.",
    longMeaning: "Apila viittaa pieneen mutta ilahduttavaan onnenpotkuun tai tilaisuuteen, joka voi olla tarjolla vain hetken. Se kehottaa huomaamaan arjen keveyden ja tarttumaan mahdollisuuteen, vaikka se ei muuttaisi kaikkea kerralla. Onni on tässä usein yksinkertaista ja lyhytaikaista, joten nauti siitä kun se tulee. ",
  },
  {
    name: "Laiva",
    image: "/cards/lenormand/3.png",
    meaning: "Matka, kaukaiset asiat ja uusien mahdollisuuksien etsiminen.",
    longMeaning: "Laiva kertoo liikkeestä, etäisyyksistä ja halusta nähdä, mitä tutun ympäristön ulkopuolella on. Se voi viitata konkreettiseen matkaan, muutokseen tai pitkän aikavälin tavoitteeseen, joka vaatii kärsivällisyyttä. Pohdi, mitä kohti olet kulkemassa ja mitä olet valmis jättämään taaksesi. Ajasta kysyttäessä Laiva tarkoittaa viikkoja tai ehkä muutamaa kuukautta.",
  },
  {
    name: "Talo",
    image: "/cards/lenormand/4.png",
    meaning: "Koti, perhe, turvallisuus ja vakaat perustukset.",
    longMeaning: "Talo edustaa kotia, yksityistä elämää ja asioita, jotka antavat turvallisuuden tunnetta. Se voi nostaa esiin perheen, asumisen tai tarpeen vahvistaa omia perustuksia. Kortti muistuttaa, että vakaus rakentuu sekä tutusta ympäristöstä että rajoista, jotka auttavat sinua tuntemaan olosi suojatuksi.",
  },
  {
    name: "Puu",
    image: "/cards/lenormand/5.png",
    meaning: "Terveyttä, kasvua, juuria ja pitkän aikavälin kehitystä.",
    longMeaning: "Puu liittyy kasvuun, elinvoimaan ja kehitykseen, joka tapahtuu usein vähitellen. Se voi ohjata kiinnittämään huomiota hyvinvointiin, perheen juuriin tai pitkäaikaisiin vaikutuksiin. Anna tärkeille asioille aikaa vahvistua ja huolehdi perustarpeista, joiden varassa muu kasvu tapahtuu. Ajanjakson pituutta kysyttäessä puu tarkoittaa useita kuukausia tai jopa vuosia.",
  },
  {
    name: "Pilvet",
    image: "/cards/lenormand/6.png",
    meaning: "Epäselvyyttä, hämmennystä ja tilannetta, joka kaipaa aikaa.",
    longMeaning: "Pilvet kuvaavat epävarmuutta, ristiriitaista tietoa tai mielialaa, joka vaikeuttaa kokonaisuuden näkemistä. Kaikki ei ehkä ole vielä paljastunut, joten lopullisia päätelmiä kannattaa lykätä, jos se on mahdollista. Selkeys palaa usein vähitellen, kun tunteet tasaantuvat ja lisätietoa tulee saataville.",
  },
  {
    name: "Käärme",
    image: "/cards/lenormand/7.png",
    meaning: "Mutkikas tilanne, kiertotie tai haastava ihmissuhde.",
    longMeaning: "Käärme viittaa mutkikkaaseen tilanteeseen, jossa suora tie ei ehkä ole käytettävissä. Se voi kuvata kilpailua, monimutkaista ihmissuhdetta tai tarvetta toimia tavallista harkitummin. Tarkastele motiiveja ja yksityiskohtia rauhassa, äläkä tee hätäisiä oletuksia ihmisistä tai heidän aikomuksistaan.",
  },
  {
    name: "Arkku",
    image: "/cards/lenormand/8.png",
    meaning: "Päättymistä, lepoa ja yhden vaiheen sulkeutumista.",
    longMeaning: "Arkku merkitsee jonkin vaiheen päättymistä, taukoa tai tarvetta vetäytyä palautumaan. Se voi tuntua lopulliselta, mutta päättyminen tekee tilaa muutokselle ja uudelle alulle. Kunnioita sitä, mikä on tullut tiensä päähän, ja anna itsellesi aikaa käsitellä tilannetta.",
  },
  {
    name: "Kimppu",
    image: "/cards/lenormand/9.png",
    meaning: "Lahja, ystävällinen ele, kutsu tai iloinen yllätys.",
    longMeaning: "Kimppu tuo mukanaan arvostusta, ystävällisyyttä ja syytä iloita. Se voi viitata kutsuun, lahjaan tai ihmiseen, joka haluaa osoittaa välittämistä. Ota hyvä vastaan ja muista myös itse ilmaista kiitollisuutta sekä huomata ympärilläsi olevat pienet kauniit asiat.",
  },
  {
    name: "Viikate",
    image: "/cards/lenormand/10.png",
    meaning: "Äkillinen päätös, nopea muutos tai tarve toimia varoen.",
    longMeaning: "Viikate varoittaa äkillisestä käänteestä tai päätöksestä, joka katkaisee nykyisen suunnan nopeasti. Se voi myös kertoa tarpeesta karsia jotakin tarpeetonta. Toimi harkiten erityisesti silloin, kun tilanne tuntuu kiireelliseltä, ja kiinnitä huomiota turvallisuuteen sekä sanojen että tekojen tasolla.",
  },
  {
    name: "Ruoska",
    image: "/cards/lenormand/11.png",
    meaning: "Kiistaa, toistuvaa jännitettä tai riitelyä.",
    longMeaning: "Ruoska liittyy toistuviin kiistoihin, kitkaan tai asiaan, joka palaa keskusteluun yhä uudelleen. Se voi kuvata myös (liiallisen) kurinalaista harjoittelua ja (vaarallisen) vahvaa intohimoa. Tunnista, mikä ylläpitää jännitettä, ja etsi tapa käsitellä erimielisyys rakentavasti sen sijaan, että sama kuvio jatkuu.",
  },
  {
    name: "Linnut",
    image: "/cards/lenormand/12.png",
    meaning: "Keskustelua, puheluita, vilkasta ajatustenvaihtoa, levottomuutta ja jopa juoruilua.",
    longMeaning: "Linnut kuvaavat keskustelua, uutisten vaihtoa ja usein myös hermostunutta ajatusten pyörteilyä. Tärkeä puhelu tai kohtaaminen voi auttaa selvittämään tilannetta, kunhan kaikki osapuolet saavat puhua ja kuunnella. Jos mieli käy ylikierroksilla, rauhoita tahtia ennen kuin teet johtopäätöksiä. Tarkista myös, ettei jokin tärkeä asia ole jäänyt vain puheiden tasolle.",
  },
  {
    name: "Lapsi",
    image: "/cards/lenormand/13.png",
    meaning: "Uusi alku, uteliaisuus, pieni askel tai lapsenmielisyys.",
    longMeaning: "Lapsi tuo esiin uuden alun, tuoreen näkökulman tai vasta kehittymässä olevan asian. Se kannustaa uteliaisuuteen ja kokeilemiseen, mutta muistuttaa myös siitä, että alkuvaiheessa tarvitaan hoivaa ja kärsivällisyyttä. Ota pieniä askelia ja anna kokemuksen karttua ennen suuria odotuksia.",
  },
  {
    name: "Kettu",
    image: "/cards/lenormand/14.png",
    meaning: "Oveluutta, omien etujen valvomista ja tarkkaavaisuutta työssä; myös petosta ja pettymystä.",
    longMeaning: "Kettu liittyy valppauteen, itsenäiseen harkintaan ja tilanteisiin, joissa kannattaa tarkistaa yksityiskohdat. Työssä se voi kuvata käytännöllisyyttä ja kykyä toimia fiksusti, mutta joskus myös epäluuloa tai oman edun korostumista. Älä ole naiivi, käytä tervettä harkintaa ja varo tilanteita, joissa joku voi yrittää hyötyä toisen kustannuksella.",
  },
  {
    name: "Karhu",
    image: "/cards/lenormand/15.png",
    meaning: "Voimaa, vaikutusvaltaa, suojelemista tai taloudellista valtaa.",
    longMeaning: "Karhu symboloi vahvaa vaikutusvaltaa, suojelua ja kykyä hallita resursseja. Se voi viitata voimakkaaseen henkilöön, taloudelliseen vastuuseen tai tarpeeseen puolustaa omaa asemaa. Käytä voimaa tukemiseen eikä kontrollointiin, ja pidä huolta siitä, että antamisen ja vastaanottamisen tasapaino säilyy.",
  },
  {
    name: "Tähdet",
    image: "/cards/lenormand/16.png",
    meaning: "Toivoa, inspiraatiota, selkeää suuntaa ja onnistumista. Henkisyys ja yhteys korkeampaan korostuu.",
    longMeaning: "Tähdet tuovat toivoa ja auttavat näkemään suunnan tilanteessa, jossa tavoitteet ovat tärkeitä. Ne liittyvät inspiraatioon, suunnitelmiin ja joskus myös yhteydenpitoon, joka nykymaailmassa on viittaus etenkin sosiaaliseen mediaan. Pidä kiinni visiostasi, mutta muuta se konkreettisiksi askeliksi, jotta toive voi vähitellen toteutua.",
  },
  {
    name: "Haikara",
    image: "/cards/lenormand/17.png",
    meaning: "Muutosta, siirtymää ja olosuhteiden paranemista.",
    longMeaning: "Haikara kertoo muutoksesta, joka vie kohti uutta vaihetta tai parempia olosuhteita. Se voi liittyä kotiin, työhön tai elämäntapaan ja kehittyä askel kerrallaan. Ole valmis mukautumaan ja mieti, mikä vanha tapa ei enää tue kasvua, jota tavoittelet. Ajasta kysyttäessä Haikara voi viitata yhteen pesimäkauteen, noin kahteen kuukauteen.",
  },
  {
    name: "Koira",
    image: "/cards/lenormand/18.png",
    meaning: "Ystävyyttä, uskollisuutta ja luotettavaa tukea.",
    longMeaning: "Koira kuvaa luotettavaa ystävää, uskollisuutta ja apua, johon voit nojata. Se muistuttaa vaalimaan suhteita, joissa tuki on vastavuoroista ja sanat vastaavat tekoja. Kortti voi myös kehottaa olemaan itse luotettava kumppani ja tarjoamaan apua silloin, kun sitä tarvitaan.",
  },
  {
    name: "Torni",
    image: "/cards/lenormand/19.png",
    meaning: "Itsenäisyyttä, rajoja, virallisia tahoja tai etäisyyttä.",
    longMeaning: "Torni liittyy itsenäisyyteen, järjestelmiin ja virallisiin instituutioihin. Se voi kuvata tarvetta ottaa etäisyyttä, asettaa selkeät rajat tai hoitaa asia muodollisen tahon kanssa. Pohdi, suojaako oma tilasi hyvinvointiasi vai onko etäisyys estämässä yhteyttä, jota oikeasti kaipaat. Jos kysymyksesi koski aikaa, torni on hidas ja pysyvä.",
  },
  {
    name: "Puutarha",
    image: "/cards/lenormand/20.png",
    meaning: "Sosiaalisia tilanteita, yhteisöä, tapahtumia ja julkisuutta.",
    longMeaning: "Puutarha nostaa esiin yhteisön, julkiset tapahtumat ja ihmisten kohtaamisen. Se voi kertoa verkostoitumisesta, kutsusta tai siitä, että jokin asia tulee muiden nähtäväksi. Mieti, millaisiin yhteisöihin haluat kuulua ja millaisen vaikutelman haluat toiminnallasi jättää.",
  },
  {
    name: "Vuori",
    image: "/cards/lenormand/21.png",
    meaning: "Estettä, viivästystä tai haastetta, joka vaatii sinnikkyyttä.",
    longMeaning: "Vuori kuvaa estettä tai viivettä, jonka ylittäminen vaatii aikaa ja sitkeyttä. Suora reitti ei ehkä ole mahdollinen, joten vaihtoehtoisen suunnitelman tekeminen voi auttaa. Älä tulkitse hidastumista automaattisesti epäonnistumiseksi; arvioi, mikä on omassa hallinnassasi ja etene sen mukaan.",
  },
  {
    name: "Risteys",
    image: "/cards/lenormand/22.png",
    meaning: "Valintaa, useita mahdollisia suuntia ja päätöksenteon hetkeä.",
    longMeaning: "Risteys kertoo vaihtoehdoista ja hetkestä, jolloin oma valinta vaikuttaa jatkosuuntaan. Kaikkia seurauksia ei voi tietää etukäteen, mutta voit verrata vaihtoehtoja arvoihisi ja käytännön tarpeisiisi. Jos päätös tuntuu vaikealta, rajaa ensin pois polut, jotka eivät enää sovi tavoitteisiisi.",
  },
  {
    name: "Hiiret",
    image: "/cards/lenormand/23.png",
    meaning: "Pientä menetystä, huolta tai asiaa, joka kuluttaa voimavaroja.",
    longMeaning: "Hiiret kuvaavat vähittäistä kulumista, huolta tai pieniä menetyksiä, jotka kasaantuvat ajan mittaan. Kortti kehottaa tarkistamaan, mikä vie voimiasi, aikaasi tai resurssejasi huomaamatta. Kun löydät kulutuksen lähteen, voit tehdä pieniä korjauksia ennen kuin vaikutus kasvaa suuremmaksi.",
  },
  {
    name: "Sydän",
    image: "/cards/lenormand/24.png",
    meaning: "Rakkautta, kiintymystä ja sydämelle tärkeää asiaa.",
    longMeaning: "Sydän kertoo rakkaudesta, kiintymyksestä ja siitä, mikä tuntuu henkilökohtaisesti tärkeältä. Se voi kuvata romanttista suhdetta, mutta myös myötätuntoa, ystävyyttä tai omaa intohimoa. Kuuntele tunteitasi ja tarkastele samalla, vastaavatko teot sitä välittämistä, jota kaipaat.",
  },
  {
    name: "Sormus",
    image: "/cards/lenormand/25.png",
    meaning: "Sitoumusta, sopimusta, lupausta tai toistuvaa yhteyttä.",
    longMeaning: "Sormus liittyy sitoutumiseen ja yhteiseen sopimukseen, joka voi olla henkilökohtainen tai ammatillinen. Se voi kuvata myös toistuvaa kuviota, joka sitoo sinut tuttuun tapaan toimia. Selvitä, mihin olet lupautumassa ja tuntuuko sitoumus reilulta kaikille osapuolille.",
  },
  {
    name: "Kirja",
    image: "/cards/lenormand/26.png",
    meaning: "Tietoa, opiskelua, salaisuutta tai vielä paljastumatonta asiaa.",
    longMeaning: "Kirja edustaa tietoa, oppimista ja asioita, joita ei vielä tunneta kokonaan. Se voi viitata opiskeluun, tutkimiseen tai salaisuuteen, joka paljastuu vasta oikeaan aikaan. Ole utelias ja hanki lisätietoa, mutta kunnioita myös yksityisyyttä ja sitä, ettei kaikkea tarvitse tietää heti.",
  },
  {
    name: "Kirje",
    image: "/cards/lenormand/27.png",
    meaning: "Kirjallista viestiä, asiakirjaa tai tärkeää tiedonantoa.",
    longMeaning: "Kirje viittaa kirjalliseen viestiin, dokumenttiin tai tietoon, joka kannattaa ottaa talteen. Se voi olla sopimus, hakemus, sähköposti tai uutinen, joka selventää tilannetta. Lue yksityiskohdat huolellisesti ja varmista, että ymmärrät viestin ennen kuin vastaat tai teet päätöksiä.",
  },
  {
    name: "Mies",
    image: "/cards/lenormand/28.png",
    meaning: "Mieshenkilöä tai kysyjän elämässä merkittävää maskuliinista henkilöä.",
    longMeaning: "Mies-kortti voi edustaa kysyjää tai hänen elämässään tärkeää miestä; tulkinta riippuu kysymyksestä ja käytetystä lukutavasta. Se voi myös kuvata maskuliiniseksi miellettyä toimintatapaa, kuten aloitteellisuutta tai itsenäisyyttä. Tarkastele viereisiä kortteja, jotta rooli ja tilanne hahmottuvat paremmin.",
  },
  {
    name: "Nainen",
    image: "/cards/lenormand/29.png",
    meaning: "Naispuolista henkilöä tai kysyjän elämässä merkittävää feminiinistä henkilöä.",
    longMeaning: "Nainen-kortti voi edustaa kysyjää tai hänen elämässään tärkeää naista; merkitys riippuu kysymyksestä ja lukutavasta. Se voi kuvata myös feminiiniseksi miellettyä toimintatapaa, kuten vastaanottavaisuutta tai hoivaa. Ympäröivät kortit auttavat ymmärtämään, kuka tai mikä on tilanteessa keskeistä.",
  },
  {
    name: "Liljat",
    image: "/cards/lenormand/30.png",
    meaning: "Rauhaa, kypsyyttä, kokemusta ja sopusointua.",
    longMeaning: "Liljat liittyvät rauhaan, kypsyyteen ja harkittuun etenemiseen. Ne voivat kuvata kokemuksen tuomaa viisautta, perheen vanhempaa henkilöä tai tarvetta palauttaa sopusointu tilanteeseen. Anna asioille aikaa ja pyri toimimaan arvokkaasti myös silloin, kun erimielisyydet herättävät voimakkaita tunteita.",
  },
  {
    name: "Aurinko",
    image: "/cards/lenormand/31.png",
    meaning: "Menestystä, energiaa, iloa ja asioiden selkiytymistä.",
    longMeaning: "Aurinko tuo näkyvyyttä, energiaa ja mahdollisuuden onnistua. Se voi auttaa epäselvää asiaa tulemaan päivänvaloon ja vahvistaa luottamusta omaan tekemiseen. Nauti edistyksestä ja käytä hyvää virettä rakentavasti, kuitenkaan olettamatta, että jokainen haaste ratkeaa ilman työtä. Aurinko voi olla myös suora viittaus kesään.",
  },
  {
    name: "Kuu",
    image: "/cards/lenormand/32.png",
    meaning: "Tunteita, intuitiota, luovuutta ja tunnustuksen tarvetta.",
    longMeaning: "Kuu kuvaa tunteita, mielikuvitusta ja sitä, miten sinut tai työsi nähdään. Se voi nostaa esiin luovaa inspiraatiota tai tarvetta saada arvostusta. Kuuntele intuitiotasi, mutta pidä erillään omat toiveesi ja muiden antama palaute, jotta voit arvioida tilanteen tasapainoisesti. Jos kysymyksesi koski aikaa, Kuu viittaa usein kuukauden mittaiseen ajanjaksoon.",
  },
  {
    name: "Avain",
    image: "/cards/lenormand/33.png",
    meaning: "Ratkaisua, varmuutta ja tärkeän asian avautumista.",
    longMeaning: "Avain merkitsee tärkeää oivallusta, ratkaisua tai asiaa, joka avaa uuden mahdollisuuden. Se voi vahvistaa, että olet löytämässä olennaisen vastauksen tai että jokin päätös on merkittävä. Kiinnitä huomiota siihen, mikä tuntuu ratkaisevalta, ja toimi selkeyden löydyttyä.",
  },
  {
    name: "Kalat",
    image: "/cards/lenormand/34.png",
    meaning: "Rahaa, liiketoimintaa, runsautta ja itsenäisyyttä.",
    longMeaning: "Kalat liittyvät rahavirtoihin, kaupankäyntiin ja aineelliseen runsauteen. Ne voivat nostaa esiin taloudellisen itsenäisyyden tai tarpeen tarkastella, miten käytät ja hankit resursseja. Mahdollisuuksia voi olla tarjolla, mutta vastuullinen suunnittelu auttaa pitämään talouden kestävällä pohjalla.",
  },
  {
    name: "Ankkuri",
    image: "/cards/lenormand/35.png",
    meaning: "Vakautta, sitkeyttä, turvallisuutta ja pitkäaikaista työtä.",
    longMeaning: "Ankkuri kuvaa pysyvyyttä, sitoutumista ja pitkäjänteistä työtä. Se voi kertoa vahvasta asemasta tai asiasta, johon olet juurtunut, mutta joskus myös liiallisesta paikalleen jäämisestä. Arvioi, tukeeko nykyinen vakaus tavoitteitasi vai olisiko aika vapauttaa tilaa muutokselle. Jos kysymyksesi koski aikaa, ankkuri viittaa useisiin vuosiin, jopa elinikään.",
  },
  {
    name: "Risti",
    image: "/cards/lenormand/36.png",
    meaning: "Koettelemusta, vastuuta, vakaumusta tai tärkeää elämäntehtävää.",
    longMeaning: "Risti liittyy vastuuseen, koettelemuksiin ja asioihin, jotka tuntuvat painavilta tai merkityksellisiltä. Se voi kuvata vakaumusta tai velvollisuutta, jota et voi sivuuttaa, mutta muistuttaa myös etsimään tukea. Pohdi, mikä on todella sinun kannettavasi ja missä voit jakaa taakkaa."
  },
];

const lenormandContextMeanings: Record<
  string,
  Pick<LenormandCard, "loveMeaning" | "workMeaning" | "moneyMeaning">
> = {
  Ratsastaja: {
    loveMeaning: "Rakkaudessa Ratsastaja tuo viestin, yhteydenoton tai uuden tuttavuuden. Ole avoin aloitteelle ja katso, johtaako keskustelu vastavuoroiseen kiinnostukseen.",
    workMeaning: "Työssä uutinen tai yhteydenotto voi käynnistää nopeasti etenevän asian. Vastaa ripeästi, mutta tarkista yksityiskohdat ennen päätöksiä.",
    moneyMeaning: "Rahaan liittyvä tieto tai tarjous voi saapua yllättäen. Selvitä sen ehdot ja luotettavuus ennen kuin toimit.",
  },
  Apila: {
    loveMeaning: "Rakkaudessa pieni ele tai odottamaton kohtaaminen voi tuoda iloa. Tartu hetkeen ja nauti kevyestä yhteydestä ilman liiallisia odotuksia.",
    workMeaning: "Työssä lyhyt tilaisuus voi auttaa sinua eteenpäin tai tuoda pienen onnistumisen. Huomaa mahdollisuus ja toimi oikeaan aikaan.",
    moneyMeaning: "Taloudessa voi tulla pieni säästö tai onnekas tilaisuus. Suhtaudu siihen iloisesti, mutta älä rakenna pitkäaikaista suunnitelmaa pelkän sattuman varaan.",
  },
  Laiva: {
    loveMeaning: "Rakkaudessa etäisyys, matka tai halu löytää uusia kokemuksia voi vaikuttaa suhteeseen. Keskustelkaa siitä, millaista yhteistä tulevaisuutta tavoittelette.",
    workMeaning: "Työssä Laiva voi merkitä laajentumista, työmatkaa tai uutta suuntaa. Valmistaudu muutokseen ja selvitä, millaisia resursseja matka vaatii.",
    moneyMeaning: "Taloudessa pitkän aikavälin tavoite tai ulkomaihin liittyvä asia voi nousta esiin. Suunnittele kustannukset huolellisesti ja vältä kiireisiä sitoumuksia.",
  },
  Talo: {
    loveMeaning: "Rakkaudessa turvallisuus, koti ja yhteiset rutiinit korostuvat. Suhde vahvistuu, kun molemmat voivat tuntea olonsa hyväksytyksi ja suojatuksi.",
    workMeaning: "Työssä vakaa ympäristö tai perheyritys voi olla huomion keskipisteessä. Rakenna luotettavia toimintatapoja ja pidä kiinni selkeistä rajoista.",
    moneyMeaning: "Taloudessa huomio voi kohdistua asumiseen tai kodin menoihin. Suunnittele pitkällä aikavälillä ja tarkista kulut ennen suuria hankintoja.",
  },
  Puu: {
    loveMeaning: "Rakkaudessa yhteys kasvaa hitaasti luottamuksen ja yhteisten kokemusten kautta. Huolehdi suhteen perustasta ja anna läheisyydelle aikaa vahvistua.",
    workMeaning: "Työssä kehitys tapahtuu vähitellen, kun osaamista ja vakaita rutiineja vaalitaan. Panosta pitkän aikavälin kasvuun pikavoittojen sijaan.",
    moneyMeaning: "Taloudessa vakaus rakentuu kärsivällisillä päätöksillä ja jatkuvalla huolenpidolla. Tarkastele myös sitä, mitkä tavat tukevat hyvinvointiasi pitkällä aikavälillä.",
  },
  Pilvet: {
    loveMeaning: "Rakkaudessa epäselvyys tai väärinkäsitys voi aiheuttaa levottomuutta. Vältä oletuksia ja palaa keskusteluun, kun molemmat pystyvät puhumaan rauhassa.",
    workMeaning: "Työssä puuttuva tieto tai muuttuvat ohjeet voivat hämmentää tilannetta. Pyydä selvennys ja odota ennen peruuttamattomia päätöksiä.",
    moneyMeaning: "Taloudessa epävarmat ehdot tai epäselvä kokonaiskuva vaativat varovaisuutta. Tarkista luvut ja vältä sitoutumista, kunnes tiedät enemmän.",
  },
  Käärme: {
    loveMeaning: "Rakkaudessa mutkikas tilanne tai mustasukkaisuus voi vaatia suoraa mutta harkittua keskustelua. Tunnista omat rajasi äläkä kiirehdi luottamaan ilman tekoja.",
    workMeaning: "Työssä eteen voi tulla kiertotie tai kilpailutilanne, joka vaatii strategista ajattelua. Selvitä motiivit ja pidä oma toimintasi rehellisenä.",
    moneyMeaning: "Taloudessa tarkista monimutkaiset ehdot ja varo järjestelyjä, joita on vaikea ymmärtää. Pyydä tarvittaessa riippumaton arvio ennen päätöstä.",
  },
  Arkku: {
    loveMeaning: "Rakkaudessa jokin vaihe tai vanha suhdekuvio voi tulla päätökseen. Anna tilaa surulle ja pohdi, millainen uusi alku tuntuu ajan kanssa mahdolliselta.",
    workMeaning: "Työssä projekti, tehtävä tai rooli voi päättyä tai vaatia taukoa. Päätä keskeneräiset asiat ja suuntaa voimasi seuraavaan vaiheeseen.",
    moneyMeaning: "Taloudessa vanha tulonlähde tai menoerä voi lakata. Tee uusi suunnitelma ja anna itsellesi aikaa sopeutua muuttuneeseen tilanteeseen.",
  },
  Kimppu: {
    loveMeaning: "Rakkaudessa ystävällinen ele, kutsu tai huomionosoitus voi ilahduttaa. Ota välittäminen vastaan ja vastaa siihen omalla tavallasi.",
    workMeaning: "Työssä tunnustus tai kutsu voi avata miellyttävän mahdollisuuden. Jaa onnistuminen muiden kanssa ja hyödynnä saamasi palaute.",
    moneyMeaning: "Taloudessa lahja, palkkio tai pieni etu voi piristää tilannetta. Nauti siitä kohtuudella ja pidä kokonaisbudjetti mielessä.",
  },
  Viikate: {
    loveMeaning: "Rakkaudessa äkillinen päätös tai suora keskustelu voi katkaista epäselvän tilanteen. Puhu harkiten ja varmista, ettei hetken tunne ohjaa peruuttamatonta ratkaisua.",
    workMeaning: "Työssä nopea muutos voi vaatia tehtävien uudelleenjärjestelyä. Keskity turvallisuuteen ja tärkeimpiin asioihin ennen kuin toimit kiireessä.",
    moneyMeaning: "Taloudessa yllättävä meno tai päätös voi vaatia nopeaa reagointia. Tarkista vaihtoehdot ja suojaa tärkeimmät resurssit.",
  },
  Ruoska: {
    loveMeaning: "Rakkaudessa sama riita voi toistua, jos sen taustalla oleva tarve jää kuulematta. Puhukaa konkreettisista ratkaisuista syyttelyn sijaan.",
    workMeaning: "Työssä toistuva keskustelu tai kilpailu voi kuluttaa energiaa. Sopikaa yhteiset pelisäännöt ja suuntaa kurinalaisuus tehtävän parantamiseen.",
    moneyMeaning: "Taloudessa toistuvat kulut tai erimielisyydet voivat vaatia tarkempaa seurantaa. Selvitä toistuvan ongelman syy ja sovi vastuista.",
  },
  Linnut: {
    loveMeaning: "Rakkaudessa keskustelu ja viestittely lisääntyvät, mutta hermostuneisuus voi vääristää sävyjä. Varmistakaa, että ymmärrätte toisianne oikein.",
    workMeaning: "Työssä puhelut, neuvottelut tai nopeat keskustelut voivat täyttää päivän. Kirjaa sovitut asiat ylös ja rauhoita kiire tärkeimpien päätösten kohdalla.",
    moneyMeaning: "Rahasta keskusteleminen tai useat pienet talousuutiset voivat aiheuttaa huolta. Tarkista tiedot lähteistä ja vältä huhuihin perustuvia ratkaisuja.",
  },
  Lapsi: {
    loveMeaning: "Rakkaudessa uusi tuttavuus tai raikas tapa olla yhdessä voi herättää uteliaisuutta. Anna yhteyden kasvaa rauhassa ja puhu odotuksista selkeästi.",
    workMeaning: "Työssä uusi tehtävä tai oppimismahdollisuus tarjoaa tilaisuuden aloittaa pienestä. Kysy neuvoa ja anna kokemuksen karttua askel kerrallaan.",
    moneyMeaning: "Taloudessa pieni alku voi kasvaa ajan mittaan, jos sitä hoidetaan säännöllisesti. Aseta realistinen säästötavoite ja seuraa edistymistä.",
  },
  Kettu: {
    loveMeaning: "Rakkaudessa kannattaa tarkastella tekojen ja sanojen vastaavuutta ilman perusteetonta epäluuloa. Suora keskustelu auttaa selvittämään, onko luottamukselle hyvä pohja.",
    workMeaning: "Työssä käytännöllinen tarkkaavaisuus auttaa huomaamaan riskit ja suojaamaan omaa asemaa. Toimi fiksusti mutta rehellisesti.",
    moneyMeaning: "Taloudessa tarkista sopimukset, laskut ja tarjoukset huolellisesti. Älä jaa arkaluonteisia tietoja tai sitoudu epäselvään järjestelyyn.",
  },
  Karhu: {
    loveMeaning: "Rakkaudessa vahva suojeleva energia voi luoda turvaa, jos se ei muutu määräilyksi. Sopikaa, miten päätösvalta ja vastuut jaetaan.",
    workMeaning: "Työssä vaikutusvaltainen henkilö tai johtamisvastuu voi olla keskeinen. Käytä asemaasi reilusti ja tue muiden kasvua.",
    moneyMeaning: "Taloudessa resurssien hallinta ja pitkäjänteinen turva nousevat esiin. Tee päätökset vastuullisesti ja vältä liiallista kontrollia.",
  },
  Tähdet: {
    loveMeaning: "Rakkaudessa yhteinen toivo tai tulevaisuuden visio voi vahvistaa yhteyttä. Puhu unelmista ja sopikaa, miten ne näkyvät arjen valinnoissa.",
    workMeaning: "Työssä selkeä tavoite ja inspiraatio auttavat suunnistamaan. Verkostot tai teknologia voivat tarjota uusia tapoja edetä.",
    moneyMeaning: "Taloudessa pitkäaikaiset tavoitteet voivat selkiytyä ja motivoida säästämään. Tee toiveesta mitattava suunnitelma ja seuraa edistymistä.",
  },
  Haikara: {
    loveMeaning: "Rakkaudessa muutos voi viedä suhdetta uuteen vaiheeseen tai muuttaa omia toiveitasi. Keskustelkaa siitä, miten voitte mukautua yhdessä.",
    workMeaning: "Työssä roolin, aikataulun tai ympäristön muutos voi parantaa tilannetta. Ole joustava ja valmistaudu uuteen etukäteen.",
    moneyMeaning: "Taloudessa olosuhteiden muutos voi vaatia budjetin päivittämistä. Sopeuta suunnitelmaa ja hyödynnä mahdollisuus parantaa vakautta.",
  },
  Koira: {
    loveMeaning: "Rakkaudessa ystävyys, uskollisuus ja luottamus muodostavat vahvan perustan. Arvosta ihmistä, joka osoittaa välittämistä johdonmukaisesti.",
    workMeaning: "Työssä luotettava kollega tai yhteistyökumppani voi tarjota tärkeää tukea. Vastavuoroinen yhteistyö auttaa saavuttamaan yhteisen tavoitteen.",
    moneyMeaning: "Taloudessa luotettavan ihmisen neuvo voi olla hyödyksi, kun arvioit sen huolellisesti. Pidä yhteiset raha-asiat ja ehdot selkeinä.",
  },
  Torni: {
    loveMeaning: "Rakkaudessa oma tila ja rajat voivat olla nyt tärkeitä. Etäisyys voi auttaa selkeyttämään tunteita, kunhan yhteyden tarve ei jää kokonaan ilmaisematta.",
    workMeaning: "Työssä virallinen organisaatio, sääntö tai itsenäinen työskentely voi korostua. Hoida muodollisuudet ja pidä ammatilliset rajat selkeinä.",
    moneyMeaning: "Taloudessa viranomaisasiat, pankit tai pitkäaikainen suunnittelu voivat nousta esiin. Säilytä asiakirjat ja varmista määräajat.",
  },
  Puutarha: {
    loveMeaning: "Rakkaudessa sosiaalinen tapahtuma tai yhteinen ystäväpiiri voi tuoda uusia kohtaamisia. Ole oma itsesi ja anna yhteyden syntyä luontevasti.",
    workMeaning: "Työssä verkostoituminen ja julkinen näkyvyys voivat avata ovia. Esittele osaamistasi ja vaali yhteyksiä aidosti.",
    moneyMeaning: "Taloudessa asiakkaat, yleisö tai verkostot voivat vaikuttaa mahdollisuuksiin. Panosta luottamukseen ja arvioi markkinointikulut hyötyihin nähden.",
  },
  Vuori: {
    loveMeaning: "Rakkaudessa este tai etäisyys voi hidastaa lähentymistä. Selvitä, johtuuko tilanne olosuhteista vai haluttomuudesta ja sovi realistisista odotuksista.",
    workMeaning: "Työssä viivästys tai vaikea este vaatii kärsivällisyyttä ja vaihtoehtoista reittiä. Jaa suuri ongelma pienempiin, hallittaviin osiin.",
    moneyMeaning: "Taloudessa tavoitteen saavuttaminen voi kestää odotettua kauemmin. Tee varasuunnitelma ja pidä menot hallinnassa viivästyksen aikana.",
  },
  Risteys: {
    loveMeaning: "Rakkaudessa valinta voi koskea suhteen suuntaa tai sitä, mitä itse todella haluat. Keskustele vaihtoehdoista rehellisesti ennen sitoutumista.",
    workMeaning: "Työssä edessä voi olla kaksi tai useampi mahdollinen polku. Vertaa niitä arvoihisi, taitoihisi ja käytännön ehtoihin.",
    moneyMeaning: "Taloudessa päätös vaihtoehtoisten suunnitelmien välillä vaatii priorisointia. Tarkastele kustannuksia ja seurauksia pidemmällä aikavälillä.",
  },
  Hiiret: {
    loveMeaning: "Rakkaudessa pieni huoli tai ratkaisematon harmitus voi nakertaa luottamusta. Nosta asia esiin ajoissa ja sopikaa, miten korjaatte tilanteen.",
    workMeaning: "Työssä jatkuvat pienet keskeytykset tai kuormitus voivat kuluttaa voimavaroja. Tunnista energiasyöpöt ja muuta rutiineja ennen uupumista.",
    moneyMeaning: "Taloudessa pienet toistuvat menot voivat kasvaa huomaamatta. Tarkista tiliotteet ja karsi kulut, jotka eivät enää palvele tarpeitasi.",
  },
  Sydän: {
    loveMeaning: "Rakkaudessa Sydän korostaa kiintymystä, avoimuutta ja sitä, mikä tuntuu aidosti tärkeältä. Ilmaise tunteesi ja huomioi myös toisen tarpeet.",
    workMeaning: "Työssä intohimo ja merkityksellisyyden tunne voivat lisätä motivaatiota. Etsi tapoja yhdistää kiinnostuksesi käytännön tavoitteisiin.",
    moneyMeaning: "Taloudessa tunneperäinen päätös voi houkutella kuluttamaan johonkin rakkaaseen. Nauti harkiten ja varmista, että tärkeät velvoitteet tulevat hoidetuksi.",
  },
  Sormus: {
    loveMeaning: "Rakkaudessa sitoutuminen tai lupaus voi syventää yhteyttä. Keskustelkaa siitä, mitä sitoumus tarkoittaa käytännössä kummallekin.",
    workMeaning: "Työssä sopimus tai pitkäaikainen kumppanuus voi sitoa osapuolet yhteiseen tavoitteeseen. Lue ehdot ja sopikaa vastuut selkeästi.",
    moneyMeaning: "Taloudessa toistuvat maksut, sopimukset tai yhteiset velvoitteet ovat huomion kohteena. Tarkista ehdot ja varmista, että sitoumus sopii budjettiin.",
  },
  Kirja: {
    loveMeaning: "Rakkaudessa jokin asia voi olla vielä kertomatta tai suhde vasta tutustumisvaiheessa. Anna luottamuksen kasvaa ja kunnioita yksityisyyttä.",
    workMeaning: "Työssä opiskelu, tutkimus tai uuden tiedon hankkiminen voi avata mahdollisuuksia. Perehdy aiheeseen ja säilytä tärkeät tiedot huolellisesti.",
    moneyMeaning: "Taloudessa selvitä ennen päätöstä kaikki ehdot ja piilokulut. Asiantuntijatieto tai huolellinen tutkiminen voi ehkäistä yllätyksiä.",
  },
  Kirje: {
    loveMeaning: "Rakkaudessa viesti tai kirje voi auttaa ilmaisemaan ajatuksia, joita on ollut vaikea sanoa kasvotusten. Pyri selkeyteen ja lämpöön.",
    workMeaning: "Työssä tärkeä sähköposti, asiakirja tai virallinen ilmoitus voi vaatia vastausta. Lue sisältö huolellisesti ja säilytä kopiot.",
    moneyMeaning: "Taloudessa lasku, sopimus tai kirjallinen ilmoitus kannattaa tarkistaa heti. Huomioi summat, ehdot ja vastausajat.",
  },
  Mies: {
    loveMeaning: "Mies voi edustaa sinua tai tärkeää miestä rakkaustilanteessa; viereiset kortit tarkentavat roolia. Keskity henkilön tekoihin ja suhteen todelliseen dynamiikkaan.",
    workMeaning: "Työssä kortti voi kuvata miespuolista henkilöä tai aloitteellista, itsenäistä toimintatapaa. Tarkastele, kuka vaikuttaa tilanteeseen ja millä tavoin.",
    moneyMeaning: "Raha-asioissa mies voi viitata tärkeään päätöksentekijään tai taloudelliseen vastuuseen. Selvitä roolit ja pidä yhteiset järjestelyt selkeinä.",
  },
  Nainen: {
    loveMeaning: "Nainen voi edustaa sinua tai tärkeää naista rakkaustilanteessa; ympäröivät kortit auttavat tulkinnassa. Huomioi henkilön tarpeet ja hänen oma näkökulmansa.",
    workMeaning: "Työssä kortti voi kuvata naispuolista henkilöä tai vastaanottavaa ja yhteistyöhön suuntautuvaa lähestymistä. Arvioi hänen vaikutustaan tilanteeseen konkreettisesti.",
    moneyMeaning: "Taloudessa Nainen voi liittyä henkilöön, joka vaikuttaa yhteisiin resursseihin tai päätöksiin. Varmista, että vastuut ja tiedot ovat kaikille selvät.",
  },
  Liljat: {
    loveMeaning: "Rakkaudessa rauha, kypsyys ja kunnioitus voivat syventää suhdetta. Anna yhteydelle aikaa ja käsittele ristiriidat arvokkaasti.",
    workMeaning: "Työssä kokemus ja maltillinen eteneminen auttavat ratkaisemaan tilanteita. Mentorointi tai pitkäjänteinen yhteistyö voi olla erityisen hyödyllistä.",
    moneyMeaning: "Taloudessa vakaat ja harkitut päätökset tukevat pitkän aikavälin turvallisuutta. Vältä kiirehtimistä ja hyödynnä aiempaa kokemusta.",
  },
  Aurinko: {
    loveMeaning: "Rakkaudessa ilo ja avoimuus voivat tuoda suhteeseen lämpimän vaiheen. Jaa huomio ja onnistumiset tasapuolisesti.",
    workMeaning: "Työssä näkyvyys ja onnistuminen voivat vahvistaa asemaasi. Tuo osaamisesi esiin ja jatka työtä tavoitteidesi eteen.",
    moneyMeaning: "Taloudessa myönteinen kehitys tai uusi mahdollisuus voi selkiyttää tilannetta. Käytä hyvä hetki viisaasti ja pidä pitkän aikavälin suunnitelma mukana.",
  },
  Kuu: {
    loveMeaning: "Rakkaudessa tunteet ja intuitio voivat olla vahvoja, mutta myös herkkiä väärintulkinnoille. Puhu toiveista avoimesti ja kuuntele vastapuolta.",
    workMeaning: "Työssä tunnustus, luovuus tai maine voi vaikuttaa tilanteeseen. Tee laadukasta työtä ja pyydä palautetta, jotta saat realistisen kuvan edistymisestä.",
    moneyMeaning: "Taloudessa mieliala tai tunnustuksen tarve voi vaikuttaa kulutukseen. Tee päätökset rauhassa ja tarkista, että ne sopivat todelliseen tilanteeseesi.",
  },
  Avain: {
    loveMeaning: "Rakkaudessa tärkeä keskustelu tai oivallus voi avata tien läheisempään yhteyteen. Ole rehellinen siitä, mitä tarvitset ja mihin olet valmis.",
    workMeaning: "Työssä ratkaiseva mahdollisuus tai oikea tieto voi auttaa avaamaan lukkiutuneen tilanteen. Tartu siihen määrätietoisesti ja selvitä seuraavat askeleet.",
    moneyMeaning: "Taloudessa ratkaisu voi löytyä, kun tunnistat tärkeimmän tekijän. Tarkista vaihtoehdot ja toimi selkeän tiedon perusteella.",
  },
  Kalat: {
    loveMeaning: "Rakkaudessa itsenäisyys ja tunteiden virta voivat vaikuttaa suhteen tasapainoon. Keskustelkaa vapauden ja yhteisten vastuiden yhteensovittamisesta.",
    workMeaning: "Työssä kaupankäynti, yrittäjyys tai taloudellinen toiminta voi korostua. Seuraa liiketoiminnan kehitystä ja tee päätökset tietojen pohjalta.",
    moneyMeaning: "Kalat nostaa esiin rahavirrat, tulot ja taloudellisen itsenäisyyden. Seuraa kokonaisuutta, pidä kirjanpito selkeänä ja suunnittele varojen käyttöä.",
  },
  Ankkuri: {
    loveMeaning: "Rakkaudessa uskollisuus ja pysyvyys voivat tarjota turvallisuutta. Varmista kuitenkin, että suhteen vakaus perustuu hyvinvointiin eikä muutoksen pelkoon.",
    workMeaning: "Työssä pitkäjänteisyys ja sitoutuminen voivat tuoda vakaan aseman. Jatka johdonmukaisesti, mutta arvioi välillä, vastaako työ yhä tavoitteitasi.",
    moneyMeaning: "Taloudessa säästäminen ja vakaiden tulonlähteiden rakentaminen tukevat turvaa. Pidä suunnitelma kestävänä ja vältä jämähtämästä tehottomiin ratkaisuihin.",
  },
  Risti: {
    loveMeaning: "Rakkaudessa suhde voi tuoda mukanaan vastuuta tai vaikean mutta merkityksellisen vaiheen. Jaa taakkaa ja pyydä tukea sen sijaan, että kannat kaiken yksin.",
    workMeaning: "Työssä velvollisuus tai arvokas tehtävä voi tuntua raskaalta. Rajaa vastuut, pyydä apua ja muista, ettei kaikkea tarvitse ratkaista kerralla.",
    moneyMeaning: "Taloudessa velvoitteet tai menetyksen pelko voivat painaa. Tee selkeä suunnitelma, selvitä tukimahdollisuudet ja vältä syyllistämästä itseäsi tilanteesta.",
  },
};

export const lenormandCards: LenormandCard[] = lenormandCardData.map((card) => ({
  ...card,
  loveMeaning: removeCardName(
    card.name,
    lenormandContextMeanings[card.name].loveMeaning,
  ),
  workMeaning: removeCardName(
    card.name,
    lenormandContextMeanings[card.name].workMeaning,
  ),
  moneyMeaning: removeCardName(
    card.name,
    lenormandContextMeanings[card.name].moneyMeaning,
  ),
}));

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function removeCardName(name: string, meaning: string) {
  const cardNamePattern = new RegExp(
    `(^|[^a-zA-ZåäöÅÄÖ])${escapeRegExp(name)}(?=$|[^a-zA-ZåäöÅÄÖ])`,
    "gi",
  );

  return meaning.replace(cardNamePattern, "$1kortti");
}
