type SpreadPosition = {
  number: number;
  title: string;
  meaning: string;
  row?: number;
  column?: number;
};

type TarotSpread = {
  id: string;
  title: string;
  cardCount: number;
  introduction: string;
  guidance: string;
  positions: SpreadPosition[];
  layout: "single" | "three" | "celtic";
};

const spreads: TarotSpread[] = [
  {
    id: "one-card",
    title: "Yhden kortin pöytä",
    cardCount: 1,
    introduction:
      "Yksinkertainen tapa pysähtyä yhden kysymyksen, päivän teeman tai oman ajatuksen äärelle.",
    guidance:
      "Muotoile kysymys avoimeksi ja nosta yksi kortti. Pohdi ensin, mitä huomaat kuvassa ja miten merkitys liittyy omaan tilanteeseesi.",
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
      "Nosta kolme korttia vasemmalta oikealle. Tarkastele ensin jokaista paikkaa erikseen ja sitten sitä, miten kortit muodostavat yhteisen tarinan.",
    layout: "three",
    positions: [
      {
        number: 1,
        title: "Mennyt",
        meaning: "Mikä aiempi tapahtuma tai kokemus vaikuttaa tilanteeseen?",
      },
      {
        number: 2,
        title: "Nykyhetki",
        meaning: "Missä tilanteessa olet nyt ja mikä kaipaa huomiota?",
      },
      {
        number: 3,
        title: "Mahdollinen suunta",
        meaning: "Mihin tilanne voi kehittyä, jos nykyinen suunta jatkuu?",
      },
    ],
  },
  {
    id: "celtic-cross",
    title: "Kelttiläinen risti",
    cardCount: 10,
    introduction:
      "Laajempi pöytä monipuolisen tilanteen tutkimiseen. Paikkojen merkitykset vaihtelevat hieman perinteestä toiseen; tässä on yksi yleinen tulkintatapa.",
    guidance:
      "Aseta ensin kuusi korttia ristin muotoon ja loput neljä oikealle pystysuoraksi riviksi. Etene rauhassa: kymmenen kortin pöydässä kokonaisuus ja korttien väliset suhteet ovat yksittäisiä avainsanoja tärkeämpiä.",
    layout: "celtic",
    positions: [
      {
        number: 1,
        title: "Tilanne",
        meaning: "Kysymyksen ydin ja tämänhetkinen tilanne.",
        row: 2,
        column: 2,
      },
      {
        number: 2,
        title: "Haaste",
        meaning: "Mikä risteää tilanteen kanssa tai tekee siitä haastavan?",
        row: 2,
        column: 2,
      },
      {
        number: 3,
        title: "Perusta",
        meaning: "Tilanteen taustalla vaikuttava pohja tai syvempi syy.",
        row: 3,
        column: 2,
      },
      {
        number: 4,
        title: "Lähimenneisyys",
        meaning: "Äskettäin vaikuttanut tapahtuma tai vaihe.",
        row: 2,
        column: 1,
      },
      {
        number: 5,
        title: "Tietoinen tavoite",
        meaning: "Mitä tavoittelet tai pidät tällä hetkellä mielessäsi?",
        row: 1,
        column: 2,
      },
      {
        number: 6,
        title: "Lähitulevaisuus",
        meaning: "Mikä voi olla seuraava kehitysvaihe nykyisellä suunnalla?",
        row: 2,
        column: 3,
      },
      {
        number: 7,
        title: "Oma näkökulma",
        meaning: "Miten itse suhtaudut tilanteeseen ja toimit siinä?",
        row: 4,
        column: 4,
      },
      {
        number: 8,
        title: "Ympäristö",
        meaning: "Miten muut ihmiset tai olosuhteet vaikuttavat tilanteeseen?",
        row: 3,
        column: 4,
      },
      {
        number: 9,
        title: "Toiveet ja pelot",
        meaning: "Mitä toivot tai pelkäät tilanteen suhteen?",
        row: 2,
        column: 4,
      },
      {
        number: 10,
        title: "Mahdollinen lopputulos",
        meaning: "Mihin tilanne voi johtaa, jos nykyinen suunta jatkuu?",
        row: 1,
        column: 4,
      },
    ],
  },
];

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

function TarotSpreadsPage() {
  return (
    <main className="spreads-page">
      <p className="spreads-intro">
        Tarotpöytä eli levitys kertoo, mitä kukin nostettu kortti käsittelee.
        Valitse pöytä kysymyksen laajuuden mukaan: yksi kortti antaa
        aloituspisteen, laajempi pöytä auttaa tarkastelemaan useita näkökulmia.
      </p>

      {spreads.map((spread) => (
        <article className="spread-guide" id={spread.id} key={spread.id}>
          <div className="spread-guide-heading">
            <div>
              <p className="eyebrow">{spread.cardCount} korttia</p>
              <h2>{spread.title}</h2>
            </div>
            <p className="spread-description">{spread.introduction}</p>
          </div>

          <SpreadLayout spread={spread} />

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
        </article>
      ))}

      <p className="spread-note">
        Korttien tulkinta on aina sidoksissa kysymykseen ja ympäröiviin
        kortteihin. Käytä pöytien paikkoja tukena, älä sääntökirjana.
      </p>
    </main>
  );
}

export default TarotSpreadsPage;
