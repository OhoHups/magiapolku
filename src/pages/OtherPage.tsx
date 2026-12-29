import { useState, type DragEvent } from "react";
import { sitePath } from "../utils/sitePaths";

function OtherPage() {
  const [keySelected, setKeySelected] = useState(false);

  function openWitchShop() {
    window.location.assign(sitePath("/witch-game"));
  }

  function handleKeyDragStart(event: DragEvent<HTMLButtonElement>) {
    event.dataTransfer.setData("text/plain", "magiapolku-key");
    event.dataTransfer.effectAllowed = "move";
    setKeySelected(true);
  }

  function handleLockDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();

    if (event.dataTransfer.getData("text/plain") === "magiapolku-key") {
      openWitchShop();
    }
  }

  function handleLockClick() {
    if (keySelected) {
      openWitchShop();
    }
  }

  return (
    <article className="about-page">
      <header className="about-intro-copy">
        <h2>No mitä muuta?</h2>
        <p className="about-lead">
          Eihän tässä ole vasta kuin raapaistu pintaa sivuston aihepiireistä ja
          kaikenlaista kirjattavaa ja kerrottavaa olisi muutenkin vaikka kuinka
          paljon. Haluan kuitenkin tehdä asiat harkiten ja hauskuutta
          unohtamatta. Se vie valitettavasti aikaa.
          <br />
          <br />
          Taustalla, lukkojen takana tapahtuu aina jotain pientä ja sitten kun jotain suurempaa tapahtuu, kerron siitä kyllä instagramissa (@spellroot).
        </p>
      </header>

      <section className="unlock-section">
        <div className="unlock-puzzle">
          <button
            className="unlock-puzzle-button unlock-key"
            type="button"
            draggable
            aria-label="Avain"
            aria-pressed={keySelected}
            onClick={() => setKeySelected(true)}
            onDragStart={handleKeyDragStart}
          >
            <img src={sitePath("/img/key.png")} alt="" draggable="false" />
          </button>
          <button
            className="unlock-puzzle-button unlock-lock"
            type="button"
            aria-label="Lukko"
            onClick={handleLockClick}
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleLockDrop}
          >
            <img src={sitePath("/img/lock.png")} alt="" draggable="false" />
          </button>
        </div>
      </section>
    </article>
  );
}

export default OtherPage;
