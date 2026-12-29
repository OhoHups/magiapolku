import { useEffect, useState, type DragEvent } from "react";
import { sitePath } from "../utils/sitePaths";

function OtherPage() {
  const [keySelected, setKeySelected] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  useEffect(() => {
    if (!isUnlocking) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timeoutId = window.setTimeout(
      () => window.location.assign(sitePath("/witch-game")),
      prefersReducedMotion ? 100 : 1400,
    );

    return () => window.clearTimeout(timeoutId);
  }, [isUnlocking]);

  function openWitchShop() {
    setIsUnlocking(true);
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
    <>
      <article className="about-page other-page">
        <header className="about-intro-copy">
        
          <p className="about-lead">
        
            <i>
              Avain. Lukko. Avain ja Lukko. Hmmm... onko tässä jotain mitä
              pitäisi hoksata?
            </i>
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
              disabled={isUnlocking}
              onClick={() => setKeySelected(true)}
              onDragStart={handleKeyDragStart}
            >
              <img src={sitePath("/img/key.png")} alt="" draggable="false" />
            </button>
            <button
              className="unlock-puzzle-button unlock-lock"
              type="button"
              aria-label="Lukko"
              disabled={isUnlocking}
              onClick={handleLockClick}
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleLockDrop}
            >
              <img src={sitePath("/img/lock.png")} alt="" draggable="false" />
            </button>
          </div>
        </section>
      </article>

      {isUnlocking && (
        <div
          className="unlock-transition"
          role="status"
          aria-label="Lukko avautuu"
        >
          <div className="unlock-transition-art" aria-hidden="true">
            <img
              className="unlock-transition-lock"
              src={sitePath("/img/lock.png")}
              alt=""
            />
            <img
              className="unlock-transition-key"
              src={sitePath("/img/key.png")}
              alt=""
            />
          </div>
          <p className="unlock-transition-message">tiks auki!</p>
        </div>
      )}
    </>
  );
}

export default OtherPage;
