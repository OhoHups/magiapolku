import { useState } from "react";
import { sitePath } from "../utils/sitePaths";

function AboutPage() {
  const [fireworksCount, setFireworksCount] = useState(0);

  return (
    <article id="about" className="about-page">
      <section>
        <h2>Aloita näistä</h2>
        <ul>
          <li>
            <a href={sitePath("/blog")}>Blogini</a>
          </li>
          <li>
            <a href={sitePath("/tarot")}>
              Tarot korttien merkitykset, myös käänteisenä
            </a>
          </li>
          <li>
            <a href={sitePath("/practice")}>
              Harjoittele tarot korttien tulkintaa
            </a>
          </li>
          <li>
            <a href={sitePath("/daily-card")}>Nosta päivän kortti</a>
          </li>
          <li>
            <a href={sitePath("/kolmen-kortin-nosto")}>
              Nosta kolmen kortin tulkinta
            </a>
          </li>
        </ul>
      </section>

      <section>
        <h2>Kuka minä olen?</h2>
        <p>
          Olen Anne, keski-ikäinen häärääjä, jolta teknologia sujuu keskimääräistä paremmin (tai ainakin rohkeammin).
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
          jälkiviisautta. Löydät minut Instagramista nimellä <a href="https://www.instagram.com/spellroot/">@spellroot</a>. Laita viestiä jos löydät virheen tai haluat antaa palautetta sivustosta. Ajatukseni on jatkaa sen kehittämistä.
        </p>
      </section>

      <figure className="about-witch-portrait">
        <img
          src={sitePath("/img/magiapolku_noita.png")}
          alt="Magiapolun höpsö noita istuu taikakirjojen ja kasvien keskellä. Sylissä on läppäri ja kädessä kolapullo."
        />
      </figure>
    </article>
  );
}

export default AboutPage;
