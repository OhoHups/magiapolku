import { sitePath } from "../utils/sitePaths";

function MarseilleTarotPage() {
  return (
    <article className="about-page marseille-tarot-page">
      <header className="about-intro-copy">
        <p className="about-lead">
          Marseille-tarot on yksi vanhimmista perinteisistä tarot-pakoista,
          mutta nykyään "perinteisellä" tarotilla tarkoitetaan
          useimmiten 1900-luvun alussa julkaistua Rider-Waite-Smith (RWS)
          -pakkaa, josta myös tällä sivustolla eniten puhutaan. <br /><br />Suurin ero
          Marseille-tarotin ja tarotin välillä on siinä, miten pienen arkanan
          (numerokorttien) kuvitus on toteutettu ja miten se vaikuttaa korttien
          tulkintaan. Suuren arkanan (hahmokorttien) kuvitus on hyvin samankaltainen molemmissa pakoissa.
        </p>
      </header>

      <section>
        <h2>Pienen arkanan peruskaava: numero + maa</h2>
        <p>
          Koska numerokorteissa (1–10) ei ole tarinallisia kuvia, niiden
          merkitys syntyy yhdistämällä numeron ja maan perusenergia.
        </p>
        <h3>Maat ja elementit</h3>
        <ul>
          <li>
            <strong>Sauvat (Tuli):</strong> Toiminta, intohimo, luovuus, työ ja
            tahto.
          </li>
          <li>
            <strong>Maljat (Vesi):</strong> Tunteet, ihmissuhteet, intuitio ja
            sydämen asiat.
          </li>
          <li>
            <strong>Miekat (Ilma):</strong> Ajatukset, kommunikaatio, konfliktit,
            äly ja totuus.
          </li>
          <li>
            <strong>Kolikot (Maa):</strong> Raha, terveys, koti, arki ja
            konkreettiset tulokset.
          </li>
        </ul>
        <h3>Numerot (1–10)</h3>
        <ol>
          <li>Ässä: Puhdas potentiaali, uusi alku.</li>
          <li>Kaksinaisuus, tasapaino, valinta tai kumppanuus. Vastaparit, peilaus, valinta tai voimien kerääminen ennen varsinaista toimintaa.</li>
          <li>Kasvu, luovuus, laajentuminen tai kolmas osapuoli. Ensimmäinen ulospäin suuntautuva askel, kasvu, luova purkaus ja uuden synnyn alkaminen.</li>
          <li>Vakaus, rakenne, turva tai pysähtyneisyys. Vahva perusta, järjestys, turva ja pysähtyminen – kääntöpuolena jumiutuminen.</li>
          <li>Muutos, haaste, kriisi tai uuden oppiminen. Uusi tekijä rikkoo nelosen tasapainon; tuo kitkaa, kriisiä, uteliaisuutta ja kehitystä eteenpäin.</li>
          <li>Harmonia, kauneus, jakaminen ja tasapainon palautuminen. Kolmosen energia kertaantuu liikkeeksi, joka suuntautuu ulospäin.</li>
          <li>
            Liike, henkinen kasvu, kyseenalaistaminen tai suunnan etsintä. 
          </li>
          <li>Voimakas panostus, eteneminen, omistautuminen tai tilanteen ottaminen haltuun (joskus myös koetinkivi). Syklin huipentuma, tasapainoinen voima ja työllä saavutettu selkeys.</li>
          <li>Kypsyys, täyttymys, itsenäisyys tai loppusuora. Valmistautuminen uuteen vaiheeseen, yksinolo, syventyminen tai loppusuora ennen ympyrän sulkeutumista.</li>
          <li>
            Syklin päätös, yltäkylläisyys  (joskus myös taakka), joka johtaa uuteen
            alkuun.   
          </li>
        </ol>
        <p>
          <strong>Esimerkki:</strong> Maljojen 4 = tunteet (Maljat) +
          vakaus/pysähtyneisyys (4) = tunne-elämän tyytyväisyys tai
          jämähtäminen paikalleen.
        </p>
        <figure className="marseille-example-card">
          <img
            src={sitePath("/cards/marseille/Cups04.webp")}
            alt="Marseille-tarotin Maljojen neljä"
          />
          <figcaption>
            Maljojen neljä yhdistää tunteet ja vakauden tai pysähtyneisyyden.
          </figcaption>
        </figure>
      </section>

      <section>
        <h2>Kortteja luetaan kuin sarjakuvaa</h2>
        <p>
          Marseille-pakassa suuren arkanan hahmot ja hovikortit keskustelevat
          keskenään pöydällä. Aseta kortit vierekkäin ja katso:
        </p>
        <figure className="marseille-court-example">
          <div className="marseille-court-pair">
            <div>
              <img
                src={sitePath("/cards/marseille/Cups13.webp")}
                alt="Marseille-tarotin Maljojen kuningatar"
                loading="lazy"
              />
              <p>Maljojen kuningatar</p>
            </div>
            <div>
              <img
                src={sitePath("/cards/marseille/Cups14.webp")}
                alt="Marseille-tarotin Maljojen kuningas"
                loading="lazy"
              />
              <p>Maljojen kuningas</p>
            </div>
          </div>

        </figure>
        <ul>
          <li>
            <strong>Katseen suunta:</strong> Mihin suuntaan hahmot katsovat?
            Katsovatko he menneisyyteen (vasemmalle), tulevaisuuteen (oikealle)
            vai suoraan sinuun? Jos kaksi hahmoa katselee toisiaan, heidän
            välillään on yhteys tai vuoropuhelu. Jos he kääntävät selkänsäBu
            toisilleen, kyse on etääntymisestä.
          </li>
          <li>
            <strong>Käsien asennot ja esineet:</strong> Mihin hahmot osoittavat?
            Mitä esineitä he pitävät kädessään ja kenen suuntaan ne osoittavat?
          </li>
          <li>
            <strong>Värit:</strong> Kiinnitä huomiota pääväreihin. Punainen
            viittaa elinvoimaan ja toimintaan, sininen henkisyyteen ja
            tunteisiin, keltainen tietoisuuteen ja valoon, ja ihonväri
            inhimillisyyteen.
          </li>
        </ul>
      </section>

      <section>
        <h2>Pidä pöydät yksinkertaisina</h2>
        <p>
          Unohda monimutkaiset kymmenen kortin kelttiläiset ristit ainakin alkuvaiheessa.
          Marseille-tarot toimii parhaiten suorissa linjoissa, joissa korttien
          väliset katseet ja liikkeet pääsevät oikeuksiinsa:
        </p>
        <ul>
          <li>
            <strong>Kolmen kortin pöytä:</strong> Nosta kolme korttia
            vierekkäin (esim. tilanne – haaste – neuvo, tai mennyt – nykyhetki –
            tuleva) ja tutki, miten keskimmäinen kortti yhdistää tai erottaa
            reunimmaiset.
          </li>
          <li>
            <strong>Korttipari:</strong> Nosta kaksi korttia ja
            katso, miten ne reagoivat toisiinsa. Tukeeko toinen toista vai
            syntyykö niiden välille jännite tai ristiriita?
          </li>
        </ul>
        </section>

      </article>
  );
}

export default MarseilleTarotPage;
