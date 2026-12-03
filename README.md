
# Kotova One

Siivousalan päivittäisen työnjohdon ja sijaisjärjestelyjen
minidemo, joka on toteutettu Kotova Oy:n Software Developer
Trainee -rekrytoinnin ennakkotehtävänä.

## Kokeile sovellusta

- [Julkinen minidemo](https://veronica250-bot.github.io/kotova-one/)
- [Lähdekoodi](https://github.com/Veronica250-bot/kotova-one)

Demo ei vaadi kirjautumista. Kaikki henkilötiedot,
asiakaskohteet ja työvuorot ovat kuvitteellisia.

## Ratkaistava ongelma

Äkilliset sairauspoissaolot aiheuttavat siivousalalla
muutoksia työvuoroihin ja asiakaskäynteihin.
Sopivan sijaisen löytäminen voi vaatia useita
puheluita ja manuaalista selvitystyötä.

Kotova One kokoaa poissaolot, vapautuneet asiakaskäynnit
ja työntekijöiden saatavuuden yhteen käyttöliittymään.
Työntekijät voivat varata itselleen soveltuvia käyntejä.

Ratkaisun tavoitteena on vähentää manuaalista työtä,
nopeuttaa sijaisjärjestelyjä ja tukea palvelun jatkuvuutta.

## Toteutetut ominaisuudet

### Palveluvastaavan näkymä

- Päivittäinen tilannekuva ja tunnusluvut
- Poissaolojen seuranta
- Vapautuneiden asiakaskäyntien julkaiseminen
- Varaamattoman käynnin julkaisun peruuttaminen
- Dynaaminen työkalenteri ja suodatus
- Työntekijähakemisto
- Osaamisen ja saatavuuden tarkastelu

### Työntekijän näkymä

- Omien asiakaskäyntien tarkastelu
- Poissaoloilmoituksen tekeminen
- Avoimien asiakaskäyntien tarkastelu ja varaaminen
- Automaattiset soveltuvuustarkistukset
- Oman profiilin ja osaamistietojen tarkastelu
- Saatavuuden muokkaaminen

## Demon kokeileminen

Demon kiinteä aloitusajankohta on 30.11.2026 klo 07.30.

Käyttäjää voi vaihtaa käyttöliittymässä ilman
erillistä kirjautumista.

| Käyttäjä | Rooli |
| --- | --- |
| Sari Nieminen | Palveluvastaava |
| Anna Virtanen | Työntekijä |
| Tiina Rantanen | Työntekijä |

### Pääasiallinen työnkulku

1. Palauta demo alkutilaan.
2. Vaihda käyttäjäksi Anna Virtanen.
3. Ilmoita sairauspoissaolosta kuluvalle demopäivälle.
4. Vaihda käyttäjäksi Sari Nieminen.
5. Tarkastele vapautuneita asiakaskäyntejä.
6. Julkaise käynnit työntekijöille.
7. Vaihda käyttäjäksi Tiina Rantanen.
8. Varaa soveltuva asiakaskäynti.
9. Tarkista päivittynyt tilannekuva ja työkalenteri
   palveluvastaavan näkymässä.

### Poikkeustilanteen kokeileminen

Tiina voi tarkastella myös käyntiä Koti 003,
joka sijoittuu hänen työaikansa ja saatavuutensa
ulkopuolelle.

Sovellus estää virheellisen varauksen ja kertoo
käyttäjälle varauksen estämisen syyt.

Varauslogiikassa huomioidaan:

- Työvuorot ja saatavuus
- Poissaolot ja lomat
- Vaadittu osaaminen
- Kohteen perehdytys ja avaimet
- Päällekkäiset asiakaskäynnit
- Siirtymäaika eri alueiden välillä
- Käynnin varaustilanne

Demo voidaan palauttaa alkutilaan käyttöliittymän
palautuspainikkeella.

## Teknologiat

- React
- TypeScript
- Vite
- CSS
- Lucide React
- Inter
- React Context API
- LocalStorage
- ESLint
- Git ja GitHub
- GitHub Actions ja GitHub Pages

## Sovelluksen rakenne

```text
src/
├── components/     # Uudelleenkäytettävät komponentit
├── context/        # Yhteinen tila ja toimintalogiikka
├── data/           # Kuvitteellinen testidata
├── layouts/        # Käyttäjäroolien käyttöliittymärakenne
├── pages/          # Sovelluksen kuusi näkymää
├── styles/         # Tyylit ja design tokenit
├── types/          # TypeScript-tietomallit
├── utils/          # Varaus- ja soveltuvuuslogiikka
├── App.tsx
└── main.tsx
```

Sovelluksen yhteistä tilaa hallitaan React Context API:n
avulla. Käyttäjäroolien tekemät muutokset päivittyvät
saman sovelluksen näkymien välillä.

LocalStorage säilyttää demossa tehdyt muutokset
selaimen paikallisessa tallennustilassa.

## Asennus ja käynnistäminen

### Vaatimukset

- Node.js 22.12 tai uudempi yhteensopiva versio
- npm
- Git

### Asennus

```bash
git clone https://github.com/Veronica250-bot/kotova-one.git
cd kotova-one
npm ci
```

### Kehitysympäristön käynnistäminen

```bash
npm run dev
```

Avaa selaimessa:

http://localhost:5173/kotova-one/

### Tuotantoversion muodostaminen

```bash
npm run build
```

### Tuotantoversion paikallinen esikatselu

```bash
npm run preview
```

### Koodin tarkistaminen

```bash
npm run lint
```

## Testaus

Sovellusta testattiin manuaalisesti paikallisessa
kehitysympäristössä ja julkisessa GitHub Pages -versiossa.

| Testattava toiminto | Tulos |
| --- | --- |
| Poissaoloilmoitus | Hyväksytty |
| Asiakaskäyntien julkaiseminen | Hyväksytty |
| Soveltuvan käynnin varaaminen | Hyväksytty |
| Virheellisen varauksen estäminen | Hyväksytty |
| Työkalenterin päivittyminen | Hyväksytty |
| Haku ja suodatus | Hyväksytty |
| Saatavuuden muuttaminen | Hyväksytty |
| Virheellisen saatavuuden estäminen | Hyväksytty |
| Tietojen säilyminen selaimessa | Hyväksytty |
| Demon palauttaminen alkutilaan | Hyväksytty |
| Mobiiliresponsiivisuus | Hyväksytty |
| Julkisen version toiminnallisuus | Hyväksytty |

Tekniset tarkistukset:

- Production build: onnistunut
- ESLint: ei virheitä
- GitHub Pages -julkaisu: onnistunut

Testaus on toteutettu manuaalisesti.
Tuotantoympäristön kuormitus-, tietoturva- ja
automaatiotestausta ei ole toteutettu.

## Julkaisu

Sovellus julkaistaan GitHub Pagesissa.

GitHub Actions automatisoi riippuvuuksien asennuksen,
ESLint-tarkistuksen, tuotantoversion muodostamisen
ja julkaisun main-haaran päivitysten yhteydessä.

## Suunnitteluprosessi ja tekoälyn hyödyntäminen

Projektin suunnittelussa hyödynnettiin Double Diamond
-mallia sekä omaa käytännön työkokemustani siivousalalta
ja palveluvastaavan tehtävistä.

Käyttöliittymän prototypoinnissa hyödynsin Google Stitchiä.

Generatiivista tekoälyä hyödynnettiin merkittävästi
teknisen toteutuksen suunnittelussa, koodin
generoinnissa ja virheiden selvittämisessä.

Oma vastuuni painottui ongelman määrittelyyn,
käyttäjätarpeiden tunnistamiseen, toiminnallisiin
vaatimuksiin, käyttöliittymän suunnitteluun,
ratkaisujen arviointiin, testaukseen ja julkaisemiseen.

Projekti toimi samalla käytännön oppimisprosessina
Reactin ja TypeScriptin parissa.

## Rajaukset ja jatkokehitys

Kotova One on toiminnallinen minidemo,
ei tuotantovalmis järjestelmä.

Mahdollisia jatkokehityskohteita ovat:

- Käyttäjätunnistus ja käyttöoikeuksien hallinta
- Palvelin ja tietokanta
- Reaaliaikainen tiedonsiirto käyttäjien välillä
- Samanaikaisten varausten hallinta
- Ilmoitukset työntekijöille
- Todellisiin reitteihin perustuvat siirtymäajat
- Työvuorosuunnittelun järjestelmäintegraatiot
- Asiakkaan oma käyttöliittymä
- Kustannus- ja kannattavuusseuranta
- Automaattinen testaus

Ratkaisun todellisia liiketoimintavaikutuksia ei ole
mitattu tuotantoympäristössä.

## Tekijä

Veronika Kuzmin

Tietojenkäsittelyn tradenomi (AMK)
Haaga-Helia ammattikorkeakoulu

Joulukuu 2026
