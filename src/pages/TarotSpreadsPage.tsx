import { sitePath } from "../utils/sitePaths";

type SpreadPosition = {
  number: number;
  title: string;
  meaning: string;
  row?: number;
  column?: number;
};

type SpreadImage = {
  src: string;
  alt: string;
};

type TarotSpread = {
  id: string;
  title: string;
  cardCount: number;
  introduction: string;
  guidance: string;
  positions: SpreadPosition[];
  layout: "single" | "three" | "celtic" | "planetary";
  image?: SpreadImage;
};

const spreads: TarotSpread[] = [
  {
    id: "one-card",
    title: "Yhden kortin pöytä",
    cardCount: 1,
    introduction:
      "Yksinkertainen tapa pysähtyä yhden kysymyksen, päivän teeman tai oman ajatuksen äärelle.",
    guidance:
      "Muotoile kysymys avoimeksi ja nosta yksi kortti. Pohdi ensin, mitä huomaat kuvassa ja miten merkitys liittyy omaan tilanteeseesi. Jos tilanne jää epäselväksi, voit nostaa uusia kortteja vastauksena kortista nouseviin kysymyksiisi. ",
    image: {
      src: "/img/one-card.png",
      alt: "Yhden kortin pöytä, pöydällä on yksi kortti.",
    },
    layout: "single",
    positions: [
      {
        number: 1,
        title: "Ydinviesti",
        meaning: "Mikä teema, mahdollisuus tai näkökulma on nyt hyvä huomata?",
      },
    ],
  },
  {
    id: "three-card",
    title: "Mennyt – nykyhetki – tuleva",
    cardCount: 3,
    introduction:
      "Suosittu pöytä tilanteen kehityksen tarkasteluun. Tulevaisuuden kortti kuvaa nykyisillä tiedoilla näkyvää mahdollista suuntaa, ei muuttumatonta kohtaloa.",
    guidance:
      "Nosta kolme korttia vasemmalta oikealle. Tarkastele ensin jokaista paikkaa erikseen ja sitten sitä, miten kortit muodostavat tarinan. Tarvittaessa voit nostaa lisäkortteja tarkentamaan korttien viestiä.",
    image: {
      src: "/img/past-present-future.png",
      alt: "Kolmen kortin asettelu: menneisyys, nykyhetki ja tulevaisuus",
    },
    layout: "three",
    positions: [
      {
        number: 1,
        title: "Mennyt",
        meaning: "Asia, joka vaikuttaa menneisyyden kautta nykyhetkeen.",
      },
      {
        number: 2,
        title: "Nykyhetki",
        meaning: "Nykyhetki ja siinä huomiota vaativa asia.",
      },
      {
        number: 3,
        title: "Tulevaisuus",
        meaning: "Tulevaisuus, jota kohti nykyisillä toimilla ollaan matkalla.",
      },
    ],
  },
  {
    id: "celtic-cross",
    title: "Kelttiläinen risti",
    cardCount: 10,
    introduction:
      "Perinteinen pöytä laajemman tilannekuvan muodostamiseen. Paikkojen merkitykset vaihtelevat hieman perinteestä toiseen; tässä on yksi yleinen tulkintatapa.",
    guidance:
      "Aseta ensin kuusi korttia ristin muotoon ja loput neljä oikealle pystysuoraksi riviksi. Etene rauhassa: kymmenen kortin pöydässä kokonaisuus ja korttien väliset suhteet ovat yksittäisiä avainsanoja tärkeämpiä. Onko pöydässä paljon tietyn tyyppisiä kortteja, hoviväkeä tai vaikka kuppeja - mitä se tarkoittaa?",
    image: {
      src: "/img/celtic-cross.png",
      alt: "Kelttiläisen ristin kymmenen korttipaikkaa ja niiden merkitykset",
    },
    layout: "celtic",
    positions: [
      {
        number: 1,
        title: "Nykyhetki",
        meaning: "Kysymyksen ydin ja tämänhetkinen tilanne.",
        row: 2,
        column: 2,
      },
      {
        number: 2,
        title: "Haasteet ja esteet",
        meaning: "Mikä risteää tilanteen kanssa tai tekee siitä haastavan?",
        row: 2,
        column: 2,
      },
      {
        number: 3,
        title: "Menneisyys",
        meaning: "Menneet tapahtumat, jotka vaikuttavat tilanteeseen.",
        row: 3,
        column: 2,
      },
      {
        number: 4,
        title: "Lähitulevaisuus",
        meaning: "Mitä tapahtuu seuraavaksi jos et tee muutoksia?",
        row: 2,
        column: 1,
      },
      {
        number: 5,
        title: "Mitä jo tiedostat",
        meaning: "Minkä vaikutuksen olet jo ymmärtänyt ja tiedät?",
        row: 1,
        column: 2,
      },
      {
        number: 6,
        title: "Mitä et vielä tiedosta",
        meaning: "Mitä on vaikea myöntää, tunnistaa tai huomata?",
        row: 2,
        column: 3,
      },
      {
        number: 7,
        title: "Neuvo",
        meaning: "Mikä näkökulma tai toimintatapa voisi auttaa?",
        row: 4,
        column: 4,
      },
      {
        number: 8,
        title: "Ulkopuoliset vaikutukset",
        meaning: "Miten muut ihmiset tai olosuhteet vaikuttavat tilanteeseen?",
        row: 3,
        column: 4,
      },
      {
        number: 9,
        title: "Toiveet / uhkat",
        meaning: "Mitä pelkää tai toivot - nämä voivat joskus olla sama asia!",
        row: 2,
        column: 4,
      },
      {
        number: 10,
        title: "Lopputulos",
        meaning: "Koko pöytä tiivistyy tähän korttiin. Jos lopputulos ei miellytä, mieti mitä voit tehdä toisin.",
        row: 1,
        column: 4,
      },
    ],
  },
  {
    id: "planetary-table",
    title: "Planetaarinen pöytä",
    cardCount: 7,
    introduction:
      "Seitsemän kortin pöytä tarkastelee kysymystä elämän eri osa-alueiden ja planeettojen symboliikan kautta.",
    guidance:
      "Aseta seitsemän korttia ympyrään kuvan numeroiden mukaisesti. Tarkastele jokaista korttia sille nimetyn planeetan ja elämänalueen kautta.",
    image: {
      src: "/img/planetary%20table.png",
      alt: "Seitsemän kortin planeettapöytä, jossa kortit on aseteltu ympyrään",
    },
    layout: "planetary",
    positions: [
      { number: 1, title: "Kuu", meaning: "Koti ja ympäristö." },
      { number: 2, title: "Merkurius", meaning: "Työ ja ura." },
      { number: 3, title: "Venus", meaning: "Ihmissuhteet ja rakkaus." },
      { number: 4, title: "Aurinko", meaning: "Menestys ja saavutukset." },
      { number: 5, title: "Mars", meaning: "Haasteet ja taistelut." },
      { number: 6, title: "Jupiter", meaning: "Kasvu ja onnistuminen." },
      { number: 7, title: "Saturnus", meaning: "Rajoitukset ja vaikeudet." },
    ],
  },
];

const spreadsByCardCount = [...spreads].sort(
  (first, second) => first.cardCount - second.cardCount,
);

function SpreadLayout({ spread }: { spread: TarotSpread }) {
  return (
    <div
      className={`spread-layout ${spread.layout}`}
      aria-label={`${spread.title}, ${spread.cardCount} kortin asettelu`}
    >
      {spread.positions.map((position) => (
        <div
          className={`spread-position ${
            position.number === 2 && spread.layout === "celtic"
              ? "is-crossing"
              : ""
          }`}
          key={position.number}
          style={
            spread.layout === "celtic"
              ? {
                  gridRow: position.row,
                  gridColumn: position.column,
                }
              : undefined
          }
        >
          <span className="spread-card-number">{position.number}</span>
          <span className="spread-card-label">{position.title}</span>
        </div>
      ))}
    </div>
  );
}

function SpreadIllustration({ spread }: { spread: TarotSpread }) {
  if (!spread.image) {
    return <SpreadLayout spread={spread} />;
  }

  return (
    <figure className={`spread-illustration ${spread.layout}`}>
      <img src={sitePath(spread.image.src)} alt={spread.image.alt} />
    </figure>
  );
}

function TarotSpreadsPage() {
  return (
    <article className="about-page spreads-page">
      <header className="about-intro-copy">
        <h2>Tarotpöydät käytännössä</h2>
        <p className="about-lead">
          Tarotpöytiä, eli tapoja levittää kortit pöydälle, on paljon. Tässä on esiteltynä muutama klassinen tapa, joilla voit harjoitella tulkintaa. Kun taitoa karttuu, alat varmasti tehdä omia pöytiäsi ja se on suositeltavaakin.
          Valitse pöytä kysymyksen laajuuden mukaan: yksi kortti antaa
          aloituspisteen, laajempi pöytä auttaa tarkastelemaan useita
          näkökulmia.
        </p>
      </header>

      <nav className="spread-quick-links" aria-label="Tarotpöytien pikalinkit">
        <span className="eyebrow">Siirry pöytään</span>
        <ul>
          {spreadsByCardCount.map((spread) => (
            <li key={spread.id}>
              <a href={`#${spread.id}`}>{spread.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      {spreadsByCardCount.map((spread) => (
        <section className="spread-guide" id={spread.id} key={spread.id}>
          <div className="spread-guide-heading">
            <div>
              <p className="eyebrow">{spread.cardCount} korttia</p>
              <h2>{spread.title}</h2>
            </div>
            <p className="spread-description">{spread.introduction}</p>
          </div>

          <SpreadIllustration spread={spread} />

          <p className="spread-guidance">{spread.guidance}</p>

          <ol className="spread-position-list">
            {spread.positions.map((position) => (
              <li key={position.number}>
                <span className="spread-list-number">{position.number}</span>
                <div>
                  <h3>{position.title}</h3>
                  <p>{position.meaning}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <p className="spread-note">
        Korttien tulkinta on aina sidoksissa kysymykseen ja ympäröiviin
        kortteihin. Käytä pöytien paikkoja tukena, älä sääntökirjana.
      </p>
    </article>
  );
}

export default TarotSpreadsPage;
