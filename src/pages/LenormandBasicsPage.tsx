import { sitePath } from "../utils/sitePaths";
import "../styles/lenormand-basics.css";

function LenormandBasicsPage() {
  return (
    <article className="about-page lenormand-basics-page">
      <section>
        <h2>Miten pääsen alkuun?</h2>
        <p>
          Pakassa on 36 korttia. Kun käyt sitä ensimmäisen kerran läpi (vaikka tämän sivuston harjoittele-osiossa), opettele jokaisesta
          kortista yksi avainsana. Ratsastaja — uutisia,
          Apila — onnea, Laiva — matka ja Talo — koti.
        </p>

        <p>Huomaat nopeasti, että korttien symboliikka on yksinkertainen ja helppo oppia. Kun avainsanat ovat hallussa, voit siirtyä kahden kortin nostoihin.
          Jos et omista omaa pakkaa, voi käyttää myös pelikortteja tai piirtää tai kirjoittaa omat korttisi. Lenormand-korteissa
          yhdistelmät ovat se tärkein asia, joten kuvilla ei ole yhtä paljon merkitystä kuin tarot-korteissa eikä korttien tarvitse olla tietynlaisia. Tärkeintä on, että tunnistat itse, mistä kortista on kyse. Voit halutessasi tehdä omat korttisi, joita kukaan muu ei opi lukemaan yhtä helposti.
        </p>
      </section>

      <section>
        <h2>Kahden kortin nostot, korttiyhdistelmät</h2>
        <p>
          Kun avainsanat ovat tuttuja, nosta kaksi korttia. Älä esitä
          kysymystä – nosta vain kaksi korttia ja etsi merkitys, jonka kortit muodostavat. Sydän +
          Kirje merkitsee rakkauskirjettä. Ankkuri + Vuori kuvaa pysähtynyttä
          työtilannetta. Käärme + Sormus kertoo mutkikkaasta suhteesta.
          Tutki yhdistelmiä ja huomaa, miten helppoa tulkinnan tekeminen on esimerkiksi tarot-kortteihin verrattuna. Miltä alla oleva yhdistelmä näyttää? Mitä se voisi tarkoittaa?
        </p>
        <figure className="lenormand-two-card-example">
          <div className="lenormand-two-card-pair">
            <div>
              <img
                src={sitePath("/cards/lenormand/3.png")}
                alt="Lenormand-kortti Laiva"
                loading="lazy"
              />
              <p>Laiva</p>
            </div>
            <div>
              <img
                src={sitePath("/cards/lenormand/6.png")}
                alt="Lenormand-kortti Pilvet"
                loading="lazy"
              />
              <p>Pilvet</p>
            </div>
          </div>
        </figure>

      <p>Laivan merkitys on matka ja se voi viitata myös muutokseen tai uuteen alkuun. Pilvet viittaavat epävarmuuteen tai vaikeuksiin. Aika helppoa, eikö vain?</p>
      </section>

      <section>
        <h2>Siirry kolmen kortin nostoon</h2>
        <p>
          Kun olet harjoitellut kahden kortin nostoja, siirry
          kolmen kortin nostoihin. Nyt voit esittää kysymyksen. Anna korttien puhua ja etsi merkityksiä.
          Jos tuntuu siltä, että kysymykseen ei ole vastattu, nosta tarkentavia kortteja. Alla on esimerkki kolmen kortin nostosta. Millaisia ajatuksia siitä herää? Entä jos ketun sijaan olisikin noussut koira-kortti?
        </p>
        <figure className="lenormand-three-card-example">
          <div className="lenormand-three-card-pair">
            <div>
              <img
                src={sitePath("/cards/lenormand/28.png")}
                alt="Lenormand-kortti Herrasmies"
                loading="lazy"
              />
              <p>Herrasmies</p>
            </div>
            <div>
              <img
                src={sitePath("/cards/lenormand/25.png")}
                alt="Lenormand-kortti Sormus"
                loading="lazy"
              />
              <p>Sormus</p>
            </div>
            <div>
              <img
                src={sitePath("/cards/lenormand/14.png")}
                alt="Lenormand-kortti Kettu"
                loading="lazy"
              />
              <p>Kettu</p>
            </div>
          </div>

        </figure>
      </section>

      <section>
        <h2>Suuri pöytä</h2>
        <p>
          Suuri pöytä on Lenormand-korttien tulkinnan korkein taso. Siinä käytetään pakan kaikki 36 korttia. Ne asetetaan yhdeksän kortin riveihin (tai vaihtoehtoisesti kahdeksan kortin riveihin,
          jolloin neljä korttia jää alareunaan). Suuren pöydän tulkinnassa on paljon huomioon otettavia asioita, ja se ansaitsee oman sivunsa. Toivottavasti näiden vinkkien avulla pääset jo alkuun.</p>

      </section>

      <section>
        <h2>Tavallisia aloittelijan kompastuskiviä</h2>
        <ul>
          <li>
            <strong>Korttien tulkitseminen yksinään.</strong> Lenormand-kortit
            merkitsevät tulkinnassa harvoin mitään yksinään. Ne tarvitsevat
            naapurikortin.
          </li>
          <li>
            <strong>Tarotin merkitysten lainaaminen.</strong> Lenormandin Tähti, Torni ja Arkku voivat muistuttaa tarot-kortteja, mutta niiden merkitykset ovat erilaiset. Torni on Lenormandissa esimerkiksi yksinäisyyttä, eristäytymistä tai viranomaisia kuvaava kortti, kun taas tarotissa se kertoo dramaattisesta muutoksesta ja uudesta alusta.

          </li>
          <li>
            <strong>Hyppääminen suoraan Suureen pöytään.</strong> Suuri pöytä on
            kuin sata pientä korttiriviä kerroksittain. Jos et osaa lukea
            varmasti kolmea korttia, et pysty lukemaan kolmeakymmentäkuutta.
          </li>
          <li>
            <strong>Lenormandin käsitteleminen terapiana.</strong> Lenormand on
            ennustamiseen tarkoitettu pakka. Se sopii käytännön kysymyksiin
            elämästä, työstä, rahasta ja rakkaudesta. Elämän tarkoitusta
            käsittelevät tulkinnat jäävät usein vaisuiksi ja ne kannattaakin säästää tarotille tai oraakkelikorteille.
          </li>
        </ul>
      </section>
    </article>
  );
}

export default LenormandBasicsPage;
