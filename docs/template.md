# RSS-news-list (Open Data)
A carefully curated list of news sources that provide [RSS](https://en.wikipedia.org/wiki/RSS) news feeds.

> Currently the list contains **{URL_count}** feed URLs from **{source_count}** distinct news sources in **{country_count}** countries, and **you can help** to add even more!

**Contents:** [Growth](#growth) · [Data URLs](#data-urls) · [Data properties](#data-properties) · [Contribute](#contribute) · [News list](#news-list)

## Growth
Number of feed URLs in the list over time:

{growth_chart}

## Data URLs
Download the full list in your preferred format, straight from your browser or any other project:

| Format | URL |
|--------|-----|
| JSON | [news_list.json](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.json) |
| XML | [news_list.xml](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.xml) |
| CSV | [news_list.csv](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.csv) |
| YML | [news_list.yml](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.yml) |
| OPML | [news_list.opml](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/news_list.opml) |

### Import into a feed reader
[OPML](https://en.wikipedia.org/wiki/OPML) files can be imported straight into most feed readers (Feedly, Inoreader, NetNewsWire, Thunderbird, Miniflux, FreshRSS, ...).
`news_list.opml` contains every feed, with one folder per country. To import the feeds of a single country only, use that country's file in [`data/opml/`](https://github.com/vandenbroucke/rss-news-list/tree/master/data/opml), e.g. [`BEL.opml`](https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/opml/BEL.opml); every country also links to its file in the [News list](#news-list) table.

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

| Country | Sources | Feeds | OPML |
|---------|--------:|------:|------|
{country_overview}

{news_list}
