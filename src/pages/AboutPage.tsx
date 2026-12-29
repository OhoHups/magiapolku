import { useState } from "react";
import { sitePath } from "../utils/sitePaths";

function AboutPage() {
  const [fireworksCount, setFireworksCount] = useState(0);

  return (
    <article id="about" className="about-page">
      <header className="about-intro">
        <div className="about-intro-copy">
          <h2>Magiapolku</h2>
          <p className="about-lead">
            Magiapolun sisältö kasvaa oppimiseni ja
            kiinnostukseni tahtiin. Koska netti on jo pullollaan WikiPedioita, haluan tehdä tästä sivustosta vähän erilaisen.
            Mukana on myös pelejä ja harjoituksia, ehkä vähän taikaakin. Toivottavasti onnistun yllättämään
            sinut iloisesti ja tulet toistekin.
          </p>
        </div>
        <figure className="about-witch-portrait">
          <img
            src={sitePath("/img/magiapolku_noita.png")}
            alt="Magiapolun höpsö noita istuu taikakirjojen ja kasvien keskellä. Sylissä on läppäri ja kädessä kolapullo."
          />
        </figure>
      </header>

      <section>
        <h2>Kuka minä olen?</h2>
        <p>
          Olen Anne, keski-ikäinen täti, jolta teknologia sujuu keskimääräistä paremmin (tai ainakin rohkeammin).
          Noitamaista käyttäytymistä oli havaittavissa jo 90-luvulla, mutta
          ruuhkavuodet veivät hetkellisesti kaiken mennessään.  Nyt olet
          todistamassa{" "}
          <button
            className="comeback-trigger"
            type="button"
            aria-label="Laukaise comeback-ilotulitus"
            onClick={() => setFireworksCount((count) => count + 1)}
          >
            <em>Eeppistä Comebackiäni</em>
            <span
              key={fireworksCount}
              className={`comeback-fireworks ${
                fireworksCount > 0 ? "is-active" : ""
              }`}
              aria-hidden="true"
            >
              {Array.from({ length: 16 }, (_, index) => (
                <span className="firework-particle" key={index}>
                  {index % 2 === 0 ? "✦" : "✧"}
                </span>
              ))}
            </span>
          </button>
          !
        </p>
      </section>

      <section className="about-friends">
        <h2>Ollaanko kavereita?</h2>
        <p>
          Lupaan tuoda kola-juomia, mystiikkaa ja paljon
          jälkiviisautta. Löydät minut Instagramista nimellä <a href="https://www.instagram.com/spellroot/">@spellroot</a>. Saa laittaa viestiä jos löydät virheen tai haluat antaa palautetta sivustosta. Ajatukseni on jatkaa sen kehittämistä.
        </p>
      </section>
    </article>
  );
}

export default AboutPage;
