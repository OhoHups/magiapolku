import { useEffect, useRef, useState } from "react";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import DailyCardPage from "./pages/DailyCardPage";
import HomePage from "./pages/HomePage";
import ThreeCardReadingPage from "./pages/ThreeCardReadingPage";
import LenormandBasicsPage from "./pages/LenormandBasicsPage";
import LenormandPage from "./pages/LenormandPage";
import LenormandPracticePage from "./pages/LenormandPracticePage";
import MarseilleTarotPage from "./pages/MarseilleTarotPage";
import OtherPage from "./pages/OtherPage";
import PracticePage from "./pages/PracticePage";
import TarotSpreadsPage from "./pages/TarotSpreadsPage";
import WitchShopGamePage from "./pages/WitchShopGamePage";
import { blogPosts } from "./data/blogPosts";
import { sitePath, sitePathname } from "./utils/sitePaths";

const blogPostMetadata = Object.fromEntries(
  blogPosts.map((post) => [
    `/blog/${post.slug}`,
    {
      title: `${post.title} | Magiapolku`,
      description: post.excerpt,
    },
  ]),
);

export const pageMetadata: Record<
  string,
  { title: string; description: string }
> = {
  "/blog": {
    title: "Blogi | Magiapolku",
    description:
      "Kirjoituksia tarotista, Lenormandista ja korttien tulkinnasta.",
  },
  ...blogPostMetadata,
  "/tarot": {
    title: "Tarot-kortit | Magiapolku",
    description:
      "Opi Tarot-korttien merkitykset, mukana myös tarot korttien käänteiset merkitykset. Tutustu myös työ-, rakkaus- ja rahatulkintoihin ja pelaa tarotkorttien harjoituspelejä.",
  },
  "/daily-card": {
    title: "Päivän tarot-kortti | Magiapolku",
    description:
      "Ilmainen tarot ennustus. Nosta tarot-pakasta päivän kortti, mukana myös kortin merkitys.",
  },
  "/kolmen-kortin-nosto": {
    title: "Kolmen kortin tarot-nosto | Magiapolku",
    description:
      "Ilmainen tarot-ennustus kolmella kortilla. Työ-, raha- ja rakkaustulkinta suoraan selaimessasi.",
  },
  "/tarot-spreads": {
    title: "Tarotpöydät | Magiapolku",
    description: "Kelttiläinen risti ja muut tarotpöydät selityksineen sekä vinkkejä niiden käyttöön",
  },
  "/lenormand": {
    title: "Lenormand | Magiapolku",
    description: "Opi Lenormand korttien käytön perusteet ilmaiseksi. Mukana myös Lenormand-korttien merkitykset ja käyttö.",
  },
  "/lenormand/practice": {
    title: "Harjoittele Lenormandia | Magiapolku",
    description: "Pelaa selaimellasi tätä peliä ja harjoittele Lenormand-korttien tunnistamista ja merkityksiä.",
  },
  "/practice": {
    title: "Harjoittele tarotia | Magiapolku",
    description: "Harjoittele tarot-korttien tunnistamista ja merkityksiä pelaalamalla peiä selaimessasi.",
  },
  "/muut": {
    title: "Muut | Magiapolku",
    description: "Lisää Magiapolun sivuja ja harjoituksia.",
  },
  "/witch-game": {
    title: "Noidan Puoti | Magiapolku",
    description: "Harjoittele loitsupullojen valmistamista Noidan Puoti -pelissä.",
  },
  "/lenormand-perusteet": {
    title: "Lenormand perusteet | Magiapolku",
    description:
      "Opettele Lenormandin 36 kortin avainsanat, korttiyhdistelmät ja kolmen kortin tulkinnat.",
  },
  "/marseille-tarot": {
    title: "Marseille-Tarot | Magiapolku",
    description:
      "Opettelle Marseille-tarotin perusteet sekä miten kortit eroavat perinteisistä tarotkorteista.",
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
  const isBlogPage = pathname === "/blog" || pathname.startsWith("/blog/");
  const blogPost = blogPosts.find((post) => pathname === `/blog/${post.slug}`);
  const isMarseilleTarotPage = pathname === "/marseille-tarot";
  const isDailyCardPage = pathname === "/daily-card";
  const isThreeCardReadingPage = pathname === "/kolmen-kortin-nosto";
  const isPracticePage = pathname === "/practice";
  const isLenormandBasicsPage = pathname === "/lenormand-perusteet";
  const isLenormandPage = pathname === "/lenormand";
  const isLenormandPracticePage = pathname === "/lenormand/practice";
  const isAboutPage = pathname === "/about" || pathname === "/";
  const isOtherPage = pathname === "/muut";
  const isWitchGamePage = pathname === "/witch-game";
  const isTarotSpreadsPage = pathname === "/tarot-spreads";
  const pageTitle = blogPost?.title ?? (isBlogPage ? "Blogi" : isTarotPage
    ? "Tarot"
    : isMarseilleTarotPage
      ? "Marseille-Tarot"
    : isDailyCardPage
    ? "Päivän kortti"
    : isThreeCardReadingPage
      ? "Kolmen kortin nosto"
    : isPracticePage
      ? "Harjoittele tarotia"
      : isLenormandBasicsPage
        ? "Lenormand perusteet"
      : isLenormandPage || isLenormandPracticePage
        ? "Lenormand"
        : isAboutPage
          ? "Magiapolku"
          : isOtherPage
            ? "Muut"
          : isWitchGamePage
            ? "Noidan Puoti"
            : isTarotSpreadsPage
              ? "Tarotpöydät"
        : "Tarot");

  return (
    <main className="app">
      <nav className="main-nav" aria-label="Päänavigaatio">
        <a href={sitePath("/")}>Info</a>
        <a href={sitePath("/blog")}>Blogi</a>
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
              <a
                className="feature-nav-link"
                href={sitePath("/kolmen-kortin-nosto")}
                onClick={closeTarotMenu}
              >
                Kolmen kortin nosto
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
                <a
                  href={sitePath("/lenormand-perusteet")}
                  onClick={closeTarotMenu}
                >
                  Lenormand perusteet
                </a>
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
        <h1>{pageTitle}</h1>
        {isAboutPage && (
          <p className="page-intro">
            Magiapolku on kokoelma Tarot, Lenormand ja muuta noituuteen liittyvää
            sisältöä. Mukana on pelillistettyjä harjoituksia, jotka tehostavat
            oppimista sekä tietysti mahdollisuus nostaa päivän kortti tai vaikka
            kolme. Magiapolun sisältö kasvaa oppimiseni ja kiinnostukseni
            tahtiin. Toivottavasti onnistun yllättämään sinut iloisesti ja tulet
            toistekin.
          </p>
        )}
        {isMarseilleTarotPage && (
          <p className="page-intro">
            Suurin ero Marseille-tarotin ja tarotin välillä on siinä, miten
            pienen arkanan (numerokorttien) kuvitus on toteutettu ja miten se
            vaikuttaa korttien tulkintaan. Suuren arkanan (hahmokorttien)
            kuvitus on hyvin samankaltainen molemmissa pakoissa.
          </p>
        )}
        {isLenormandBasicsPage && (
          <p className="page-intro">
            Siinä missä moni kutsuu tarot-kortteja itsetutkiskelun välineeksi,
            Lenormand on nimenomaan ennustuspakka. Lenormand-korteilla on oma,
            yksinkertainen tulkintajärjestelmänsä. Jos tarot tuntuu hankalalta
            oppia, kokeile Lenormandia.
          </p>
        )}
        {isDailyCardPage && (
          <p className="page-intro">
            Nosta tarot-pakasta satunnainen kortti kertomaan, mitä päivä tuo
            tullessaan. Jos mielessäsi on tietty kysymys, keskity siihen korttia
            nostaessasi.
          </p>
        )}
        {isThreeCardReadingPage && (
          <p className="page-intro">
            Keskity kysymykseen, johon haluat vastauksen. Kohtalo nostaa sinulle
            kolme korttia ja kertoo niiden merkityksen. Korteissa näkyy
            menneisyys, nykyhetki ja mahdollinen tulevaisuus, johon voi vielä
            vaikuttaa.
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

      {isBlogPage ? (
        <BlogPage post={blogPost} />
      ) : isAboutPage ? (
        <AboutPage />
      ) : isOtherPage ? (
        <OtherPage />
      ) : isMarseilleTarotPage ? (
        <MarseilleTarotPage />
      ) : isTarotPage ? (
        <HomePage />
      ) : isDailyCardPage ? (
        <DailyCardPage />
      ) : isThreeCardReadingPage ? (
        <ThreeCardReadingPage />
      ) : isPracticePage ? (
        <PracticePage />
      ) : isLenormandBasicsPage ? (
        <LenormandBasicsPage />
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
