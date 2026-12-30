import { useEffect, useRef, useState } from "react";
import AboutPage from "./pages/AboutPage";
import DailyCardPage from "./pages/DailyCardPage";
import HomePage from "./pages/HomePage";
import LenormandPage from "./pages/LenormandPage";
import LenormandPracticePage from "./pages/LenormandPracticePage";
import MarseilleTarotPage from "./pages/MarseilleTarotPage";
import OtherPage from "./pages/OtherPage";
import PracticePage from "./pages/PracticePage";
import TarotSpreadsPage from "./pages/TarotSpreadsPage";
import WitchShopGamePage from "./pages/WitchShopGamePage";
import { sitePath, sitePathname } from "./utils/sitePaths";
import "./styles.css";

export const pageMetadata: Record<
  string,
  { title: string; description: string }
> = {
  "/tarot": {
    title: "Tarot-kortit | Magiapolku",
    description:
      "Tarot-korttien merkitykset oikein- ja nurinpäin. Tutustu myös työ-, rakkaus- ja rahatulkintoihin.",
  },
  "/daily-card": {
    title: "Päivän tarot-kortti | Magiapolku",
    description:
      "Nosta tarot-pakasta päivän kortti ja lue, mitä se tarkoittaa.",
  },
  "/tarot-spreads": {
    title: "Tarotpöydät | Magiapolku",
    description: "Kelttiläinen risti ja muut tarotpöydät selityksineen.",
  },
  "/lenormand": {
    title: "Lenormand | Magiapolku",
    description: "Lenormand-korttien merkitykset ja käyttö.",
  },
  "/marseille-tarot": {
    title: "Marseille-Tarot | Magiapolku",
    description:
      "Marseille-tarotin perusteet. Kortteja luetaan kuin sarjakuvaa.",
  },
};

function App({ initialPath }: { initialPath?: string }) {
  const [tarotMenuOpen, setTarotMenuOpen] = useState(false);
  const [lenormandMenuOpen, setLenormandMenuOpen] = useState(false);
  const tarotMenuRef = useRef<HTMLDetailsElement>(null);
  const lenormandMenuRef = useRef<HTMLDetailsElement>(null);
  const pathname = sitePathname(initialPath ?? window.location.pathname);
  const metadata = pageMetadata[pathname];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        !tarotMenuRef.current?.contains(event.target as Node) &&
        !lenormandMenuRef.current?.contains(event.target as Node)
      ) {
        setTarotMenuOpen(false);
        setLenormandMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    if (!metadata) {
      return;
    }

    document.title = metadata.title;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (description) {
      description.content = metadata.description;
    }

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = new URL(
      pathname === "/" ? "/" : `${pathname}/`,
      "https://magiapolku.net",
    ).href;
  }, [metadata, pathname]);

  function closeTarotMenu() {
    setTarotMenuOpen(false);
    setLenormandMenuOpen(false);
  }

  const isTarotPage = pathname === "/tarot";
  const isMarseilleTarotPage = pathname === "/marseille-tarot";
  const isDailyCardPage = pathname === "/daily-card";
  const isPracticePage = pathname === "/practice";
  const isLenormandPage = pathname === "/lenormand";
  const isLenormandPracticePage = pathname === "/lenormand/practice";
  const isAboutPage = pathname === "/about" || pathname === "/";
  const isOtherPage = pathname === "/muut";
  const isWitchGamePage = pathname === "/witch-game";
  const isTarotSpreadsPage = pathname === "/tarot-spreads";
  const pageTitle = isTarotPage
    ? "Tarot"
    : isMarseilleTarotPage
      ? "Marseille-Tarot"
    : isDailyCardPage
    ? "Päivän kortti"
    : isPracticePage
      ? "Harjoittele tarotia"
      : isLenormandPage || isLenormandPracticePage
        ? "Lenormand"
        : isAboutPage
          ? "Info"
          : isOtherPage
            ? "Muut"
          : isWitchGamePage
            ? "Noidan Puoti"
            : isTarotSpreadsPage
              ? "Tarotpöydät"
        : "Tarot";

  return (
    <main className="app">
      <nav className="main-nav" aria-label="Päänavigaatio">
        <a href={sitePath("/")}>Info</a>
        <div className="nav-menu-group">
          <details
            ref={tarotMenuRef}
            className="nav-dropdown"
            open={tarotMenuOpen}
          >
            <summary
              aria-label="Tarot-alavalikko"
              onClick={(event) => {
                event.preventDefault();
                setLenormandMenuOpen(false);
                setTarotMenuOpen((isOpen) => !isOpen);
              }}
            >
              Tarot
            </summary>

            <div className="dropdown-menu">
              <a href={sitePath("/tarot")} onClick={closeTarotMenu}>
                Kaikki kortit
              </a>
              <a href={sitePath("/tarot#suuri-arkana")} onClick={closeTarotMenu}>
                Suuri Arkana
              </a>
              <a href={sitePath("/tarot#miekat")} onClick={closeTarotMenu}>
                Miekat
              </a>
              <a href={sitePath("/tarot#sauvat")} onClick={closeTarotMenu}>
                Sauvat
              </a>
              <a href={sitePath("/tarot#maljat")} onClick={closeTarotMenu}>
                Maljat
              </a>
              <a href={sitePath("/tarot#pentaakkelit")} onClick={closeTarotMenu}>
                Pentaakkelit
              </a>
              <a href={sitePath("/tarot-spreads")} onClick={closeTarotMenu}>
                Tarotpöydät
              </a>
              <a href={sitePath("/marseille-tarot")} onClick={closeTarotMenu}>
                Marseille-Tarot
              </a>
              <a className="feature-nav-link" href={sitePath("/daily-card")} onClick={closeTarotMenu}>
                Päivän kortti
              </a>
              <a className="feature-nav-link" href={sitePath("/practice")} onClick={closeTarotMenu}>
                Harjoittele
              </a>
            </div>
          </details>
        </div>

        <div className="nav-menu-group">
          <details
            ref={lenormandMenuRef}
            className="nav-dropdown"
            open={lenormandMenuOpen}
          >
            <summary
              aria-label="Lenormand-alavalikko"
              onClick={(event) => {
                event.preventDefault();
                setTarotMenuOpen(false);
                setLenormandMenuOpen((isOpen) => !isOpen);
              }}
            >
              Lenormand
            </summary>
            <div className="dropdown-menu">
              <a href={sitePath("/lenormand")} onClick={closeTarotMenu}>
                Kortit
              </a>
              <a
                className="feature-nav-link"
                href={sitePath("/lenormand/practice")}
                onClick={closeTarotMenu}
              >
                Harjoittele
              </a>
            </div>
          </details>
        </div>
        <a href={sitePath("/muut")}>Muut</a>
      </nav>

      <header id="learn-tarot" className="hero">
        <p className="eyebrow brand-name">Magiapolku</p>
        <p className="brand-tagline">Arvoituksesta oivallukseksi</p>
        <h1 className={isAboutPage ? "visually-hidden" : undefined}>
          {pageTitle}
        </h1>
        {isMarseilleTarotPage && (
          <p className="page-intro marseille-page-intro">
            Marseille-tarot on yksi vanhimmista perinteisistä tarot-pakoista,
            mutta nykyään "perinteisellä" tarotilla tarkoitetaan useimmiten
            1900-luvun alussa julkaistua Rider-Waite-Smith (RWS) -pakkaa, josta
            myös tällä sivustolla eniten puhutaan.
            <br />
            <br />
            Suurin ero Marseille-tarotin ja tarotin välillä on siinä, miten
            pienen arkanan (numerokorttien) kuvitus on toteutettu ja miten se
            vaikuttaa korttien tulkintaan. Suuren arkanan (hahmokorttien)
            kuvitus on hyvin samankaltainen molemmissa pakoissa.
          </p>
        )}
        {isTarotPage && (
          <p className="page-intro">
            Yksittäisten korttien avainsanat siihen hetkeen kun niitä tarvitset.
            Varsinaisessa luennassa kokonaisuus, naapurikortit, kysymys ja oma
            intuitio ratkaisevat, mitä pakka oikeasti sanoo. Mutta myönnä pois
            vaan. Kun pää lyö tyhjää, hyväkin okkultisti tarvitsee lunttilapun.
          </p>
        )}
        {isLenormandPage && (
          <p className="page-intro">
            Lenormand elää yhdistelmistä, ketjuista ja intuitiosta, mutta
            jostain on aloitettava. Muista myös tarkistaa ettei Kettu olekin
            Koira huonolla valaistuksella. Krhm.
          </p>
        )}
        {isWitchGamePage && (
          <p className="page-intro">
            Oho! Mihinkään et varmasti koskenut, mutta humpsahdit silti Noidan
            Puotiin? No ei se mitään, apuasi tarvitaan. Asiakkailla on
            kaikenlaisia pikku haasteita ja sinulla on ehkä taito auttaa...
          </p>
        )}
      </header>

      {isAboutPage ? (
        <AboutPage />
      ) : isOtherPage ? (
        <OtherPage />
      ) : isMarseilleTarotPage ? (
        <MarseilleTarotPage />
      ) : isTarotPage ? (
        <HomePage />
      ) : isDailyCardPage ? (
        <DailyCardPage />
      ) : isPracticePage ? (
        <PracticePage />
      ) : isLenormandPage ? (
        <LenormandPage />
      ) : isLenormandPracticePage ? (
        <LenormandPracticePage />
      ) : isWitchGamePage ? (
        <WitchShopGamePage />
      ) : isTarotSpreadsPage ? (
        <TarotSpreadsPage />
      ) : (
        <HomePage />
      )}
    </main>
  );
}

export default App;
