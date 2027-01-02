export type BlogPostSection = {
  heading?: string;
  paragraphs: string[];
  pullQuote?: {
    text: string;
    afterParagraph: number;
  };
};

export type BlogPost = {
  slug: string;
  title: string;
  publishedAt: string;
  excerpt: string;
  sections: BlogPostSection[];
};

// Add posts here; use a lowercase hyphenated slug for each post URL.
export const blogPosts: BlogPost[] = [
  {
    slug: "tekoaly-luovuus-ja-noituus",
    title: "Tekoäly, luovuus ja noituus",
    publishedAt: "2026-12-29",
    excerpt:
      "Tekoälyn käyttö sisällöissä herättää kysymyksiä luovuudesta, ihmisen kokemuksesta ja siitä, mistä haluamme maksaa.",
    sections: [
      {
        paragraphs: [
          "Ostan aika paljon ulkomaalaista kirjallisuutta esoteerisistä aiheista. Viime aikoina olen huomannut ikävän ilmiön, jossa kirjoissa saattaa olla samankaltaista sisältöä useammassa paikassa, tekstiä tai suosituksia, jotka kuulostavat hieman oudoilta tai suoranaisesti tunnistettavissa olevaa, tekoälyn kirjoittamaa tekstiä. En halua syyttää tai osoittaa sormella ketään, mutta tiedän että en ole ajatusteni kanssa yksin, sillä mm. Amazonin arvosteluita lukemalla on löydettävissä tunnettujakin kirjoittajia, joiden uusimmissa kirjoissa on huonoja arvosteluita ja varoituksia tekoälysisällöstä.",
          "Nuo havainnot ovat saaneet minut pohtimaan suhdettani tekoälyyn ja suhtautumistani siihen erityisesti sisällöissä, joita kulutan. Käytän tekoälyä aika paljon sekä työssäni että vapaa-ajallani. Tämänkin sivun teknisessä toteutuksessa näkyy tekoälyn kädenjälki. En kuitenkaan haluaisi tietämättäni maksaa tekoälysisällöstä. Tämä johtuu ennen kaikkea siitä, että joistakin asioista meidän ihmisten pitäisi pitää tiukasti kiinni. Tekoäly tuottaa uskottavaa ja hyvää tekstiä nopeasti. Parhaimmillaan se saa tekstiin ihmiseltä vaikuttavaa monikerroksisuutta ja syvyyttä. Se on kuitenkin aina tekoäly, joka kertoo ja kuvaa asioita omasta näkökulmastaan.",
          "Tekoälyn luovuus on ihmisen antama. Se voi kopioida, luoda sillä kokemuksella mikä sillä on ja niiden asioiden pohjalta mitä sille on kerrottu ja mistä se on saanut palautetta. Mikäli annamme tekoälyn piirtää kuvamme, kirjoittaa runomme ja tarinamme, annamme oman luovuutemme kuihtua ja asennamme samalla filtterin sille millaisista asioista meillä on taidetta. Tekoälyn luovuus on pohjimmiltaan täysin erilainen kuin ihmisen luovuus. Tekoälyllä on aina rajoitteensa, joko luojansa tai tietonsa asettamat. Ihmisen luovuus on rajaton, sensuroimaton ja omassa maailmankuvassani osa myös noituudessa kuvattua mahtia tai voimaa. Mitä enemmän teemme luovia asioita ja annamme luovuuden virrata, sitä enemmän se ruokkii ja kasvattaa meissä olevaa luovuutta ja luomisvoimaa. Ja toisin päin.",
          "Jos maksan tekoälyn tuottamasta kirjasta, kurssisisällöstä tai taideteoksesta, maksan tavallaan tyhjästä. Maksan tiedosta, joka on oikeilla kysymyksillä kaikkien ulottuvilla, kun se mistä haluaisin maksaa on ihmisen oma, ainutlaatuinen, kokemus, jota en voi tekoälyltä saada. Sitä en vastusta, etteikö tekstiä voisi esimerkiksi oikolukea tekoäly, mutta tekstin ytimen pitäisi aina olla ihmisen luoma. Voiko tekoäly sitten olla tukena kirjoitusprosessissa? Varmasti. Tekoäly voi auttaa kertomalla miten itselle vieraat asiat toimivat. Se voi antaa esimerkkejä, tiivistää, olla sparrailukaverina ideoille, mutta silloinkin on muistettava se, että tekoäly ei ole ihminen. Tekoäly on keskimäärin kannustavampi keskeneräistenkin ideoiden suhteen. Riskinä on jälleen menettää jotain ainutlaatuista, joka olisi ollut saavutettavissa jos ideaa olisi vienyt vielä vähän pidemmälle. Tekoäly tekee meistä laiskoja. Olemme kuin sammakot, jotka keittyvät liemessä hiljalleen. Emme huomaa vahinkoa ennen kuin on liian myöhäistä.",
          "Ennustan, että laadukkaan tekoälyn hinta tulee merkittävästi kasvamaan mitä riippuvaisemmaksi ihmiset siitä tulevat. Ennustan myös, että kaikilla ei ole sen käyttöön muutamien vuosien päästä varaa. Mitä se tekee yhteiskunnallemme on hieman toisenlaisen keskustelun eikä ehkä tämän sivuston asia, mutta luovuus on se kyky, joka voisi siinäkin tilanteessa auttaa ja pelastaa. Kuinka paljon meillä on sitä silloin jäljellä?",
        ],
        pullQuote: {
          text: "Ihmisen luovuus on rajaton, sensuroimaton ja omassa maailmankuvassani osa myös noituudessa kuvattua mahtia tai voimaa.",
          afterParagraph: 2,
        },
      },
    ],
  },
];
