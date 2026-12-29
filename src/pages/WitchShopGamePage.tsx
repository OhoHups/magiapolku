import { useState } from "react";
import { sitePath } from "../utils/sitePaths";

const ingredients = [
  { id: "red-candle", name: "Punainen kynttilä", kind: "candle", color: "#c64c58" },
  { id: "blue-candle", name: "Sininen kynttilä", kind: "candle", color: "#4e83d1" },
  { id: "black-candle", name: "Musta kynttilä", kind: "candle", color: "#333044" },
  { id: "green-candle", name: "Vihreä kynttilä", kind: "candle", color: "#65a66d" },
  { id: "white-candle", name: "Valkoinen kynttilä", kind: "candle", color: "#f7e8c8" },
  { id: "lavender", name: "Laventeli", kind: "lavender", color: "#aa84c5" },
  { id: "basil", name: "Basilika", kind: "herb", color: "#55905a" },
  { id: "rosemary", name: "Rosmariini", kind: "herb", color: "#739475" },
  { id: "cinnamon", name: "Kaneli", kind: "cinnamon", color: "#bc7544" },
  { id: "sage", name: "Salvia", kind: "herb", color: "#9dbb8c" },
  { id: "coin", name: "Kolikko", kind: "coin", color: "#d7a85e" },
  { id: "key", name: "Avain", kind: "key", color: "#d7a85e" },
  { id: "shell", name: "Simpukka", kind: "shell", color: "#dca2a4" },
  { id: "bell", name: "Kulkunen", kind: "bell", color: "#e0ae69" },
  { id: "acorn", name: "Tammenterho", kind: "acorn", color: "#a87955" },
] as const;

type Ingredient = (typeof ingredients)[number];
type GameStatus = "choosing" | "incorrect" | "success";
type CustomerScenario = {
  request: string;
  correctIngredientIds: Ingredient["id"][];
};

const ingredientMeanings: Partial<Record<Ingredient["id"], string>> = {
  "red-candle": "Intohimo, rohkeus",
  "blue-candle": "Rauha, intuitio, unet",
  "black-candle": "Suojelu, irtipäästäminen",
  "green-candle": "Vauraus, kasvu, onni",
  "white-candle": "Puhdistus, tasapaino, uudet alut",
  lavender: "Rauha",
  basil: "Vauraus",
  rosemary: "Suojelu",
  cinnamon: "Rohkeus ja intohimo",
  sage: "Puhdistus",
  coin: "Raha",
  key: "Uudet mahdollisuudet",
  shell: "Tunteet ja harmonia",
  bell: "Vaaran karkottaminen",
  acorn: "Kasvu ja vakaus",
};

const customerScenarios: CustomerScenario[] = [
  {
    request:
      "Minulla on ollut jo kuukausia aivan hirveä epäonni. Mikään ei tunnu onnistuvan. Tarvitsisin hieman onnea ja uusia mahdollisuuksia.",
    correctIngredientIds: ["green-candle", "acorn", "coin"],
  },
  {
    request:
      "En saa öisin nukuttua, sillä mielessäni pyörii jatkuvasti kaikenlaisia asioita. Haluaisin löytää sisäisen rauhan ja nukkua yöni levollisesti.",
    correctIngredientIds: ["blue-candle", "lavender", "shell"],
  },
  {
    request:
      "Naapurini tuntuu yrittävän jatkuvasti tehdä elämästäni vaikeaa. Haluaisin suojella kotiani ja itseäni hänen pahantahtoisuudeltaan.",
    correctIngredientIds: ["black-candle", "rosemary", "bell"],
  },
  {
    request:
      "Puolisoni ja minä olemme etääntyneet toisistamme. Haluaisin palauttaa suhteeseemme lämpöä, läheisyyttä ja intohimoa.",
    correctIngredientIds: ["red-candle", "cinnamon", "shell"],
  },
  {
    request:
      "Viime aikoina kaikki on tuntunut jotenkin raskaalta. Haluaisin jättää ikävät tapahtumat taakseni ja aloittaa kokonaan puhtaalta pöydältä.",
    correctIngredientIds: ["white-candle", "sage", "key"],
  },
  {
    request:
      "Rahani eivät tunnu koskaan riittävän mihinkään. Kaipaisin hieman taloudellista onnea ja toivoisin löytäväni uusia tulonlähteitä.",
    correctIngredientIds: ["green-candle", "basil", "coin"],
  },
  {
    request:
      "Olen hakenut unelmieni työpaikkaa, mutta kilpailu on kovaa. Haluaisin saada uuden mahdollisuuden ja onnistua.",
    correctIngredientIds: ["green-candle", "key", "basil"],
  },
  {
    request:
      "Menetin minulle tärkeän ihmisen. Kaipaan elämääni takaisin iloa ja lohtua, ja haluan oppia jälleen välittämään itsestäni.",
    correctIngredientIds: ["blue-candle", "lavender", "acorn"],
  },
  {
    request:
      "Olen aina haaveillut matkustamisesta ja uusista kokemuksista. Nyt minulla olisi mahdollisuus lähteä maailmalle, mutta kaipaisin hieman rohkeutta ja hyvää onnea matkalleni.",
    correctIngredientIds: ["red-candle", "key", "cinnamon"],
  },
  {
    request:
      "Kotimme on tuntunut viime aikoina todella epämiellyttävältä paikalta. Riitelemme jatkuvasti. Haluaisin palauttaa kotiimme hyvän tunnelman.",
    correctIngredientIds: ["white-candle", "sage", "lavender"],
  },
  {
    request:
      "Minulla olisi paljon unelmia, mutta en uskalla koskaan toteuttaa niitä. Pelkään epäonnistumista ja tarvitsisin hieman lisää sisäistä voimaa.",
    correctIngredientIds: ["red-candle", "cinnamon", "acorn"],
  },
  {
    request:
      "Omistamani pieni kauppa on menettänyt asiakkaitaan. Haluaisin houkutella paikalle uusia asiakkaita ja saada liiketoimintani kukoistamaan.",
    correctIngredientIds: ["green-candle", "basil", "acorn"],
  },
  {
    request:
      "Minusta tuntuu, että jokin paha seuraa minua. En tiedä mistä se johtuu, mutta haluaisin päästä tästä tunteesta eroon ja tuntea oloni jälleen turvalliseksi.",
    correctIngredientIds: ["black-candle", "sage", "bell"],
  },
  {
    request:
      "Olen viime aikoina tuntenut olevani eksyksissä. Haluaisin löytää selkeyttä ja ymmärtää, mitä todella haluan.",
    correctIngredientIds: ["white-candle", "key", "rosemary"],
  },
];

const customersPerDay = 3;

function createDailyScenarios(): CustomerScenario[] {
  const shuffledScenarios = [...customerScenarios];

  for (let index = shuffledScenarios.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledScenarios[index], shuffledScenarios[randomIndex]] = [
      shuffledScenarios[randomIndex],
      shuffledScenarios[index],
    ];
  }

  return shuffledScenarios.slice(0, customersPerDay);
}

function IngredientIcon({ ingredient }: { ingredient: Ingredient }) {
  if (ingredient.kind === "candle") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="21" y="4" width="6" height="5" fill="#f4cf70" />
        <rect x="18" y="9" width="12" height="7" fill="#ee9b56" />
        <rect x="21" y="16" width="6" height="4" fill="#f4cf70" />
        <rect
          x="16"
          y="20"
          width="16"
          height="22"
          fill={ingredient.color}
          stroke="#d7a85e"
          strokeWidth="1"
        />
        <rect x="20" y="24" width="4" height="14" fill="#ffffff" opacity=".25" />
        <rect x="13" y="42" width="22" height="4" fill="#d7a85e" />
      </svg>
    );
  }

  if (ingredient.kind === "cinnamon") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="9" y="12" width="8" height="31" fill="#9d5637" />
        <rect x="18" y="7" width="8" height="36" fill="#cd8850" />
        <rect x="27" y="13" width="8" height="30" fill="#a85d39" />
        <rect x="10" y="9" width="6" height="5" fill="#e0a36a" />
        <rect x="19" y="4" width="6" height="5" fill="#e0a36a" />
        <rect x="28" y="10" width="6" height="5" fill="#e0a36a" />
      </svg>
    );
  }

  if (ingredient.kind === "coin") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="13" y="5" width="22" height="38" fill="#8f642e" />
        <rect x="9" y="9" width="30" height="30" fill={ingredient.color} />
        <rect x="14" y="14" width="20" height="20" fill="#f0c978" />
        <rect x="21" y="18" width="6" height="12" fill="#8f642e" />
        <rect x="17" y="21" width="14" height="5" fill="#8f642e" />
      </svg>
    );
  }

  if (ingredient.kind === "key") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="7" y="7" width="18" height="5" fill="#8f642e" />
        <rect x="4" y="12" width="6" height="12" fill="#8f642e" />
        <rect x="10" y="18" width="7" height="6" fill="#8f642e" />
        <rect x="17" y="12" width="7" height="7" fill={ingredient.color} />
        <rect x="21" y="12" width="25" height="7" fill={ingredient.color} />
        <rect x="31" y="19" width="6" height="9" fill="#8f642e" />
        <rect x="40" y="19" width="6" height="9" fill="#8f642e" />
      </svg>
    );
  }

  if (ingredient.kind === "shell") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="21" y="7" width="6" height="5" fill="#f3c0cf" />
        <rect x="16" y="12" width="16" height="5" fill={ingredient.color} />
        <rect x="11" y="17" width="26" height="6" fill={ingredient.color} />
        <rect x="8" y="23" width="32" height="6" fill="#bd7589" />
        <rect x="12" y="29" width="24" height="6" fill="#bd7589" />
        <rect x="17" y="35" width="14" height="5" fill="#8d526d" />
        <rect x="17" y="19" width="3" height="14" fill="#f3c0cf" />
        <rect x="23" y="17" width="3" height="18" fill="#f3c0cf" />
        <rect x="29" y="19" width="3" height="14" fill="#f3c0cf" />
      </svg>
    );
  }

  if (ingredient.kind === "bell") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="20" y="5" width="8" height="5" fill="#8f642e" />
        <rect x="17" y="10" width="14" height="5" fill={ingredient.color} />
        <rect x="13" y="15" width="22" height="16" fill={ingredient.color} />
        <rect x="9" y="31" width="30" height="6" fill="#f0c978" />
        <rect x="19" y="37" width="10" height="6" fill="#8f642e" />
      </svg>
    );
  }

  if (ingredient.kind === "acorn") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="20" y="5" width="8" height="6" fill="#70452f" />
        <rect x="14" y="11" width="20" height="6" fill="#688252" />
        <rect x="10" y="17" width="28" height="7" fill={ingredient.color} />
        <rect x="13" y="24" width="22" height="6" fill="#98603c" />
        <rect x="16" y="30" width="16" height="6" fill="#98603c" />
        <rect x="20" y="36" width="8" height="5" fill="#70452f" />
        <rect x="19" y="18" width="4" height="4" fill="#d5a176" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
      <rect x="22" y="18" width="4" height="27" fill="#688252" />
      <rect x="15" y="23" width="8" height="5" fill={ingredient.color} />
      <rect x="8" y="18" width="9" height="5" fill={ingredient.color} />
      <rect x="25" y="28" width="9" height="5" fill={ingredient.color} />
      <rect x="30" y="22" width="8" height="5" fill={ingredient.color} />
      {ingredient.kind === "lavender" && (
        <>
          <rect x="8" y="13" width="5" height="5" fill="#d7a85e" />
          <rect x="15" y="18" width="5" height="5" fill="#d7a85e" />
          <rect x="31" y="17" width="5" height="5" fill="#d7a85e" />
          <rect x="34" y="27" width="5" height="5" fill="#d7a85e" />
        </>
      )}
    </svg>
  );
}

function ShopScene() {
  return (
    <img
      className="witch-shop-scene"
      src={sitePath("/img/shop.png")}
      alt="Pikselitaiteinen noidan puoti, jonka tiskin takana noita odottaa asiakasta"
    />
  );
}

function WitchShopGamePage() {
  const [selectedIngredients, setSelectedIngredients] = useState<
    Ingredient["id"][]
  >([]);
  const [status, setStatus] = useState<GameStatus>("choosing");
  const [dailyScenarios, setDailyScenarios] = useState(createDailyScenarios);
  const [customerIndex, setCustomerIndex] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [dayAttemptCount, setDayAttemptCount] = useState(0);
  const [isDayComplete, setIsDayComplete] = useState(false);
  const [lastAttemptCorrectIds, setLastAttemptCorrectIds] = useState<
    Ingredient["id"][]
  >([]);
  const [lastAttemptWrongIds, setLastAttemptWrongIds] = useState<
    Ingredient["id"][]
  >([]);
  const [lastAttemptSelectionIds, setLastAttemptSelectionIds] = useState<
    Ingredient["id"][]
  >([]);

  if (dailyScenarios.length === 0) {
    return (
      <section className="witch-game" aria-label="Noidan puoti">
        <ShopScene />

        <div className="witch-game-instructions">
          <h2>Uudet skenaariot tulossa</h2>
          <p>Puodin ainekset ovat valmiina. Asiakkaat palaavat pian!</p>
        </div>

        <div className="ingredient-shelf" aria-label="Puodin ainekset">
          {ingredients.map((ingredient) => (
            <button
              className="ingredient-option"
              key={ingredient.id}
              type="button"
              disabled
            >
              <span className="ingredient-icon">
                <IngredientIcon ingredient={ingredient} />
              </span>
              <span>{ingredient.name}</span>
            </button>
          ))}
        </div>
      </section>
    );
  }

  const currentScenario = dailyScenarios[customerIndex];

  function toggleIngredient(id: Ingredient["id"]) {
    if (status === "success") {
      return;
    }

    setSelectedIngredients((selected) =>
      selected.includes(id)
        ? status === "incorrect" && lastAttemptCorrectIds.includes(id)
          ? selected
          : selected.filter((ingredient) => ingredient !== id)
        : selected.length < currentScenario.correctIngredientIds.length
          ? [...selected, id]
          : selected,
    );
  }

  function serveCustomer() {
    setDayAttemptCount((attempts) => attempts + 1);
    const madeCorrectSpell =
      selectedIngredients.length === currentScenario.correctIngredientIds.length &&
      selectedIngredients.every((ingredient) =>
        currentScenario.correctIngredientIds.includes(ingredient),
      );

    setLastAttemptCorrectIds(
      selectedIngredients.filter((ingredient) =>
        currentScenario.correctIngredientIds.includes(ingredient),
      ),
    );
    setLastAttemptWrongIds(
      selectedIngredients.filter(
        (ingredient) =>
          !currentScenario.correctIngredientIds.includes(ingredient),
      ),
    );
    setLastAttemptSelectionIds(selectedIngredients);
    setStatus(madeCorrectSpell ? "success" : "incorrect");
    if (!madeCorrectSpell) {
      setFailedAttempts((attempts) => attempts + 1);
    }
  }

  function nextCustomer() {
    if (customerIndex === customersPerDay - 1) {
      setIsDayComplete(true);
      return;
    }

    setSelectedIngredients([]);
    setFailedAttempts(0);
    setLastAttemptCorrectIds([]);
    setLastAttemptWrongIds([]);
    setLastAttemptSelectionIds([]);
    setStatus("choosing");
    setCustomerIndex((index) => index + 1);
  }

  function restartGame() {
    setSelectedIngredients([]);
    setStatus("choosing");
    setDailyScenarios(createDailyScenarios());
    setCustomerIndex(0);
    setFailedAttempts(0);
    setDayAttemptCount(0);
    setIsDayComplete(false);
    setLastAttemptCorrectIds([]);
    setLastAttemptWrongIds([]);
    setLastAttemptSelectionIds([]);
  }

  if (isDayComplete) {
    return (
      <div
        className="overlay game-end-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="witch-game-end-title"
      >
        <article className="card-detail game-end-detail">
          <img
            src={sitePath("/img/customers01.png")}
            alt="Kolme noidan puodin asiakasta tiskin ääressä"
          />
          <div className="game-end-copy">
            <p className="eyebrow">NOIDAN PIKKUPUOTI</p>
            <h2 id="witch-game-end-title">Huh, mikä päivä!</h2>
            <p>Kaikki päivän kolme asiakasta on palveltu.</p>
            <p className="game-end-attempts">
              Yrityksiä yhteensä: <strong>{dayAttemptCount}</strong>
            </p>
            <button
              className="pixel-button game-end-restart"
              type="button"
              onClick={restartGame}
            >
              ALOITA UUSI PELI
            </button>
          </div>
        </article>
      </div>
    );
  }

  const incorrectSelections = ingredients.filter(
    (ingredient) =>
      selectedIngredients.includes(ingredient.id) &&
      lastAttemptWrongIds.includes(ingredient.id),
  );
  const customersRemaining = Math.max(
    customersPerDay -
      customerIndex -
      (status === "success" ? 1 : 0),
    0,
  );
  const hasSelectionChangedSinceAttempt =
    selectedIngredients.length !== lastAttemptSelectionIds.length ||
    selectedIngredients.some(
      (ingredient) => !lastAttemptSelectionIds.includes(ingredient),
    );

  return (
    <>
      <section className="witch-game" aria-label="Noidan puoti -peli">
        <ShopScene />

        <div className="customer-request">
          <span className="request-label">ASIAKKAAN PYYNTÖ</span>
          <p>“{currentScenario.request}”</p>
        </div>

        <div className="witch-game-instructions">
          <p>Valitse puodista oikeat loitsuainekset ja anna ne asiakkaalle.</p>
        </div>

        <div className="ingredient-shelf" aria-label="Valitse loitsun ainekset">
          {ingredients.map((ingredient) => {
            const isSelected = selectedIngredients.includes(ingredient.id);
            const isCorrectSpellIngredient =
              currentScenario.correctIngredientIds.includes(ingredient.id);
            const isAnswerHint =
              status === "incorrect" &&
              failedAttempts >= 3 &&
              !isSelected &&
              isCorrectSpellIngredient;
            const showMeaning =
              status === "incorrect" &&
              failedAttempts >= 3 &&
              (isCorrectSpellIngredient ||
                (isSelected && lastAttemptWrongIds.includes(ingredient.id)));
            const meaning = showMeaning
              ? ingredientMeanings[ingredient.id]
              : undefined;
            const resultClass =
              status === "incorrect"
                ? isSelected
                  ? lastAttemptCorrectIds.includes(ingredient.id)
                    ? "is-correct"
                    : lastAttemptWrongIds.includes(ingredient.id)
                      ? "is-wrong"
                      : ""
                  : ""
                : "";

            return (
              <button
                className={`ingredient-option ${
                  isSelected ? "is-selected" : ""
                } ${resultClass} ${
                  isAnswerHint ? "is-answer-hint" : ""
                } ${meaning ? "has-meaning" : ""}`}
                key={ingredient.id}
                type="button"
                onClick={() => toggleIngredient(ingredient.id)}
                aria-pressed={isSelected}
                disabled={
                  status === "success" ||
                  (status === "incorrect" &&
                    lastAttemptCorrectIds.includes(ingredient.id))
                }
              >
                <span className="ingredient-icon">
                  <IngredientIcon ingredient={ingredient} />
                </span>
                <span>{ingredient.name}</span>
                {meaning && (
                  <span className="ingredient-meaning">
                    Merkitys: {meaning}
                  </span>
                )}
                <span className="ingredient-check" aria-hidden="true">
                  {isSelected ? "✓" : "+"}
                </span>
              </button>
            );
          })}
        </div>

        {status === "incorrect" && (
          <div className="witch-game-review" role="status" aria-live="polite">
            <p>
              {incorrectSelections.length > 0
                ? "Väärät valinnat on merkitty punaisella."
                : lastAttemptWrongIds.length > 0
                  ? selectedIngredients.length ===
                    currentScenario.correctIngredientIds.length
                    ? "Valinnat valmiina. Voit yrittää uudelleen."
                    : "Poistit väärät valinnat. Valitse tilalle uudet ainekset."
                  : "Valitse vielä aineksia ja yritä uudelleen."}
            </p>
          </div>
        )}

        {status !== "success" && (
          <div className="witch-game-footer" aria-live="polite">
            {status === "choosing" && (
              <p className="witch-game-feedback">
                {selectedIngredients.length} /{" "}
                {currentScenario.correctIngredientIds.length} ainesta valittu
              </p>
            )}
            {status === "choosing" ? (
              <button
                className="pixel-button"
                type="button"
                onClick={serveCustomer}
                disabled={selectedIngredients.length === 0}
              >
                ANNA ASIAKKAALLE
              </button>
            ) : (
              <button
                className="pixel-button"
                type="button"
                onClick={serveCustomer}
                disabled={
                  selectedIngredients.length !==
                    currentScenario.correctIngredientIds.length ||
                  !hasSelectionChangedSinceAttempt
                }
              >
                YRITÄ UUDELLEEN
              </button>
            )}
          </div>
        )}
      </section>
      {status === "success" && (
        <div
          className="overlay game-success-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="witch-spell-success-title"
        >
          <article className="card-detail game-end-detail">
            <img
              src={sitePath("/img/customers01.png")}
              alt="Kolme noidan puodin asiakasta tiskin ääressä"
            />
            <div className="game-end-copy">
              <h2 id="witch-spell-success-title">Loitsu onnistui</h2>
              <p>Ainekset sopivat asiakkaan pyyntöön.</p>
              <button
                className="pixel-button game-end-restart"
                type="button"
                onClick={nextCustomer}
              >
                {customerIndex === customersPerDay - 1
                  ? "KATSO PÄIVÄN TULOS"
                  : "SEURAAVA ASIAKAS"}
                {customerIndex < customersPerDay - 1 && (
                  <span className="next-customer-remaining">
                    {customersRemaining === 2
                      ? "Kaksi asiakasta jäljellä"
                      : "Yksi asiakas jäljellä"}
                  </span>
                )}
              </button>
            </div>
          </article>
        </div>
      )}
    </>
  );
}

export default WitchShopGamePage;
