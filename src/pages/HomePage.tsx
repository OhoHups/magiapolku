import { useState } from "react";
import { tarotCards } from "../data/tarotCards";
import CardCategoryMeanings from "../components/CardCategoryMeanings";
import { sitePath } from "../utils/sitePaths";

function HomePage() {
  const [selectedCard, setSelectedCard] = useState<
    (typeof tarotCards)[number] | null
  >(null);
  const [isReversed, setIsReversed] = useState(false);

  function openCard(card: (typeof tarotCards)[number]) {
    setSelectedCard(card);
    setIsReversed(false);
  }

  function closeCard() {
    setSelectedCard(null);
    setIsReversed(false);
  }

  function renderCardGrid(
    cards: typeof tarotCards,
    ariaLabel: string,
  ) {
    return (
      <section className="card-grid" aria-label={ariaLabel}>
        {cards.map((card) => (
          <button
            className="tarot-card"
            key={card.name}
            type="button"
            onClick={() => openCard(card)}
          >
            <img src={sitePath(card.image)} alt={card.name} loading="lazy" />
            <span>{card.name}</span>
          </button>
        ))}
      </section>
    );
  }

  return (
    <>
      <section className="tarot-sections" aria-label="Tarot-osiot">
        <article
          id="suuri-arkana"
          className="tarot-section major-arcana-section"
        >
          <h2>Suuri Arkana</h2>
          {renderCardGrid(
            tarotCards.filter((card) => card.arcana === "major"),
            "Suuren Arkanan kortit",
          )}
        </article>

        <article id="miekat" className="tarot-section">
          <h2>Miekat</h2>
          {renderCardGrid(
            tarotCards.filter((card) => card.arcana === "swords"),
            "Miekkojen kortit",
          )}
        </article>

        <article id="sauvat" className="tarot-section">
          <h2>Sauvat</h2>
          {renderCardGrid(
            tarotCards.filter((card) => card.arcana === "wands"),
            "Sauvojen kortit",
          )}
        </article>

        <article id="maljat" className="tarot-section">
          <h2>Maljat</h2>
          {renderCardGrid(
            tarotCards.filter((card) => card.arcana === "cups"),
            "Maljojen kortit",
          )}
        </article>

        <article id="pentaakkelit" className="tarot-section">
          <h2>Pentaakkelit</h2>
          {renderCardGrid(
            tarotCards.filter((card) => card.arcana === "pentacles"),
            "Pentaakkelien kortit",
          )}
        </article>
      </section>

      <details className="card-meaning-index">
        <summary>Korttien merkitykset tekstinä</summary>
        <div className="card-meaning-list">
          {tarotCards.map((card) => (
            <article className="card-meaning-entry" key={card.name}>
              <h3>{card.name}</h3>
              <h4>Oikein päin</h4>
              <p>{card.meaning}</p>
              {card.longMeaning && <p>{card.longMeaning}</p>}
              <ul>
                <li>
                  <strong>Rakkaus:</strong> {card.loveMeaning}
                </li>
                <li>
                  <strong>Työ:</strong> {card.workMeaning}
                </li>
                <li>
                  <strong>Raha:</strong> {card.moneyMeaning}
                </li>
              </ul>
              <h4>Käänteinen</h4>
              <p>{card.reversedMeaning}</p>
              <ul>
                <li>
                  <strong>Rakkaus:</strong> {card.reversedLoveMeaning}
                </li>
                <li>
                  <strong>Työ:</strong> {card.reversedWorkMeaning}
                </li>
                <li>
                  <strong>Raha:</strong> {card.reversedMoneyMeaning}
                </li>
              </ul>
            </article>
          ))}
        </div>
      </details>

      {selectedCard && (
        <div className="overlay" onClick={closeCard}>
          <article
            className="card-detail"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              type="button"
              onClick={closeCard}
              aria-label="Sulje kortin tiedot"
            >
              ×
            </button>
            <img
              className={isReversed ? "is-reversed" : ""}
              src={sitePath(selectedCard.image)}
              alt={`${selectedCard.name}${isReversed ? ", käänteinen" : ""}`}
            />
            <div>
              <p className="eyebrow">
                {isReversed ? "Käänteinen tulkinta" : "Kortin merkitys"}
              </p>
              <h2>{selectedCard.name}</h2>
              <button
                className="card-flip-button"
                type="button"
                onClick={() => setIsReversed((reversed) => !reversed)}
                aria-pressed={isReversed}
              >
                {isReversed
                  ? "Käännä kortti oikein päin"
                  : "Käännä kortti nurinpäin"}
              </button>
              {isReversed ? (
                <>
                  <p className="card-long-meaning">
                    {selectedCard.reversedMeaning}
                  </p>
                  <CardCategoryMeanings
                    loveMeaning={selectedCard.reversedLoveMeaning}
                    workMeaning={selectedCard.reversedWorkMeaning}
                    moneyMeaning={selectedCard.reversedMoneyMeaning}
                  />
                </>
              ) : (
                <>
                  <p>{selectedCard.meaning}</p>
                  {selectedCard.longMeaning && (
                    <>
                      <p className="card-long-meaning">
                        {selectedCard.longMeaning}
                      </p>
                      <CardCategoryMeanings
                        loveMeaning={selectedCard.loveMeaning}
                        workMeaning={selectedCard.workMeaning}
                        moneyMeaning={selectedCard.moneyMeaning}
                      />
                    </>
                  )}
                </>
              )}
            </div>
          </article>
        </div>
      )}
    </>
  );
}

export default HomePage;
