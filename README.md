# RSS-news-list (Open Data)
A carefully curated list of news sources that provide [RSS](https://en.wikipedia.org/wiki/RSS) news feeds.

> Currently the list contains **664** feed URLs from **239** distinct news sources in **28** countries, and **you can help** to add even more!

**Contents:** [Growth](#growth) · [Data URLs](#data-urls) · [Data properties](#data-properties) · [Contribute](#contribute) · [News list](#news-list)

## Growth
Number of feed URLs in the list over time:

```mermaid
xychart-beta
    x-axis ["2019-04-11", "2019-07-29", "2026-10-12", "2026-10-21", "2026-10-24", "2026-11-08", "2026-11-28"]
    y-axis "Feeds" 0 --> 800
    line [376, 457, 458, 517, 519, 519, 664]
```

## Data URLs
Download the full list in your preferred format, straight from your browser or any other project:

| Format | URL |
|--------|-----|
| JSON | [news_list.json](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.json) |
| XML | [news_list.xml](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.xml) |
| CSV | [news_list.csv](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.csv) |
| YML | [news_list.yml](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.yml) |

## Data properties
Every entry in the list has the following properties:

| Property | Description | Example |
|----------|-------------|---------|
| `URL` | URL of the RSS feed | `http://feeds.bbci.co.uk/news/rss.xml` |
| `src_name_short` | Short name of the source (if available, otherwise same as long) | `BBC` |
| `src_name_long` | Long name of the source | `British Broadcasting Corporation` |
| `name` | Name of the RSS feed | `Top Stories` |
| `src_country` | [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) country code | `GBR` |
| `date_added` | Date the feed was added to the list (`YYYY-MM-DD`) | `2019-04-11` |

## Contribute
Contributions (adding, updating & deleting news sources) are welcome as pull requests.

- Only pull requests that change `data/root.json` will be considered.
- Please state where your information comes from, so it can be validated.
- Give every new entry a `date_added` property with the date of your pull request (`YYYY-MM-DD`).

Thank you!

## News list
Feeds are grouped by country, then by source. Click a source to expand its feeds.

| Country | Sources | Feeds |
|---------|--------:|------:|
| [🇦🇺 Australia (AUS)](#-australia-aus) | 1 | 13 |
| [🇦🇹 Austria (AUT)](#-austria-aut) | 6 | 12 |
| [🇧🇪 Belgium (BEL)](#-belgium-bel) | 9 | 10 |
| [🇨🇦 Canada (CAN)](#-canada-can) | 2 | 10 |
| [🇨🇿 Czechia (CZE)](#-czechia-cze) | 12 | 12 |
| [🇩🇰 Denmark (DNK)](#-denmark-dnk) | 8 | 12 |
| [🇫🇮 Finland (FIN)](#-finland-fin) | 9 | 12 |
| [🇫🇷 France (FRA)](#-france-fra) | 10 | 46 |
| [🇩🇪 Germany (DEU)](#-germany-deu) | 10 | 54 |
| [🇭🇺 Hungary (HUN)](#-hungary-hun) | 12 | 12 |
| [🇮🇳 India (IND)](#-india-ind) | 1 | 19 |
| [🇮🇪 Ireland (IRL)](#-ireland-irl) | 4 | 11 |
| [🇮🇹 Italy (ITA)](#-italy-ita) | 3 | 16 |
| [🇯🇵 Japan (JPN)](#-japan-jpn) | 9 | 12 |
| [🇳🇱 Netherlands (NLD)](#-netherlands-nld) | 7 | 19 |
| [🇳🇴 Norway (NOR)](#-norway-nor) | 9 | 12 |
| [🇵🇱 Poland (POL)](#-poland-pol) | 10 | 12 |
| [🇵🇹 Portugal (PRT)](#-portugal-prt) | 11 | 11 |
| [🇶🇦 Qatar (QAT)](#-qatar-qat) | 8 | 13 |
| [🇷🇴 Romania (ROU)](#-romania-rou) | 12 | 12 |
| [🇷🇸 Serbia (SRB)](#-serbia-srb) | 10 | 10 |
| [🇸🇬 Singapore (SGP)](#-singapore-sgp) | 6 | 13 |
| [🇪🇸 Spain (ESP)](#-spain-esp) | 6 | 25 |
| [🇸🇪 Sweden (SWE)](#-sweden-swe) | 9 | 12 |
| [🇨🇭 Switzerland (CHE)](#-switzerland-che) | 3 | 11 |
| [🇺🇦 Ukraine (UKR)](#-ukraine-ukr) | 9 | 11 |
| [🇬🇧 United Kingdom (GBR)](#-united-kingdom-gbr) | 8 | 113 |
| [🇺🇸 United States (USA)](#-united-states-usa) | 36 | 139 |

### 🇦🇺 Australia (AUS)

<details>
<summary><b>SMH</b> · Sydney Morning Herald (13 feeds)</summary>

| Feed | URL |
|------|-----|
| Latest News | https://www.smh.com.au/rss/feed.xml |
| Federal Politics | https://www.smh.com.au/rss/politics/federal.xml |
| NSW News | https://www.smh.com.au/rss/national/nsw.xml |
| World | https://www.smh.com.au/rss/world.xml |
| National | https://www.smh.com.au/rss/national.xml |
| Business | https://www.smh.com.au/rss/business.xml |
| Technology | https://www.smh.com.au/rss/technology.xml |
| Environment | https://www.smh.com.au/rss/environment.xml |
| Lifestyle | https://www.smh.com.au/rss/lifestyle.xml |
| Sport | https://www.smh.com.au/rss/sport.xml |
| Rugby League | https://www.smh.com.au/rss/sport/nrl.xml |
| Rugby Union | https://www.smh.com.au/rss/sport/rugby-union.xml |
| AFL | https://www.smh.com.au/rss/sport/afl.xml |

</details>

### 🇦🇹 Austria (AUT)

<details>
<summary><b>ORF</b> · Österreichischer Rundfunk (3 feeds)</summary>

| Feed | URL |
|------|-----|
| News | https://rss.orf.at/news.xml |
| Sport | https://rss.orf.at/sport.xml |
| Science | https://rss.orf.at/science.xml |

</details>

<details>
<summary><b>DerStandard</b> · Der Standard (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Alle | https://www.derstandard.at/rss |
| Inland | https://www.derstandard.at/rss/inland |
| International | https://www.derstandard.at/rss/international |
| Wirtschaft | https://www.derstandard.at/rss/wirtschaft |
| Sport | https://www.derstandard.at/rss/sport |

</details>

<details>
<summary><b>DiePresse</b> · Die Presse (1 feed)</summary>

| Feed | URL |
|------|-----|
| Alle | https://www.diepresse.com/rss/ |

</details>

<details>
<summary><b>Kurier</b> · Kurier (1 feed)</summary>

| Feed | URL |
|------|-----|
| Alle | https://kurier.at/xml/rss |

</details>

<details>
<summary><b>KleineZeitung</b> · Kleine Zeitung (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nachrichten | https://www.kleinezeitung.at/rss/news |

</details>

<details>
<summary><b>WienerZeitung</b> · Wiener Zeitung (1 feed)</summary>

| Feed | URL |
|------|-----|
| Alle | https://www.wienerzeitung.at/rss.xml |

</details>

### 🇧🇪 Belgium (BEL)

<details>
<summary><b>VRTNWS</b> · VRT NWS (2 feeds)</summary>

| Feed | URL |
|------|-----|
| All News | https://www.vrt.be/vrtnieuws/en.rss.articles.xml |
| Nieuws (Nederlands) | https://www.vrt.be/vrtnws/nl.rss.articles.xml |

</details>

<details>
<summary><b>HLN</b> · Het Laatste Nieuws (1 feed)</summary>

| Feed | URL |
|------|-----|
| Home | https://www.hln.be/home/rss.xml |

</details>

<details>
<summary><b>DeMorgen</b> · De Morgen (1 feed)</summary>

| Feed | URL |
|------|-----|
| In het nieuws | https://www.demorgen.be/in-het-nieuws/rss.xml |

</details>

<details>
<summary><b>7sur7</b> · 7sur7 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Home | https://www.7sur7.be/home/rss.xml |

</details>

<details>
<summary><b>LeSoir</b> · Le Soir (1 feed)</summary>

| Feed | URL |
|------|-----|
| À la une | https://www.lesoir.be/rss2/2/cible_principale |

</details>

<details>
<summary><b>RTBF</b> · Radio-télévision belge de la Communauté française (1 feed)</summary>

| Feed | URL |
|------|-----|
| Info | https://rss.rtbf.be/article/rss/highlight_rtbfinfo_info.xml?source=internal |

</details>

<details>
<summary><b>LaLibre</b> · La Libre Belgique (1 feed)</summary>

| Feed | URL |
|------|-----|
| All articles | https://www.lalibre.be/arc/outboundfeeds/rss/?outputType=xml |

</details>

<details>
<summary><b>Politico</b> · Politico Europe (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.politico.eu/feed/ |

</details>

<details>
<summary><b>Euractiv</b> · Euractiv (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.euractiv.com/feed/ |

</details>

### 🇨🇦 Canada (CAN)

<details>
<summary><b>CBC</b> · Canadian Broadcasting Corporation (1 feed)</summary>

| Feed | URL |
|------|-----|
| World News | http://www.cbc.ca/cmlink/rss-world |

</details>

<details>
<summary><b>GlobalNews</b> · Global News (9 feeds)</summary>

| Feed | URL |
|------|-----|
| Canada | https://globalnews.ca/canada/feed/ |
| World | https://globalnews.ca/world/feed/ |
| Politics | https://globalnews.ca/politics/feed/ |
| Money | https://globalnews.ca/money/feed/ |
| Health | https://globalnews.ca/health/feed/ |
| Entertainment | https://globalnews.ca/entertainment/feed/ |
| Environment | https://globalnews.ca/environment/feed/ |
| Tech | https://globalnews.ca/tech/feed/ |
| Sports | https://globalnews.ca/sports/feed/ |

</details>

### 🇨🇿 Czechia (CZE)

<details>
<summary><b>CT24</b> · ČT24 (Česká televize) (1 feed)</summary>

| Feed | URL |
|------|-----|
| Hlavní zprávy | https://ct24.ceskatelevize.cz/rss/hlavni-zpravy |

</details>

<details>
<summary><b>iROZHLAS</b> · iROZHLAS (Český rozhlas) (1 feed)</summary>

| Feed | URL |
|------|-----|
| Zprávy | https://www.irozhlas.cz/rss/irozhlas |

</details>

<details>
<summary><b>iDNES</b> · iDNES.cz (1 feed)</summary>

| Feed | URL |
|------|-----|
| Zpravodaj | https://servis.idnes.cz/rss.aspx?c=zpravodaj |

</details>

<details>
<summary><b>Novinky</b> · Novinky.cz (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nejnovější | https://www.novinky.cz/rss |

</details>

<details>
<summary><b>Aktualne</b> · Aktuálně.cz (1 feed)</summary>

| Feed | URL |
|------|-----|
| Zprávy | https://zpravy.aktualne.cz/rss/ |

</details>

<details>
<summary><b>SeznamZpravy</b> · Seznam Zprávy (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nejnovější | https://www.seznamzpravy.cz/rss |

</details>

<details>
<summary><b>Denik</b> · Deník.cz (1 feed)</summary>

| Feed | URL |
|------|-----|
| Vše | https://www.denik.cz/rss/vse.xml |

</details>

<details>
<summary><b>HN</b> · Hospodářské noviny (1 feed)</summary>

| Feed | URL |
|------|-----|
| Vše | https://hn.cz/?m=rss |

</details>

<details>
<summary><b>Echo24</b> · Echo24 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nejnovější | https://www.echo24.cz/rss/s |

</details>

<details>
<summary><b>Forum24</b> · FORUM 24 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nejnovější | https://www.forum24.cz/feed |

</details>

<details>
<summary><b>RadioPrague</b> · Radio Prague International (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest articles (English) | https://english.radio.cz/rcz-rss/en |

</details>

<details>
<summary><b>Expats.cz</b> · Expats.cz (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest news | https://www.expats.cz/feed/ |

</details>

### 🇩🇰 Denmark (DNK)

<details>
<summary><b>DR</b> · Danmarks Radio (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Alle nyheder | https://www.dr.dk/nyheder/service/feeds/allenyheder |
| Indland | https://www.dr.dk/nyheder/service/feeds/indland |
| Udland | https://www.dr.dk/nyheder/service/feeds/udland |
| Penge | https://www.dr.dk/nyheder/service/feeds/penge |
| Sporten | https://www.dr.dk/nyheder/service/feeds/sporten |

</details>

<details>
<summary><b>Politiken</b> · Politiken (1 feed)</summary>

| Feed | URL |
|------|-----|
| Seneste nyt | https://politiken.dk/rss/senestenyt.rss |

</details>

<details>
<summary><b>JyllandsPosten</b> · Jyllands-Posten (1 feed)</summary>

| Feed | URL |
|------|-----|
| Seneste | https://feeds.jp.dk/jp/seneste |

</details>

<details>
<summary><b>Berlingske</b> · Berlingske (1 feed)</summary>

| Feed | URL |
|------|-----|
| Seneste | https://www.berlingske.dk/content/rss |

</details>

<details>
<summary><b>Information</b> · Dagbladet Information (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nyheder | https://www.information.dk/feed |

</details>

<details>
<summary><b>Borsen</b> · Børsen (1 feed)</summary>

| Feed | URL |
|------|-----|
| Seneste nyt | https://borsen.dk/rss |

</details>

<details>
<summary><b>Altinget</b> · Altinget (1 feed)</summary>

| Feed | URL |
|------|-----|
| Seneste | https://www.altinget.dk/rss |

</details>

<details>
<summary><b>TheLocalDK</b> · The Local Denmark (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://feeds.thelocal.com/rss/builder/dk |

</details>

### 🇫🇮 Finland (FIN)

<details>
<summary><b>Yle</b> · Yleisradio (4 feeds)</summary>

| Feed | URL |
|------|-----|
| Pääuutiset | https://feeds.yle.fi/uutiset/v1/majorHeadlines/YLE_UUTISET.rss |
| News (English) | https://feeds.yle.fi/uutiset/v1/recent.rss?publisherIds=YLE_NEWS |
| Kotimaa | https://yle.fi/rss/t/18-34837/fi |
| Svenska Yle: Senaste nytt | https://svenska.yle.fi/rss/senaste-nytt |

</details>

<details>
<summary><b>HS</b> · Helsingin Sanomat (1 feed)</summary>

| Feed | URL |
|------|-----|
| Tuoreimmat | https://www.hs.fi/rss/tuoreimmat.xml |

</details>

<details>
<summary><b>IltaSanomat</b> · Ilta-Sanomat (1 feed)</summary>

| Feed | URL |
|------|-----|
| Tuoreimmat | https://www.is.fi/rss/tuoreimmat.xml |

</details>

<details>
<summary><b>Iltalehti</b> · Iltalehti (1 feed)</summary>

| Feed | URL |
|------|-----|
| Tuoreimmat | https://www.iltalehti.fi/rss.xml |

</details>

<details>
<summary><b>MTVUutiset</b> · MTV Uutiset (1 feed)</summary>

| Feed | URL |
|------|-----|
| Uusimmat | https://www.mtvuutiset.fi/api/feed/rss/mtv_uusimmat_100 |

</details>

<details>
<summary><b>Kauppalehti</b> · Kauppalehti (1 feed)</summary>

| Feed | URL |
|------|-----|
| Pääuutiset | https://feeds.kauppalehti.fi/rss/main |

</details>

<details>
<summary><b>HBL</b> · Hufvudstadsbladet (1 feed)</summary>

| Feed | URL |
|------|-----|
| Senaste | https://www.hbl.fi/feeds/feed.xml |

</details>

<details>
<summary><b>TurunSanomat</b> · Turun Sanomat (1 feed)</summary>

| Feed | URL |
|------|-----|
| Etusivu | https://www.ts.fi/rss.xml |

</details>

<details>
<summary><b>Verkkouutiset</b> · Verkkouutiset (1 feed)</summary>

| Feed | URL |
|------|-----|
| Uusimmat | https://www.verkkouutiset.fi/feed/ |

</details>

### 🇫🇷 France (FRA)

<details>
<summary><b>Euronews</b> · Euronews (2 feeds)</summary>

| Feed | URL |
|------|-----|
| Small Business | http://feeds.feedburner.com/euronews/en/home/ |
| News (English) | https://www.euronews.com/rss?format=mrss&level=theme&name=news |

</details>

<details>
<summary><b>France24</b> · France 24 (12 feeds)</summary>

| Feed | URL |
|------|-----|
| World | https://www.france24.com/en/rss |
| Europe | https://www.france24.com/en/europe/rss |
| France | https://www.france24.com/en/france/rss |
| Africa | https://www.france24.com/en/africa/rss |
| Middle East | https://www.france24.com/en/middle-east/rss |
| Americas | https://www.france24.com/en/americas/rss |
| Asia/Pacific | https://www.france24.com/en/asia-pacific/rss |
| Business/Tech | https://www.france24.com/en/business/rss |
| Sports | https://www.france24.com/en/sport/rss |
| Culture | https://www.france24.com/en/culture/rss |
| Earth | https://www.france24.com/en/earth/rss |
| Health | https://www.france24.com/en/health/rss |

</details>

<details>
<summary><b>LeMonde</b> · Le Monde (12 feeds)</summary>

| Feed | URL |
|------|-----|
| À la une | https://www.lemonde.fr/rss/une.xml |
| International | https://www.lemonde.fr/international/rss_full.xml |
| Europe | https://www.lemonde.fr/europe/rss_full.xml |
| Politique | https://www.lemonde.fr/politique/rss_full.xml |
| Économie | https://www.lemonde.fr/economie/rss_full.xml |
| Société | https://www.lemonde.fr/societe/rss_full.xml |
| Culture | https://www.lemonde.fr/culture/rss_full.xml |
| Sport | https://www.lemonde.fr/sport/rss_full.xml |
| Sciences | https://www.lemonde.fr/sciences/rss_full.xml |
| Pixels | https://www.lemonde.fr/pixels/rss_full.xml |
| Planète | https://www.lemonde.fr/planete/rss_full.xml |
| English | https://www.lemonde.fr/en/rss/une.xml |

</details>

<details>
<summary><b>LeFigaro</b> · Le Figaro (7 feeds)</summary>

| Feed | URL |
|------|-----|
| Actualités | https://www.lefigaro.fr/rss/figaro_actualites.xml |
| Politique | https://www.lefigaro.fr/rss/figaro_politique.xml |
| International | https://www.lefigaro.fr/rss/figaro_international.xml |
| Économie | https://www.lefigaro.fr/rss/figaro_economie.xml |
| Sport | https://www.lefigaro.fr/rss/figaro_sport.xml |
| Culture | https://www.lefigaro.fr/rss/figaro_culture.xml |
| Sciences | https://www.lefigaro.fr/rss/figaro_sciences.xml |

</details>

<details>
<summary><b>franceinfo</b> · franceinfo (France Télévisions) (7 feeds)</summary>

| Feed | URL |
|------|-----|
| Les titres | https://www.francetvinfo.fr/titres.rss |
| Monde | https://www.francetvinfo.fr/monde.rss |
| Politique | https://www.francetvinfo.fr/politique.rss |
| Économie | https://www.francetvinfo.fr/economie.rss |
| Sports | https://www.francetvinfo.fr/sports.rss |
| Culture | https://www.francetvinfo.fr/culture.rss |
| Santé | https://www.francetvinfo.fr/sante.rss |

</details>

<details>
<summary><b>Liberation</b> · Libération (1 feed)</summary>

| Feed | URL |
|------|-----|
| All articles | https://www.liberation.fr/arc/outboundfeeds/rss-all/?outputType=xml |

</details>

<details>
<summary><b>20Minutes</b> · 20 Minutes (1 feed)</summary>

| Feed | URL |
|------|-----|
| À la une | https://www.20minutes.fr/feeds/rss-une.xml |

</details>

<details>
<summary><b>RFI</b> · Radio France Internationale (2 feeds)</summary>

| Feed | URL |
|------|-----|
| English | https://www.rfi.fr/en/rss |
| Français | https://www.rfi.fr/fr/rss |

</details>

<details>
<summary><b>La Gazette IA</b> · La Gazette IA (1 feed)</summary>

| Feed | URL |
|------|-----|
| Actualités en intelligence artificielle | https://lagazetteia.fr/feed/ |

</details>

<details>
<summary><b>La Gazette Crypto</b> · La Gazette Crypto (1 feed)</summary>

| Feed | URL |
|------|-----|
| Actualités crypto et blockchain | https://lagazettecrypto.fr/feed/ |

</details>

### 🇩🇪 Germany (DEU)

<details>
<summary><b>Spiegel</b> · Spiegel Online (14 feeds)</summary>

| Feed | URL |
|------|-----|
| All News | https://www.spiegel.de/international/index.rss |
| Germany News | http://www.spiegel.de/international/germany/index.rss |
| European News | http://www.spiegel.de/international/europe/index.rss |
| World News | http://www.spiegel.de/international/world/index.rss |
| Business News | http://www.spiegel.de/international/business/index.rss |
| Zeitgeist | http://www.spiegel.de/international/zeitgeist/index.rss |
| Politik | https://www.spiegel.de/politik/index.rss |
| Ausland | https://www.spiegel.de/ausland/index.rss |
| Wirtschaft | https://www.spiegel.de/wirtschaft/index.rss |
| Panorama | https://www.spiegel.de/panorama/index.rss |
| Sport | https://www.spiegel.de/sport/index.rss |
| Kultur | https://www.spiegel.de/kultur/index.rss |
| Netzwelt | https://www.spiegel.de/netzwelt/index.rss |
| Wissenschaft | https://www.spiegel.de/wissenschaft/index.rss |

</details>

<details>
<summary><b>DW</b> · Deutsche Welle (9 feeds)</summary>

| Feed | URL |
|------|-----|
| All | https://rss.dw.com/rdf/rss-en-all |
| Top stories | https://rss.dw.com/rdf/rss-en-top |
| World | https://rss.dw.com/rdf/rss-en-world |
| Europe | https://rss.dw.com/rdf/rss-en-eu |
| Germany | https://rss.dw.com/rdf/rss-en-ger |
| Business | https://rss.dw.com/rdf/rss-en-bus |
| Culture | https://rss.dw.com/rdf/rss-en-cul |
| Sports | https://rss.dw.com/rdf/rss-en-sports |
| Nachrichten (Deutsch) | https://rss.dw.com/rdf/rss-de-all |

</details>

<details>
<summary><b>Tagesschau</b> · Tagesschau (ARD) (6 feeds)</summary>

| Feed | URL |
|------|-----|
| Startseite | https://www.tagesschau.de/index~rss2.xml |
| Inland | https://www.tagesschau.de/inland/index~rss2.xml |
| Ausland | https://www.tagesschau.de/ausland/index~rss2.xml |
| Wirtschaft | https://www.tagesschau.de/wirtschaft/index~rss2.xml |
| Wissen | https://www.tagesschau.de/wissen/index~rss2.xml |
| Investigativ | https://www.tagesschau.de/investigativ/index~rss2.xml |

</details>

<details>
<summary><b>Zeit</b> · Die Zeit (6 feeds)</summary>

| Feed | URL |
|------|-----|
| Startseite | https://newsfeed.zeit.de/index |
| Politik | https://newsfeed.zeit.de/politik/index |
| Wirtschaft | https://newsfeed.zeit.de/wirtschaft/index |
| Gesellschaft | https://newsfeed.zeit.de/gesellschaft/index |
| Digital | https://newsfeed.zeit.de/digital/index |
| Sport | https://newsfeed.zeit.de/sport/index |

</details>

<details>
<summary><b>FAZ</b> · Frankfurter Allgemeine Zeitung (6 feeds)</summary>

| Feed | URL |
|------|-----|
| Aktuell | https://www.faz.net/rss/aktuell/ |
| Politik | https://www.faz.net/rss/aktuell/politik/ |
| Wirtschaft | https://www.faz.net/rss/aktuell/wirtschaft/ |
| Feuilleton | https://www.faz.net/rss/aktuell/feuilleton/ |
| Sport | https://www.faz.net/rss/aktuell/sport/ |
| Wissen | https://www.faz.net/rss/aktuell/wissen/ |

</details>

<details>
<summary><b>SZ</b> · Süddeutsche Zeitung (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Topthemen | https://rss.sueddeutsche.de/rss/Topthemen |
| Politik | https://rss.sueddeutsche.de/rss/Politik |
| Wirtschaft | https://rss.sueddeutsche.de/rss/Wirtschaft |
| Sport | https://rss.sueddeutsche.de/rss/Sport |
| Kultur | https://rss.sueddeutsche.de/rss/Kultur |

</details>

<details>
<summary><b>Welt</b> · Die Welt (4 feeds)</summary>

| Feed | URL |
|------|-----|
| Topnews | https://www.welt.de/feeds/topnews.rss |
| Politik | https://www.welt.de/feeds/section/politik.rss |
| Wirtschaft | https://www.welt.de/feeds/section/wirtschaft.rss |
| Sport | https://www.welt.de/feeds/section/sport.rss |

</details>

<details>
<summary><b>Handelsblatt</b> · Handelsblatt (1 feed)</summary>

| Feed | URL |
|------|-----|
| Top-Themen | https://www.handelsblatt.com/contentexport/feed/top-themen |

</details>

<details>
<summary><b>n-tv</b> · n-tv (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nachrichten | https://www.n-tv.de/rss |

</details>

<details>
<summary><b>heise</b> · heise online (2 feeds)</summary>

| Feed | URL |
|------|-----|
| News | https://www.heise.de/rss/heise-atom.xml |
| Top-News | https://www.heise.de/rss/heise-top-atom.xml |

</details>

### 🇭🇺 Hungary (HUN)

<details>
<summary><b>444</b> · 444 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Friss | https://444.hu/feed/ |

</details>

<details>
<summary><b>HungaryToday</b> · Hungary Today (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://hungarytoday.hu/feed/ |

</details>

<details>
<summary><b>Telex</b> · Telex (1 feed)</summary>

| Feed | URL |
|------|-----|
| Friss | https://telex.hu/rss |

</details>

<details>
<summary><b>Index</b> · Index (1 feed)</summary>

| Feed | URL |
|------|-----|
| 24 óra | https://index.hu/24ora/rss/ |

</details>

<details>
<summary><b>HVG</b> · HVG (1 feed)</summary>

| Feed | URL |
|------|-----|
| Friss | https://hvg.hu/rss |

</details>

<details>
<summary><b>24.hu</b> · 24.hu (1 feed)</summary>

| Feed | URL |
|------|-----|
| Friss | https://24.hu/feed/ |

</details>

<details>
<summary><b>Portfolio</b> · Portfolio.hu (1 feed)</summary>

| Feed | URL |
|------|-----|
| Összes hír | https://www.portfolio.hu/rss/all.xml |

</details>

<details>
<summary><b>MagyarNemzet</b> · Magyar Nemzet (1 feed)</summary>

| Feed | URL |
|------|-----|
| Friss | https://magyarnemzet.hu/publicapi/hu/rss/magyar_nemzet/articles |

</details>

<details>
<summary><b>Origo</b> · Origo (1 feed)</summary>

| Feed | URL |
|------|-----|
| Friss | https://www.origo.hu/publicapi/hu/rss/origo/articles |

</details>

<details>
<summary><b>Nepszava</b> · Népszava (1 feed)</summary>

| Feed | URL |
|------|-----|
| Friss | https://nepszava.hu/rss |

</details>

<details>
<summary><b>DailyNewsHungary</b> · Daily News Hungary (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://dailynewshungary.com/feed/ |

</details>

<details>
<summary><b>Atlatszo</b> · Átlátszó (English) (1 feed)</summary>

| Feed | URL |
|------|-----|
| All articles | https://english.atlatszo.hu/feed/ |

</details>

### 🇮🇳 India (IND)

<details>
<summary><b>IndiaTimes</b> · India Times (19 feeds)</summary>

| Feed | URL |
|------|-----|
| Top Stories | http://timesofindia.indiatimes.com/rssfeedstopstories.cms |
| Most Recent Stories | http://timesofindia.indiatimes.com/rssfeeds/1221656.cms |
| India | http://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms |
| World | http://timesofindia.indiatimes.com/rssfeeds/296589292.cms |
| NRI | http://timesofindia.indiatimes.com/rssfeeds/7098551.cms |
| Business | http://timesofindia.indiatimes.com/rssfeeds/1898055.cms |
| Cricket | http://timesofindia.indiatimes.com/rssfeeds/4719161.cms |
| Sports | http://timesofindia.indiatimes.com/rssfeeds/4719148.cms |
| Health | http://timesofindia.indiatimes.com/rssfeeds/3908999.cms |
| Science | http://timesofindia.indiatimes.com/rssfeeds/-2128672765.cms |
| Environment | http://timesofindia.indiatimes.com/rssfeeds/2647163.cms |
| Tech | http://timesofindia.indiatimes.com/rssfeeds/5880659.cms |
| Education | http://timesofindia.indiatimes.com/rssfeeds/913168846.cms |
| Sunday TOI | http://timesofindia.indiatimes.com/rssfeeds/1945062111.cms |
| Opinion | http://timesofindia.indiatimes.com/rssfeeds/784865811.cms |
| Entertainment | http://timesofindia.indiatimes.com/rssfeeds/1081479906.cms |
| Life & Style | http://timesofindia.indiatimes.com/rssfeeds/2886704.cms |
| Most Read | http://timesofindia.indiatimes.com/rssfeedmostread.cms |
| Most Commented | http://timesofindia.indiatimes.com/rssfeedmostcommented.cms |

</details>

### 🇮🇪 Ireland (IRL)

<details>
<summary><b>BreakingNews</b> · Breaking News (5 feeds)</summary>

| Feed | URL |
|------|-----|
| TopStories | https://feeds.breakingnews.ie/bntopstories |
| Ireland | http://feeds.breakingnews.ie/bnireland |
| World | http://feeds.breakingnews.ie/bnworld |
| Business | https://feeds.breakingnews.ie/bnbusiness |
| #Discover | http://feeds.breakingnews.ie/bndiscover |

</details>

<details>
<summary><b>RTE</b> · Raidió Teilifís Éireann (4 feeds)</summary>

| Feed | URL |
|------|-----|
| News | https://www.rte.ie/feeds/rss/?index=/news/ |
| Sport | https://www.rte.ie/feeds/rss/?index=/sport/ |
| Business | https://www.rte.ie/feeds/rss/?index=/news/business/ |
| Entertainment | https://www.rte.ie/feeds/rss/?index=/entertainment/ |

</details>

<details>
<summary><b>IrishIndependent</b> · Irish Independent (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.independent.ie/rss |

</details>

<details>
<summary><b>IrishExaminer</b> · Irish Examiner (1 feed)</summary>

| Feed | URL |
|------|-----|
| Top news | https://www.irishexaminer.com/feed/35-top_news.xml |

</details>

### 🇮🇹 Italy (ITA)

<details>
<summary><b>ANSA</b> · Agenzia Nazionale Stampa Associata (8 feeds)</summary>

| Feed | URL |
|------|-----|
| Ultima ora | https://www.ansa.it/sito/ansait_rss.xml |
| Top news | https://www.ansa.it/sito/notizie/topnews/topnews_rss.xml |
| Mondo | https://www.ansa.it/sito/notizie/mondo/mondo_rss.xml |
| Politica | https://www.ansa.it/sito/notizie/politica/politica_rss.xml |
| Economia | https://www.ansa.it/sito/notizie/economia/economia_rss.xml |
| Sport | https://www.ansa.it/sito/notizie/sport/sport_rss.xml |
| Cultura | https://www.ansa.it/sito/notizie/cultura/cultura_rss.xml |
| English | https://www.ansa.it/english/news/english_nr_rss.xml |

</details>

<details>
<summary><b>Repubblica</b> · La Repubblica (4 feeds)</summary>

| Feed | URL |
|------|-----|
| Homepage | https://www.repubblica.it/rss/homepage/rss2.0.xml |
| Esteri | https://www.repubblica.it/rss/esteri/rss2.0.xml |
| Politica | https://www.repubblica.it/rss/politica/rss2.0.xml |
| Economia | https://www.repubblica.it/rss/economia/rss2.0.xml |

</details>

<details>
<summary><b>Sole24Ore</b> · Il Sole 24 Ore (4 feeds)</summary>

| Feed | URL |
|------|-----|
| Italia | https://www.ilsole24ore.com/rss/italia.xml |
| Mondo | https://www.ilsole24ore.com/rss/mondo.xml |
| Economia | https://www.ilsole24ore.com/rss/economia.xml |
| Finanza | https://www.ilsole24ore.com/rss/finanza.xml |

</details>

### 🇯🇵 Japan (JPN)

<details>
<summary><b>Joho no Todai</b> · 情報の灯台 (Joho no Todai) (1 feed)</summary>

| Feed | URL |
|------|-----|
| All posts (Japanese; short excerpts) | https://joho-todai.com/pinterest-rss/ |

</details>

<details>
<summary><b>JapanTimes</b> · The Japan Times (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest articles | https://www.japantimes.co.jp/feed/ |

</details>

<details>
<summary><b>JapanToday</b> · Japan Today (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://japantoday.com/feed |

</details>

<details>
<summary><b>SoraNews24</b> · SoraNews24 (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://soranews24.com/feed/ |

</details>

<details>
<summary><b>Asahi</b> · 朝日新聞 (Asahi Shimbun) (1 feed)</summary>

| Feed | URL |
|------|-----|
| ニュース (Headlines) | https://www.asahi.com/rss/asahi/newsheadlines.rdf |

</details>

<details>
<summary><b>Mainichi</b> · 毎日新聞 (Mainichi Shimbun) (3 feeds)</summary>

| Feed | URL |
|------|-----|
| ニュース速報 (Breaking news) | https://mainichi.jp/rss/etc/mainichi-flash.rss |
| 社説・解説・コラム (Opinion) | https://mainichi.jp/rss/etc/opinion.rss |
| スポーツ (Sports) | https://mainichi.jp/rss/etc/mainichi-sports.rss |

</details>

<details>
<summary><b>ITmedia</b> · ITmedia (2 feeds)</summary>

| Feed | URL |
|------|-----|
| 総合記事一覧 (All articles) | https://rss.itmedia.co.jp/rss/2.0/itmedia_all.xml |
| ITmedia NEWS | https://rss.itmedia.co.jp/rss/2.0/news_bursts.xml |

</details>

<details>
<summary><b>GIGAZINE</b> · GIGAZINE (1 feed)</summary>

| Feed | URL |
|------|-----|
| News | https://gigazine.net/news/rss_2.0/ |

</details>

<details>
<summary><b>NikkanSports</b> · 日刊スポーツ (Nikkan Sports) (1 feed)</summary>

| Feed | URL |
|------|-----|
| 野球 (Baseball) | https://www.nikkansports.com/baseball/atom.xml |

</details>

### 🇳🇱 Netherlands (NLD)

<details>
<summary><b>NOS</b> · Nederlandse Omroep Stichting (8 feeds)</summary>

| Feed | URL |
|------|-----|
| Algemeen | https://feeds.nos.nl/nosnieuwsalgemeen |
| Binnenland | https://feeds.nos.nl/nosnieuwsbinnenland |
| Buitenland | https://feeds.nos.nl/nosnieuwsbuitenland |
| Politiek | https://feeds.nos.nl/nosnieuwspolitiek |
| Economie | https://feeds.nos.nl/nosnieuwseconomie |
| Tech | https://feeds.nos.nl/nosnieuwstech |
| Cultuur en media | https://feeds.nos.nl/nosnieuwscultuurenmedia |
| Sport | https://feeds.nos.nl/nossportalgemeen |

</details>

<details>
<summary><b>NU.nl</b> · NU.nl (6 feeds)</summary>

| Feed | URL |
|------|-----|
| Algemeen | https://www.nu.nl/rss/Algemeen |
| Binnenland | https://www.nu.nl/rss/Binnenland |
| Buitenland | https://www.nu.nl/rss/Buitenland |
| Economie | https://www.nu.nl/rss/Economie |
| Sport | https://www.nu.nl/rss/Sport |
| Tech | https://www.nu.nl/rss/Tech |

</details>

<details>
<summary><b>Volkskrant</b> · de Volkskrant (1 feed)</summary>

| Feed | URL |
|------|-----|
| Voorpagina | https://www.volkskrant.nl/voorpagina/rss.xml |

</details>

<details>
<summary><b>Trouw</b> · Trouw (1 feed)</summary>

| Feed | URL |
|------|-----|
| Voorpagina | https://www.trouw.nl/voorpagina/rss.xml |

</details>

<details>
<summary><b>NRC</b> · NRC (1 feed)</summary>

| Feed | URL |
|------|-----|
| Alle artikelen | https://www.nrc.nl/rss/ |

</details>

<details>
<summary><b>DutchNews</b> · DutchNews.nl (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.dutchnews.nl/feed/ |

</details>

<details>
<summary><b>RTLNieuws</b> · RTL Nieuws (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nieuws | https://www.rtlnieuws.nl/rss.xml |

</details>

### 🇳🇴 Norway (NOR)

<details>
<summary><b>NRK</b> · Norsk rikskringkasting (4 feeds)</summary>

| Feed | URL |
|------|-----|
| Toppsaker | https://www.nrk.no/toppsaker.rss |
| Siste nytt | https://www.nrk.no/nyheter/siste.rss |
| Urix (utenriks) | https://www.nrk.no/urix/toppsaker.rss |
| Sport | https://www.nrk.no/sport/toppsaker.rss |

</details>

<details>
<summary><b>VG</b> · Verdens Gang (1 feed)</summary>

| Feed | URL |
|------|-----|
| Forsiden | https://www.vg.no/rss/feed/ |

</details>

<details>
<summary><b>Aftenposten</b> · Aftenposten (1 feed)</summary>

| Feed | URL |
|------|-----|
| Siste | https://www.aftenposten.no/rss |

</details>

<details>
<summary><b>Dagbladet</b> · Dagbladet (1 feed)</summary>

| Feed | URL |
|------|-----|
| Siste | https://www.dagbladet.no/rss/ |

</details>

<details>
<summary><b>E24</b> · E24 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Siste nytt | https://e24.no/rss |

</details>

<details>
<summary><b>TV2</b> · TV 2 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nyheter | https://www.tv2.no/rss/nyheter |

</details>

<details>
<summary><b>Klassekampen</b> · Klassekampen (1 feed)</summary>

| Feed | URL |
|------|-----|
| Siste saker | https://klassekampen.no/rss |

</details>

<details>
<summary><b>Adresseavisen</b> · Adresseavisen (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nyheter | https://www.adressa.no/rss |

</details>

<details>
<summary><b>TheLocalNO</b> · The Local Norway (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://feeds.thelocal.com/rss/builder/no |

</details>

### 🇵🇱 Poland (POL)

<details>
<summary><b>NotesFromPoland</b> · Notes from Poland (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://notesfrompoland.com/feed/ |

</details>

<details>
<summary><b>TVN24</b> · TVN24 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnowsze | https://tvn24.pl/najnowsze.xml |

</details>

<details>
<summary><b>Rzeczpospolita</b> · Rzeczpospolita (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnowsze | https://www.rp.pl/rss_main |

</details>

<details>
<summary><b>PolsatNews</b> · Polsat News (3 feeds)</summary>

| Feed | URL |
|------|-----|
| Wszystkie | https://www.polsatnews.pl/rss/wszystkie.xml |
| Polska | https://www.polsatnews.pl/rss/polska.xml |
| Świat | https://www.polsatnews.pl/rss/swiat.xml |

</details>

<details>
<summary><b>GazetaPl</b> · Gazeta.pl (1 feed)</summary>

| Feed | URL |
|------|-----|
| Wiadomości | https://wiadomosci.gazeta.pl/pub/rss/wiadomosci.htm |

</details>

<details>
<summary><b>Wyborcza</b> · Gazeta Wyborcza (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnowsze | https://wyborcza.pl/pub/rss/najnowsze_wyborcza.xml |

</details>

<details>
<summary><b>MoneyPl</b> · Money.pl (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnowsze | https://www.money.pl/rss/rss.xml |

</details>

<details>
<summary><b>Interia</b> · Interia (1 feed)</summary>

| Feed | URL |
|------|-----|
| Wydarzenia | https://wydarzenia.interia.pl/feed |

</details>

<details>
<summary><b>WNP</b> · wnp.pl (1 feed)</summary>

| Feed | URL |
|------|-----|
| Wszystkie | https://www.wnp.pl/rss/serwis_rss.xml |

</details>

<details>
<summary><b>OKOpress</b> · OKO.press (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnowsze | https://oko.press/feed/ |

</details>

### 🇵🇹 Portugal (PRT)

<details>
<summary><b>Publico</b> · Público (1 feed)</summary>

| Feed | URL |
|------|-----|
| Últimas | https://feeds.feedburner.com/PublicoRSS |

</details>

<details>
<summary><b>RTP</b> · Rádio e Televisão de Portugal (1 feed)</summary>

| Feed | URL |
|------|-----|
| Notícias | https://www.rtp.pt/noticias/rss |

</details>

<details>
<summary><b>Observador</b> · Observador (1 feed)</summary>

| Feed | URL |
|------|-----|
| Últimas | https://observador.pt/feed/ |

</details>

<details>
<summary><b>DN</b> · Diário de Notícias (1 feed)</summary>

| Feed | URL |
|------|-----|
| Últimas | https://www.dn.pt/feed/ |

</details>

<details>
<summary><b>CM</b> · Correio da Manhã (1 feed)</summary>

| Feed | URL |
|------|-----|
| Últimas | https://www.cmjornal.pt/rss |

</details>

<details>
<summary><b>ECO</b> · ECO (1 feed)</summary>

| Feed | URL |
|------|-----|
| Últimas | https://eco.sapo.pt/feed/ |

</details>

<details>
<summary><b>JornalDeNegocios</b> · Jornal de Negócios (1 feed)</summary>

| Feed | URL |
|------|-----|
| Últimas | https://www.jornaldenegocios.pt/rss |

</details>

<details>
<summary><b>Sabado</b> · Sábado (1 feed)</summary>

| Feed | URL |
|------|-----|
| Últimas | https://www.sabado.pt/rss |

</details>

<details>
<summary><b>NoticiasAoMinuto</b> · Notícias ao Minuto (1 feed)</summary>

| Feed | URL |
|------|-----|
| Última hora | https://www.noticiasaominuto.com/rss/ultima-hora |

</details>

<details>
<summary><b>ThePortugalNews</b> · The Portugal News (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.theportugalnews.com/rss |

</details>

<details>
<summary><b>PortugalResident</b> · Portugal Resident (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.portugalresident.com/feed/ |

</details>

### 🇶🇦 Qatar (QAT)

<details>
<summary><b>AlJazeera</b> · Al Jazeera News (1 feed)</summary>

| Feed | URL |
|------|-----|
| All News | http://www.aljazeera.com/xml/rss/all.xml |

</details>

<details>
<summary><b>DohaNews</b> · Doha News (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://dohanews.co/feed/ |

</details>

<details>
<summary><b>GulfTimes</b> · Gulf Times (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Qatar | https://www.gulf-times.com/rssFeed/8 |
| Business | https://www.gulf-times.com/rssFeed/2 |
| Sport | https://www.gulf-times.com/rssFeed/3 |
| Region | https://www.gulf-times.com/rssFeed/6 |
| International | https://www.gulf-times.com/rssFeed/9 |

</details>

<details>
<summary><b>QatarTribune</b> · Qatar Tribune (2 feeds)</summary>

| Feed | URL |
|------|-----|
| Latest news | https://www.qatar-tribune.com/rssFeed/0 |
| Nation | https://www.qatar-tribune.com/rssFeed/63 |

</details>

<details>
<summary><b>AlJazeeraArabic</b> · الجزيرة نت (Al Jazeera Arabic) (1 feed)</summary>

| Feed | URL |
|------|-----|
| أخبار (All news) | https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9 |

</details>

<details>
<summary><b>AlSharq</b> · الشرق (Al-Sharq) (1 feed)</summary>

| Feed | URL |
|------|-----|
| آخر الأخبار (Latest news) | https://al-sharq.com/rss/latestNews |

</details>

<details>
<summary><b>AlArab</b> · العرب (Al Arab) (1 feed)</summary>

| Feed | URL |
|------|-----|
| آخر الأخبار (Latest news) | https://alarab.qa/rss/latestNews |

</details>

<details>
<summary><b>Lusail</b> · لوسيل (Lusail News) (1 feed)</summary>

| Feed | URL |
|------|-----|
| آخر الأخبار (Latest news) | https://www.lusailnews.net/rss/latestNews |

</details>

### 🇷🇴 Romania (ROU)

<details>
<summary><b>Digi24</b> · Digi24 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://www.digi24.ro/rss |

</details>

<details>
<summary><b>RomaniaInsider</b> · Romania Insider (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.romania-insider.com/feed |

</details>

<details>
<summary><b>HotNews</b> · HotNews.ro (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://hotnews.ro/feed |

</details>

<details>
<summary><b>G4Media</b> · G4Media.ro (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://www.g4media.ro/feed |

</details>

<details>
<summary><b>Adevarul</b> · Adevărul (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://adevarul.ro/rss/index |

</details>

<details>
<summary><b>Libertatea</b> · Libertatea (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://www.libertatea.ro/feed |

</details>

<details>
<summary><b>StirileProTV</b> · Știrile ProTV (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://stirileprotv.ro/rss/ |

</details>

<details>
<summary><b>Mediafax</b> · Mediafax (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://www.mediafax.ro/feed |

</details>

<details>
<summary><b>ZF</b> · Ziarul Financiar (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ultimele știri | https://www.zf.ro/rss |

</details>

<details>
<summary><b>EuronewsRomania</b> · Euronews România (1 feed)</summary>

| Feed | URL |
|------|-----|
| Toate știrile | https://www.euronews.ro/api/feed/toate-stirile |

</details>

<details>
<summary><b>Recorder</b> · Recorder (1 feed)</summary>

| Feed | URL |
|------|-----|
| Toate | https://recorder.ro/feed/ |

</details>

<details>
<summary><b>Edupedu</b> · Edupedu.ro (1 feed)</summary>

| Feed | URL |
|------|-----|
| Toate | https://www.edupedu.ro/feed/ |

</details>

### 🇷🇸 Serbia (SRB)

<details>
<summary><b>BalkanInsight</b> · Balkan Insight (BIRN) (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://balkaninsight.com/feed/ |

</details>

<details>
<summary><b>B92</b> · B92 (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije | https://www.b92.net/feed/ |

</details>

<details>
<summary><b>N1</b> · N1 Srbija (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije | https://n1info.rs/feed/ |

</details>

<details>
<summary><b>Danas</b> · Danas (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije | https://www.danas.rs/feed/ |

</details>

<details>
<summary><b>Politika</b> · Политика (Politika) (1 feed)</summary>

| Feed | URL |
|------|-----|
| Најновије (Latest) | https://www.politika.rs/rss/ |

</details>

<details>
<summary><b>Nova</b> · Nova.rs (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije | https://nova.rs/feed/ |

</details>

<details>
<summary><b>Insajder</b> · Insajder (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije vesti | https://insajder.net/feed.xml |

</details>

<details>
<summary><b>Cenzolovka</b> · Cenzolovka (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije | https://www.cenzolovka.rs/feed/ |

</details>

<details>
<summary><b>Vreme</b> · Vreme (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije | https://vreme.com/feed/ |

</details>

<details>
<summary><b>JuzneVesti</b> · Južne vesti (1 feed)</summary>

| Feed | URL |
|------|-----|
| Najnovije | https://www.juznevesti.com/feed/ |

</details>

### 🇸🇬 Singapore (SGP)

<details>
<summary><b>CNA</b> · Channel News Asia (6 feeds)</summary>

| Feed | URL |
|------|-----|
| Latest News | https://www.channelnewsasia.com/rssfeeds/8395986 |
| Asia | https://www.channelnewsasia.com/rssfeeds/8395744 |
| Business | https://www.channelnewsasia.com/rssfeeds/8395954 |
| Singapore | https://www.channelnewsasia.com/rssfeeds/8396082 |
| Sport | https://www.channelnewsasia.com/rssfeeds/8395838 |
| World | https://www.channelnewsasia.com/rssfeeds/8395884 |

</details>

<details>
<summary><b>StraitsTimes</b> · The Straits Times (3 feeds)</summary>

| Feed | URL |
|------|-----|
| Singapore | https://www.straitstimes.com/news/singapore/rss.xml |
| Asia | https://www.straitstimes.com/news/asia/rss.xml |
| World | https://www.straitstimes.com/news/world/rss.xml |

</details>

<details>
<summary><b>BusinessTimes</b> · The Business Times (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.businesstimes.com.sg/rss.xml |

</details>

<details>
<summary><b>Mothership</b> · Mothership (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://mothership.sg/feed/ |

</details>

<details>
<summary><b>TheIndependentSG</b> · The Independent Singapore (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://theindependent.sg/feed.xml |

</details>

<details>
<summary><b>TechInAsia</b> · Tech in Asia (1 feed)</summary>

| Feed | URL |
|------|-----|
| All articles | https://www.techinasia.com/feed/ |

</details>

### 🇪🇸 Spain (ESP)

<details>
<summary><b>ElPais</b> · El País (8 feeds)</summary>

| Feed | URL |
|------|-----|
| Portada | https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada |
| Internacional | https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/internacional/portada |
| España | https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/espana/portada |
| Economía | https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/economia/portada |
| Deportes | https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/deportes/portada |
| Cultura | https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/cultura/portada |
| Tecnología | https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/tecnologia/portada |
| English | https://feeds.elpais.com/mrss-s/pages/ep/site/english.elpais.com/portada |

</details>

<details>
<summary><b>ElMundo</b> · El Mundo (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Portada | https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml |
| España | https://e00-elmundo.uecdn.es/elmundo/rss/espana.xml |
| Internacional | https://e00-elmundo.uecdn.es/elmundo/rss/internacional.xml |
| Economía | https://e00-elmundo.uecdn.es/elmundo/rss/economia.xml |
| Cultura | https://e00-elmundo.uecdn.es/elmundo/rss/cultura.xml |

</details>

<details>
<summary><b>ABC</b> · ABC (España) (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Portada | https://www.abc.es/rss/2.0/portada/ |
| España | https://www.abc.es/rss/2.0/espana/ |
| Internacional | https://www.abc.es/rss/2.0/internacional/ |
| Economía | https://www.abc.es/rss/2.0/economia/ |
| Deportes | https://www.abc.es/rss/2.0/deportes/ |

</details>

<details>
<summary><b>LaVanguardia</b> · La Vanguardia (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Home | https://www.lavanguardia.com/rss/home.xml |
| Internacional | https://www.lavanguardia.com/rss/internacional.xml |
| Política | https://www.lavanguardia.com/rss/politica.xml |
| Economía | https://www.lavanguardia.com/rss/economia.xml |
| Deportes | https://www.lavanguardia.com/rss/deportes.xml |

</details>

<details>
<summary><b>20minutos</b> · 20minutos (1 feed)</summary>

| Feed | URL |
|------|-----|
| Portada | https://www.20minutos.es/rss/ |

</details>

<details>
<summary><b>elDiario</b> · elDiario.es (1 feed)</summary>

| Feed | URL |
|------|-----|
| Portada | https://www.eldiario.es/rss/ |

</details>

### 🇸🇪 Sweden (SWE)

<details>
<summary><b>SVT</b> · Sveriges Television (4 feeds)</summary>

| Feed | URL |
|------|-----|
| Nyheter | https://www.svt.se/nyheter/rss.xml |
| Inrikes | https://www.svt.se/nyheter/inrikes/rss.xml |
| Utrikes | https://www.svt.se/nyheter/utrikes/rss.xml |
| Sport | https://www.svt.se/sport/rss.xml |

</details>

<details>
<summary><b>DN</b> · Dagens Nyheter (1 feed)</summary>

| Feed | URL |
|------|-----|
| Senaste | https://www.dn.se/rss/ |

</details>

<details>
<summary><b>Aftonbladet</b> · Aftonbladet (1 feed)</summary>

| Feed | URL |
|------|-----|
| Senaste nytt | https://rss.aftonbladet.se/rss2/small/pages/sections/senastenytt/ |

</details>

<details>
<summary><b>SverigesRadio</b> · Sveriges Radio (1 feed)</summary>

| Feed | URL |
|------|-----|
| Ekot | https://api.sr.se/api/rss/program/83 |

</details>

<details>
<summary><b>Expressen</b> · Expressen (1 feed)</summary>

| Feed | URL |
|------|-----|
| Nyheter | https://feeds.expressen.se/nyheter/ |

</details>

<details>
<summary><b>DI</b> · Dagens industri (1 feed)</summary>

| Feed | URL |
|------|-----|
| Senaste | https://www.di.se/rss |

</details>

<details>
<summary><b>Sydsvenskan</b> · Sydsvenskan (1 feed)</summary>

| Feed | URL |
|------|-----|
| Senaste | https://www.sydsvenskan.se/feeds/feed.xml |

</details>

<details>
<summary><b>ETC</b> · ETC (1 feed)</summary>

| Feed | URL |
|------|-----|
| Senaste | https://www.etc.se/rss.xml |

</details>

<details>
<summary><b>TheLocalSE</b> · The Local Sweden (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://feeds.thelocal.com/rss/builder/se |

</details>

### 🇨🇭 Switzerland (CHE)

<details>
<summary><b>SRF</b> · Schweizer Radio und Fernsehen (4 feeds)</summary>

| Feed | URL |
|------|-----|
| News | https://www.srf.ch/news/bnf/rss/1646 |
| Schweiz | https://www.srf.ch/news/bnf/rss/1890 |
| International | https://www.srf.ch/news/bnf/rss/1922 |
| Wirtschaft | https://www.srf.ch/news/bnf/rss/1926 |

</details>

<details>
<summary><b>NZZ</b> · Neue Zürcher Zeitung (6 feeds)</summary>

| Feed | URL |
|------|-----|
| Neueste | https://www.nzz.ch/recent.rss |
| International | https://www.nzz.ch/international.rss |
| Schweiz | https://www.nzz.ch/schweiz.rss |
| Wirtschaft | https://www.nzz.ch/wirtschaft.rss |
| Feuilleton | https://www.nzz.ch/feuilleton.rss |
| Sport | https://www.nzz.ch/sport.rss |

</details>

<details>
<summary><b>LeTemps</b> · Le Temps (1 feed)</summary>

| Feed | URL |
|------|-----|
| Articles | https://www.letemps.ch/articles.rss |

</details>

### 🇺🇦 Ukraine (UKR)

<details>
<summary><b>UkrainskaPravda</b> · Ukrainska Pravda (English) (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.pravda.com.ua/eng/rss/ |

</details>

<details>
<summary><b>KyivIndependent</b> · The Kyiv Independent (1 feed)</summary>

| Feed | URL |
|------|-----|
| News | https://kyivindependent.com/news-archive/rss/ |

</details>

<details>
<summary><b>KyivPost</b> · Kyiv Post (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://www.kyivpost.com/feed |

</details>

<details>
<summary><b>EuromaidanPress</b> · Euromaidan Press (1 feed)</summary>

| Feed | URL |
|------|-----|
| All news | https://euromaidanpress.com/feed/ |

</details>

<details>
<summary><b>UNIAN</b> · УНІАН (UNIAN) (1 feed)</summary>

| Feed | URL |
|------|-----|
| Новини (All news) | https://www.unian.ua/rss |

</details>

<details>
<summary><b>LIGA</b> · ЛІГА.net (LIGA.net) (3 feeds)</summary>

| Feed | URL |
|------|-----|
| Новини (News) | https://news.liga.net/ua/all/rss.xml |
| Бізнес (Business) | https://biz.liga.net/ua/all/rss.xml |
| Фінанси (Finance) | https://finance.liga.net/ua/export/all/rss.xml |

</details>

<details>
<summary><b>ZN</b> · Дзеркало тижня (ZN.ua) (1 feed)</summary>

| Feed | URL |
|------|-----|
| Всі новини (All news) | https://zn.ua/ukr/rss/full/ |

</details>

<details>
<summary><b>RBC-Ukraine</b> · РБК-Україна (RBC-Ukraine) (1 feed)</summary>

| Feed | URL |
|------|-----|
| Всі новини (All news) | https://www.rbc.ua/static/rss/all.ukr.rss.xml |

</details>

<details>
<summary><b>Ukrinform</b> · Ukrinform (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest news | https://www.ukrinform.net/rss/block-lastnews |

</details>

### 🇬🇧 United Kingdom (GBR)

<details>
<summary><b>BBC</b> · British Broadcasting Corporation (20 feeds)</summary>

| Feed | URL |
|------|-----|
| Top Stories | http://feeds.bbci.co.uk/news/rss.xml |
| World | http://feeds.bbci.co.uk/news/world/rss.xml |
| UK | http://feeds.bbci.co.uk/news/uk/rss.xml |
| Business | http://feeds.bbci.co.uk/news/business/rss.xml |
| Politics | http://feeds.bbci.co.uk/news/politics/rss.xml |
| Health | http://feeds.bbci.co.uk/news/health/rss.xml |
| Education and Family | http://feeds.bbci.co.uk/news/education/rss.xml |
| Science and Environment | http://feeds.bbci.co.uk/news/science_and_environment/rss.xml |
| Technology | http://feeds.bbci.co.uk/news/technology/rss.xml |
| Entertainment and Arts | http://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml |
| Africa | http://feeds.bbci.co.uk/news/world/africa/rss.xml |
| Asia | http://feeds.bbci.co.uk/news/world/asia/rss.xml |
| Europe | http://feeds.bbci.co.uk/news/world/europe/rss.xml |
| Latin America | http://feeds.bbci.co.uk/news/world/latin_america/rss.xml |
| Middle East | http://feeds.bbci.co.uk/news/world/middle_east/rss.xml |
| US & Canada | http://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml |
| England | http://feeds.bbci.co.uk/news/england/rss.xml |
| Northern Ireland | http://feeds.bbci.co.uk/news/northern_ireland/rss.xml |
| Scotland | http://feeds.bbci.co.uk/news/scotland/rss.xml |
| Wales | http://feeds.bbci.co.uk/news/wales/rss.xml |

</details>

<details>
<summary><b>TheGuardian</b> · The Guardian (10 feeds)</summary>

| Feed | URL |
|------|-----|
| World News | https://www.theguardian.com/world/rss |
| UK news | https://www.theguardian.com/uk-news/rss |
| Europe | https://www.theguardian.com/world/europe-news/rss |
| Politics | https://www.theguardian.com/politics/rss |
| Business | https://www.theguardian.com/business/rss |
| Technology | https://www.theguardian.com/technology/rss |
| Environment | https://www.theguardian.com/environment/rss |
| Science | https://www.theguardian.com/science/rss |
| Sport | https://www.theguardian.com/sport/rss |
| Culture | https://www.theguardian.com/culture/rss |

</details>

<details>
<summary><b>TheIndependent</b> · The Independent (5 feeds)</summary>

| Feed | URL |
|------|-----|
| World News | http://www.independent.co.uk/news/world/rss |
| UK | https://www.independent.co.uk/news/uk/rss |
| Europe | https://www.independent.co.uk/news/world/europe/rss |
| Business | https://www.independent.co.uk/news/business/rss |
| Sport | https://www.independent.co.uk/sport/rss |

</details>

<details>
<summary><b>DailyExpress</b> · Daily Express (56 feeds)</summary>

| Feed | URL |
|------|-----|
| News | https://www.express.co.uk/posts/rss/77/news |
| UK | https://www.express.co.uk/posts/rss/1/uk |
| World | https://www.express.co.uk/posts/rss/78/world |
| Weird | https://www.express.co.uk/posts/rss/80/weird |
| Royal | https://www.express.co.uk/posts/rss/106/royal |
| Politics | https://www.express.co.uk/posts/rss/139/politics |
| Science | https://www.express.co.uk/posts/rss/151/science |
| Weather | https://www.express.co.uk/posts/rss/153/weather |
| Nature | https://www.express.co.uk/posts/rss/128/nature |
| History | https://www.express.co.uk/posts/rss/141/history |
| Obituaries | https://www.express.co.uk/posts/rss/140/obituaries |
| Clarifications and Corrections | https://www.express.co.uk/posts/rss/149/clarificationsandcorrections |
| Showbiz & TV | https://www.express.co.uk/posts/rss/152/showbiztv |
| Celebrity News | https://www.express.co.uk/posts/rss/79/celebritynews |
| TV & Radio | https://www.express.co.uk/posts/rss/20/tvradio |
| Sport | https://www.express.co.uk/posts/rss/65/sport |
| Football | https://www.express.co.uk/posts/rss/67/football |
| Tennis | https://www.express.co.uk/posts/rss/72/tennis |
| F1 | https://www.express.co.uk/posts/rss/73/f1 |
| Rugby | https://www.express.co.uk/posts/rss/69/rugby |
| Boxing | https://www.express.co.uk/posts/rss/102/boxing |
| Golf | https://www.express.co.uk/posts/rss/71/golf |
| NFL | https://www.express.co.uk/posts/rss/172/nfl |
| UFC | https://www.express.co.uk/posts/rss/167/ufc |
| Cricket | https://www.express.co.uk/posts/rss/68/cricket |
| Other | https://www.express.co.uk/posts/rss/4/other |
| NBA | https://www.express.co.uk/posts/rss/170/nba |
| Racing | https://www.express.co.uk/posts/rss/74/racing |
| Express Comment | https://www.express.co.uk/posts/rss/41/expresscomment |
| Finance | https://www.express.co.uk/posts/rss/21/finance |
| City & Business | https://www.express.co.uk/posts/rss/22/citybusiness |
| Personal Finance | https://www.express.co.uk/posts/rss/23/personalfinance |
| The Crusader | https://www.express.co.uk/posts/rss/17/thecrusader |
| Retirement | https://www.express.co.uk/posts/rss/50/retirement |
| Travel | https://www.express.co.uk/posts/rss/132/travel |
| Cruise | https://www.express.co.uk/posts/rss/135/cruise |
| Activity Holidays | https://www.express.co.uk/posts/rss/133/activityholidays |
| Beach Holidays | https://www.express.co.uk/posts/rss/134/beachholidays |
| Short & City breaks | https://www.express.co.uk/posts/rss/136/shortcitybreaks |
| Travel News | https://www.express.co.uk/posts/rss/25/travelnews |
| Entertainment | https://www.express.co.uk/posts/rss/18/entertainment |
| Gaming | https://www.express.co.uk/posts/rss/143/gaming |
| Theatre | https://www.express.co.uk/posts/rss/38/theatre |
| Films | https://www.express.co.uk/posts/rss/36/films |
| Books | https://www.express.co.uk/posts/rss/39/books |
| Music | https://www.express.co.uk/posts/rss/35/music |
| Life & Style | https://www.express.co.uk/posts/rss/8/lifestyle |
| Life | https://www.express.co.uk/posts/rss/130/life |
| Style | https://www.express.co.uk/posts/rss/12/style |
| Health | https://www.express.co.uk/posts/rss/11/health |
| Cars | https://www.express.co.uk/posts/rss/24/cars |
| Garden | https://www.express.co.uk/posts/rss/13/garden |
| Property | https://www.express.co.uk/posts/rss/51/property |
| Food | https://www.express.co.uk/posts/rss/14/food |
| Tech | https://www.express.co.uk/posts/rss/59/tech |
| Diets | https://www.express.co.uk/posts/rss/126/diets |

</details>

<details>
<summary><b>DailyMirror</b> · Daily Mirror (1 feed)</summary>

| Feed | URL |
|------|-----|
| World News | http://www.mirror.co.uk/news/world-news/rss.xml |

</details>

<details>
<summary><b>SkyNews</b> · Sky News (9 feeds)</summary>

| Feed | URL |
|------|-----|
| Home | https://feeds.skynews.com/feeds/rss/home.xml |
| UK | https://feeds.skynews.com/feeds/rss/uk.xml |
| World | https://feeds.skynews.com/feeds/rss/world.xml |
| US | https://feeds.skynews.com/feeds/rss/us.xml |
| Business | https://feeds.skynews.com/feeds/rss/business.xml |
| Politics | https://feeds.skynews.com/feeds/rss/politics.xml |
| Technology | http://feeds.skynews.com/feeds/rss/technology.xml |
| Entertainment | https://feeds.skynews.com/feeds/rss/entertainment.xml |
| Strange News | https://feeds.skynews.com/feeds/rss/strange.xml |

</details>

<details>
<summary><b>economist</b> · The Economist (11 feeds)</summary>

| Feed | URL |
|------|-----|
| World News | https://www.economist.com/the-world-this-week/rss.xml |
| Europe | https://www.economist.com/europe/rss.xml |
| Britain | https://www.economist.com/britain/rss.xml |
| United States | https://www.economist.com/united-states/rss.xml |
| The Americas | https://www.economist.com/the-americas/rss.xml |
| Middle East and Africa | https://www.economist.com/middle-east-and-africa/rss.xml |
| Asia | https://www.economist.com/asia/rss.xml |
| China | https://www.economist.com/china/rss.xml |
| International | https://www.economist.com/international/rss.xml |
| Business | https://www.economist.com/business/rss.xml |
| Science and technology | https://www.economist.com/science-and-technology/rss.xml |

</details>

<details>
<summary><b>Carbon Brief</b> · Carbon Brief (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.carbonbrief.org/feed/ |

</details>

### 🇺🇸 United States (USA)

<details>
<summary><b>CNBC</b> · Consumer News and Business Channel (21 feeds)</summary>

| Feed | URL |
|------|-----|
| Top News | https://www.cnbc.com/id/100003114/device/rss/rss.html |
| World News | https://www.cnbc.com/id/100727362/device/rss/rss.html |
| US News | https://www.cnbc.com/id/15837362/device/rss/rss.html |
| Asia News | https://www.cnbc.com/id/19832390/device/rss/rss.html |
| Europe News | https://www.cnbc.com/id/19794221/device/rss/rss.html |
| Business | https://www.cnbc.com/id/10001147/device/rss/rss.html |
| Earnings | https://www.cnbc.com/id/15839135/device/rss/rss.html |
| Commentary | https://www.cnbc.com/id/100370673/device/rss/rss.html |
| Economy | https://www.cnbc.com/id/20910258/device/rss/rss.html |
| Finance | https://www.cnbc.com/id/10000664/device/rss/rss.html |
| Technology | https://www.cnbc.com/id/19854910/device/rss/rss.html |
| Politics | https://www.cnbc.com/id/10000113/device/rss/rss.html |
| Health Care | https://www.cnbc.com/id/10000108/device/rss/rss.html |
| Real Estate | https://www.cnbc.com/id/10000115/device/rss/rss.html |
| Wealth | https://www.cnbc.com/id/10001054/device/rss/rss.html |
| Autos | https://www.cnbc.com/id/10000101/device/rss/rss.html |
| Energy | https://www.cnbc.com/id/19836768/device/rss/rss.html |
| Media | https://www.cnbc.com/id/10000110/device/rss/rss.html |
| Retail | https://www.cnbc.com/id/10000116/device/rss/rss.html |
| Travel | https://www.cnbc.com/id/10000739/device/rss/rss.html |
| Small Business | https://www.cnbc.com/id/44877279/device/rss/rss.html |

</details>

<details>
<summary><b>NYT</b> · New York Times (21 feeds)</summary>

| Feed | URL |
|------|-----|
| World | https://www.nytimes.com/services/xml/rss/nyt/World.xml |
| Africa | https://rss.nytimes.com/services/xml/rss/nyt/Africa.xml |
| Americas | https://www.nytimes.com/services/xml/rss/nyt/Americas.xml |
| Asia Pacific | https://www.nytimes.com/services/xml/rss/nyt/AsiaPacific.xml |
| Europe | https://www.nytimes.com/services/xml/rss/nyt/Europe.xml |
| Middle East | https://www.nytimes.com/services/xml/rss/nyt/MiddleEast.xml |
| U.S. | https://www.nytimes.com/services/xml/rss/nyt/US.xml |
| Education | https://www.nytimes.com/services/xml/rss/nyt/Education.xml |
| Politics | https://www.nytimes.com/services/xml/rss/nyt/Politics.xml |
| N.Y./Region | https://www.nytimes.com/services/xml/rss/nyt/NYRegion.xml |
| Business | http://feeds.nytimes.com/nyt/rss/Business |
| Energy & Environment | https://rss.nytimes.com/services/xml/rss/nyt/EnergyEnvironment.xml |
| Economy | https://www.nytimes.com/services/xml/rss/nyt/Economy.xml |
| DealBook | https://www.nytimes.com/services/xml/rss/nyt/Dealbook.xml |
| Media & Advertising | https://www.nytimes.com/services/xml/rss/nyt/MediaandAdvertising.xml |
| Technology | http://feeds.nytimes.com/nyt/rss/Technology |
| Baseball | https://rss.nytimes.com/services/xml/rss/nyt/Baseball.xml |
| Golf | https://rss.nytimes.com/services/xml/rss/nyt/Golf.xml |
| Hockey | https://rss.nytimes.com/services/xml/rss/nyt/Hockey.xml |
| Soccer | https://rss.nytimes.com/services/xml/rss/nyt/Soccer.xml |
| Tennis | https://rss.nytimes.com/services/xml/rss/nyt/Tennis.xml |

</details>

<details>
<summary><b>Google</b> · Google News (1 feed)</summary>

| Feed | URL |
|------|-----|
| World | https://news.google.com/news/rss/headlines/section/topic/WORLD?ned=us&hl=en |

</details>

<details>
<summary><b>BuzzFeed</b> · BuzzFeed News (1 feed)</summary>

| Feed | URL |
|------|-----|
| World | https://www.buzzfeed.com/world.xml |

</details>

<details>
<summary><b>DefenceBlog</b> · Defence Blog (1 feed)</summary>

| Feed | URL |
|------|-----|
| All News | https://defence-blog.com/feed/ |

</details>

<details>
<summary><b>NPR</b> · National Public Radio (1 feed)</summary>

| Feed | URL |
|------|-----|
| World News | http://www.npr.org/rss/rss.php?id=1004 |

</details>

<details>
<summary><b>Time</b> · Time (10 feeds)</summary>

| Feed | URL |
|------|-----|
| Top Stories | http://feeds2.feedburner.com/time/topstories |
| Most Emailed | http://feeds2.feedburner.com/time/mostemailed |
| NewsFeed | http://feeds.feedburner.com/time/newsfeed |
| U.S. | http://feeds2.feedburner.com/time/nation |
| Swampland | http://feeds.feedburner.com/timeblogs/swampland |
| Business | http://feeds2.feedburner.com/time/business |
| Techland | http://feeds.feedburner.com/timeblogs/nerd_world |
| Healthland | http://feeds.feedburner.com/time/healthland |
| Science | http://feeds2.feedburner.com/time/scienceandhealth |
| Entertainment | http://feeds2.feedburner.com/time/entertainment |

</details>

<details>
<summary><b>CBS</b> · CBS (9 feeds)</summary>

| Feed | URL |
|------|-----|
| Top Stories | https://www.cbsnews.com/latest/rss/main |
| U.S. | https://www.cbsnews.com/latest/rss/us |
| Politics | https://www.cbsnews.com/latest/rss/politics |
| World | https://www.cbsnews.com/latest/rss/world |
| SciTech | https://www.cbsnews.com/latest/rss/tech |
| Health | https://www.cbsnews.com/latest/rss/health |
| Entertainment | https://www.cbsnews.com/latest/rss/entertainment |
| MoneyWatch | https://www.cbsnews.com/latest/rss/moneywatch |
| Opinion | https://www.cbsnews.com/feeds/rss/opinion.rss |

</details>

<details>
<summary><b>ABCNews</b> · American Broadcasting Company News (1 feed)</summary>

| Feed | URL |
|------|-----|
| Breaking News | http://feeds.abcnews.com/abcnews/topstories |

</details>

<details>
<summary><b>Vox</b> · Vox News (1 feed)</summary>

| Feed | URL |
|------|-----|
| World News | http://www.vox.com/rss/index.xml |

</details>

<details>
<summary><b>RawStory</b> · Raw Story (1 feed)</summary>

| Feed | URL |
|------|-----|
| World News | https://www.rawstory.com/category/world/feed/ |

</details>

<details>
<summary><b>WashingtonTimes</b> · Washington Times (5 feeds)</summary>

| Feed | URL |
|------|-----|
| Culture | https://www.washingtontimes.com/rss/headlines/culture/ |
| Opinion | https://www.washingtontimes.com/rss/headlines/opinion/ |
| Sports | https://www.washingtontimes.com/rss/headlines/sports/ |
| Advocacy | https://www.washingtontimes.com/rss/headlines/advocacy/ |
| All News | https://www.washingtontimes.com/rss/headlines/news/ |

</details>

<details>
<summary><b>TheSeattleTimes</b> · The Seattle Times (7 feeds)</summary>

| Feed | URL |
|------|-----|
| All Seatle News | https://www.seattletimes.com/seattle-news/feed/ |
| All Nation and World | https://www.seattletimes.com/nation-world/feed/ |
| All Business | https://www.seattletimes.com/business/feed/ |
| All Sports | https://www.seattletimes.com/sports/feed/ |
| All Entertainment | https://www.seattletimes.com/entertainment/feed/ |
| All Life | https://www.seattletimes.com/life/feed/ |
| All Opinion | https://www.seattletimes.com/opinion/feed/ |

</details>

<details>
<summary><b>CBN</b> · CBN News (6 feeds)</summary>

| Feed | URL |
|------|-----|
| RSS | https://www1.cbn.com/rss-cbn-articles-cbnnews.xml |
| RSS - Inside Israel | https://www1.cbn.com/rss-cbn-news-insideisrael.xml |
| RSS - Politics | https://www1.cbn.com/rss-cbn-news-politics.xml |
| RSS - Christian World News | https://www1.cbn.com/rss-cbn-news-christianworldnews.xml |
| RSS - Health and Science | https://www1.cbn.com/rss-cbn-news-health.xml |
| RSS - Finance | https://www1.cbn.com/rss-cbn-news-finance.xml |

</details>

<details>
<summary><b>fox</b> · Fox News (12 feeds)</summary>

| Feed | URL |
|------|-----|
| Latest Headlines | http://feeds.foxnews.com/foxnews/latest |
| Most Popular | http://feeds.foxnews.com/foxnews/most-popular |
| Entertainment | http://feeds.foxnews.com/foxnews/entertainment |
| Health | http://feeds.foxnews.com/foxnews/health |
| Lifestyle | http://feeds.foxnews.com/foxnews/section/lifestyle |
| Opinion | http://feeds.foxnews.com/foxnews/opinion |
| Politics | http://feeds.foxnews.com/foxnews/politics |
| Science | http://feeds.foxnews.com/foxnews/science |
| Tech | http://feeds.foxnews.com/foxnews/tech |
| Travel | http://feeds.foxnews.com/foxnews/internal/travel/mixed |
| U.S. | http://feeds.foxnews.com/foxnews/national |
| World | http://feeds.foxnews.com/foxnews/world |

</details>

<details>
<summary><b>nbcnews</b> · NBC News (1 feed)</summary>

| Feed | URL |
|------|-----|
| All | http://feeds.nbcnews.com/nbcnews/public/news |

</details>

<details>
<summary><b>HUFFPOST</b> · Huffington Post (21 feeds)</summary>

| Feed | URL |
|------|-----|
| Celebrity | https://www.huffpost.com/section/celebrity/feed |
| Entertainment | https://www.huffpost.com/section/entertainment/feed |
| Environment | https://www.huffpost.com/section/green/feed |
| Health | https://www.huffpost.com/section/health/feed |
| HuffPost Personal | https://www.huffpost.com/section/huffpost-personal/feed |
| Media | https://www.huffpost.com/section/media/feed |
| Money | https://www.huffpost.com/section/money/feed |
| Politics | https://www.huffpost.com/section/politics/feed |
| Relationships | https://www.huffpost.com/section/relationships/feed |
| Religion | https://www.huffpost.com/section/religion/feed |
| Science | https://www.huffpost.com/section/science/feed |
| Sports | https://www.huffpost.com/section/sports/feed |
| Style & Beauty | https://www.huffpost.com/section/style/feed |
| TV & Film | https://www.huffpost.com/section/tv/feed |
| Tech | https://www.huffpost.com/section/technology/feed |
| Travel | https://www.huffpost.com/section/travel/feed |
| U.S. News | https://www.huffpost.com/section/us-news/feed |
| Weird News | https://www.huffpost.com/section/weird-news/feed |
| Wellness | https://www.huffpost.com/section/healthy-living/feed |
| Women | https://www.huffpost.com/section/women/feed |
| World News | https://www.huffpost.com/section/world-news/feed |

</details>

<details>
<summary><b>The Atlantic</b> · The Atlantic (1 feed)</summary>

| Feed | URL |
|------|-----|
| All | https://www.theatlantic.com/feed/all/ |

</details>

<details>
<summary><b>Baltimore Banner</b> · The Baltimore Banner (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.thebaltimorebanner.com/arc/outboundfeeds/rss/ |

</details>

<details>
<summary><b>Axios</b> · Axios (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.axios.com/feeds/feed.rss |

</details>

<details>
<summary><b>Business Insider</b> · Business Insider (1 feed)</summary>

| Feed | URL |
|------|-----|
| All | https://feeds.businessinsider.com/custom/all |

</details>

<details>
<summary><b>Courthouse News</b> · Courthouse News Service (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.courthousenews.com/feed/ |

</details>

<details>
<summary><b>Fast Company</b> · Fast Company (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.fastcompany.com/latest/rss |

</details>

<details>
<summary><b>Grist</b> · Grist (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://grist.org/feed/ |

</details>

<details>
<summary><b>Heatmap</b> · Heatmap News (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://heatmap.news/feeds/feed.rss |

</details>

<details>
<summary><b>KFF Health News</b> · KFF Health News (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://kffhealthnews.org/feed/ |

</details>

<details>
<summary><b>Live Science</b> · Live Science (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.livescience.com/feeds.xml |

</details>

<details>
<summary><b>Nieman Lab</b> · Nieman Journalism Lab (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.niemanlab.org/feed/ |

</details>

<details>
<summary><b>ProPublica</b> · ProPublica (1 feed)</summary>

| Feed | URL |
|------|-----|
| Main | https://www.propublica.org/feeds/propublica/main |

</details>

<details>
<summary><b>Reason</b> · Reason (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://reason.com/feed/ |

</details>

<details>
<summary><b>SCOTUSblog</b> · SCOTUSblog (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.scotusblog.com/feed/ |

</details>

<details>
<summary><b>Stateline</b> · Stateline (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://stateline.org/feed/ |

</details>

<details>
<summary><b>MIT Technology Review</b> · MIT Technology Review (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.technologyreview.com/feed/ |

</details>

<details>
<summary><b>The Intercept</b> · The Intercept (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://theintercept.com/feed/?rss |

</details>

<details>
<summary><b>Tom's Hardware</b> · Tom's Hardware (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://www.tomshardware.com/feeds.xml |

</details>

<details>
<summary><b>VTDigger</b> · VTDigger (1 feed)</summary>

| Feed | URL |
|------|-----|
| Latest | https://vtdigger.org/feed/ |

</details>


