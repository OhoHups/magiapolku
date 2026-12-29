import { useState } from "react";

const ingredients = [
  { id: "red-candle", name: "Punainen kynttilä", kind: "candle", color: "#c64c58" },
  { id: "blue-candle", name: "Sininen kynttilä", kind: "candle", color: "#4e83d1" },
  { id: "green-candle", name: "Vihreä kynttilä", kind: "candle", color: "#65a66d" },
  { id: "black-candle", name: "Musta kynttilä", kind: "candle", color: "#333044" },
  { id: "sage", name: "Salvia", kind: "herb", color: "#9dbb8c" },
  { id: "cinnamon", name: "Kaneli", kind: "cinnamon", color: "#bc7544" },
  { id: "lavender", name: "Laventeli", kind: "lavender", color: "#aa84c5" },
] as const;

type Ingredient = (typeof ingredients)[number];
type GameStatus = "choosing" | "incorrect" | "success";

function IngredientIcon({ ingredient }: { ingredient: Ingredient }) {
  if (ingredient.kind === "candle") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label="" shapeRendering="crispEdges">
        <rect x="21" y="4" width="6" height="5" fill="#f4cf70" />
        <rect x="18" y="9" width="12" height="7" fill="#ee9b56" />
        <rect x="21" y="16" width="6" height="4" fill="#f4cf70" />
        <rect x="16" y="20" width="16" height="22" fill={ingredient.color} />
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
    <svg
      className="witch-shop-scene"
      viewBox="0 0 800 280"
      role="img"
      aria-label="Pikselitaiteinen noidan puoti, jossa asiakas pyytää apua tiskin äärellä"
      shapeRendering="crispEdges"
    >
      <rect width="800" height="280" fill="#25243d" />
      <rect y="190" width="800" height="90" fill="#34304c" />
      <rect x="35" y="25" width="180" height="115" fill="#15182e" />
      <rect x="45" y="35" width="160" height="95" fill="#4b5479" />
      <rect x="120" y="35" width="10" height="95" fill="#d7a85e" />
      <rect x="45" y="78" width="160" height="9" fill="#d7a85e" />
      <rect x="60" y="48" width="18" height="18" fill="#f0c978" />
      <rect x="155" y="96" width="24" height="24" fill="#d7a85e" />
      <rect x="270" y="40" width="250" height="18" fill="#70517d" />
      <rect x="290" y="58" width="8" height="35" fill="#d7a85e" />
      <rect x="340" y="58" width="8" height="35" fill="#d7a85e" />
      <rect x="400" y="58" width="8" height="35" fill="#d7a85e" />
      <rect x="460" y="58" width="8" height="35" fill="#d7a85e" />
      <rect x="295" y="95" width="28" height="35" fill="#a87955" />
      <rect x="352" y="102" width="26" height="28" fill="#5f826a" />
      <rect x="410" y="90" width="25" height="40" fill="#7965a5" />
      <rect x="468" y="98" width="30" height="32" fill="#ae6b6f" />
      <rect x="0" y="174" width="800" height="20" fill="#bd8251" />
      <rect x="0" y="194" width="800" height="66" fill="#79503f" />
      <rect x="0" y="260" width="800" height="20" fill="#4a3442" />
      <rect x="154" y="137" width="44" height="35" fill="#435b89" />
      <rect x="160" y="119" width="32" height="29" fill="#e4b383" />
      <rect x="151" y="108" width="48" height="20" fill="#4e83d1" />
      <rect x="158" y="99" width="34" height="14" fill="#4e83d1" />
      <rect x="167" y="130" width="6" height="6" fill="#29263b" />
      <rect x="184" y="130" width="6" height="6" fill="#29263b" />
      <rect x="168" y="145" width="14" height="5" fill="#a8565d" />
      <rect x="130" y="160" width="18" height="12" fill="#e4b383" />
      <rect x="203" y="160" width="18" height="12" fill="#e4b383" />
      <rect x="611" y="137" width="46" height="35" fill="#714f83" />
      <rect x="617" y="117" width="34" height="31" fill="#e4b383" />
      <rect x="613" y="102" width="42" height="17" fill="#201c31" />
      <rect x="620" y="86" width="28" height="19" fill="#201c31" />
      <rect x="626" y="73" width="17" height="18" fill="#201c31" />
      <rect x="628" y="126" width="6" height="6" fill="#29263b" />
      <rect x="645" y="126" width="6" height="6" fill="#29263b" />
      <rect x="631" y="141" width="16" height="5" fill="#a8565d" />
      <rect x="589" y="159" width="18" height="13" fill="#e4b383" />
      <rect x="661" y="159" width="18" height="13" fill="#e4b383" />
      <rect x="233" y="151" width="334" height="23" fill="#e0ae69" />
      <rect x="244" y="174" width="312" height="8" fill="#f1ce85" />
    </svg>
  );
}

function WitchShopGamePage() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [status, setStatus] = useState<GameStatus>("choosing");

  function toggleIngredient(id: string) {
    if (status !== "choosing") {
      return;
    }

    setSelectedIngredients((selected) =>
      selected.includes(id)
        ? selected.filter((ingredient) => ingredient !== id)
        : [...selected, id],
    );
  }

  function serveCustomer() {
    const madeCorrectSpell =
      selectedIngredients.length === 2 &&
      selectedIngredients.includes("blue-candle") &&
      selectedIngredients.includes("sage");

    setStatus(madeCorrectSpell ? "success" : "incorrect");
  }

  function resetGame() {
    setSelectedIngredients([]);
    setStatus("choosing");
  }

  return (
    <>
      <p className="witch-game-disclaimer">
        Raakaversio kehiteillä olevasta pelistä
      </p>
      <section className="witch-game" aria-label="Noidan puoti -peli">
        <div className="witch-game-topline">
          <span>NOIDAN PIKKUPUOTI</span>
          <span className="witch-game-level">PÄIVÄ 01 · ASIAKAS 01</span>
        </div>

        <ShopScene />

        <div className="customer-request">
          <span className="request-label">ASIAKKAAN PYYNTÖ</span>
          <p>
            “Anna minulle ainekset loitsukynttilään, joka auttaa minua
            keskittymään opinnoissani.”
          </p>
        </div>

        <div className="witch-game-instructions">
          <h2>Mitä laitat mukaan?</h2>
          <p>Valitse ainekset ja tarjoile asiakkaalle.</p>
        </div>

        <div className="ingredient-shelf" aria-label="Valitse loitsun ainekset">
          {ingredients.map((ingredient) => {
            const isSelected = selectedIngredients.includes(ingredient.id);

            return (
              <button
                className={`ingredient-option ${
                  isSelected ? "is-selected" : ""
                }`}
                key={ingredient.id}
                type="button"
                onClick={() => toggleIngredient(ingredient.id)}
                aria-pressed={isSelected}
                disabled={status !== "choosing"}
              >
                <span className="ingredient-icon">
                  <IngredientIcon ingredient={ingredient} />
                </span>
                <span>{ingredient.name}</span>
                <span className="ingredient-check" aria-hidden="true">
                  {isSelected ? "✓" : "+"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="witch-game-footer" aria-live="polite">
          <p className={`witch-game-feedback ${status}`}>
            {status === "success"
              ? "Loitsu onnistui! Asiakas saa rauhallisen mielen opintoihinsa."
              : status === "incorrect"
                ? "Hups, tämä loitsu ei aivan osunut kohdalleen. Kokeile toista yhdistelmää!"
                : `${selectedIngredients.length} / 2 ainesta valittu`}
          </p>
          {status === "choosing" ? (
            <button
              className="pixel-button"
              type="button"
              onClick={serveCustomer}
              disabled={selectedIngredients.length === 0}
            >
              TARJOILE
            </button>
          ) : (
            <button className="pixel-button" type="button" onClick={resetGame}>
              {status === "success" ? "UUSI ASIAKAS" : "YRITÄ UUDELLEEN"}
            </button>
          )}
        </div>
      </section>
    </>
  );
}

export default WitchShopGamePage;
