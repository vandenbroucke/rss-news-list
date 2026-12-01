const   fs = require('fs'),
        json2yaml = require('json2yaml'),
        json2csv = require('json2csv').Parser,
        json2csvParser = new json2csv(),
        json2xml = require('xml-js'),
        template_format = require("string-template");

// File paths
const   input_path = "./data/root.json",
        output_file_name="news_list",
        output_path="./data/",
        history_path="./data/history.json",
        input_template_path="./docs/template.md",
        output_template_path="./README.md",
        opml_base_url="https://raw.githubusercontent.com/vandenbroucke/rss-news-list/master/data/opml/";

/**
 * Helper function for grouping array objects
 */
const  groupBy = function(xs, key) {
    return xs.reduce(function(rv, x) {
      (rv[x[key]] = rv[x[key]] || []).push(x);
      return rv;
    }, {});
  };

/**
 *  Converts a given json dataset to [YAML,CSV,XML,OPML] and writes it as seperate files
 * @param {Array} input_js Array of objects containing RSS news source information.
 */


function generate_data_files(input_js){
    let JSON_data = JSON.stringify(input_js),
        YAML_data = json2yaml.stringify(input_js),
        CSV_data = json2csvParser.parse(input_js),
        // A valid XML document needs a single root element; every entry becomes a <feed> inside <feeds>.
        XML_data = json2xml.js2xml({
            _declaration: { _attributes: { version: "1.0", encoding: "UTF-8" } },
            feeds: { feed: input_js }
        },{compact: true, ignoreComment: true, spaces: 4});

    let filePath = output_path+output_file_name;

    fs.writeFile(filePath+".json",JSON_data,write_file_cb);
    fs.writeFile(filePath+".yml",YAML_data,write_file_cb);
    fs.writeFile(filePath+".csv",CSV_data,write_file_cb);
    fs.writeFile(filePath+".xml",XML_data,write_file_cb);

    generate_opml_files(input_js);
}

/**
 * Escapes text for use inside an XML attribute value.
 * @param {String} text Text to escape.
 */
function xml_attr(text){
    return String(text).trim()
        .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
        .replace(/"/g,"&quot;").replace(/'/g,"&apos;");
}

/**
 * Builds an OPML 2.0 document with one folder (outline) per country holding that country's feeds.
 * Folders are only one level deep, because several feed readers flatten or drop deeper nesting.
 * @param {String} title Title of the document.
 * @param {Array} country_groups [country_code, sources] pairs, as returned by group_by_country.
 */
function build_opml(title, country_groups){
    let lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<opml version="2.0">',
        '    <head>',
        `        <title>${xml_attr(title)}</title>`,
        '        <docs>https://opml.org/spec2.opml</docs>',
        '    </head>',
        '    <body>'
    ];
    for (const [country_code, sources] of country_groups) {
        let folder = xml_attr(country_title(country_code));
        lines.push(`        <outline text="${folder}" title="${folder}">`);
        sources.forEach(s => {
            let feed_title = xml_attr(`${s.src_name_long.trim()} - ${s.name.trim()}`);
            lines.push(`            <outline type="rss" text="${feed_title}" title="${feed_title}" xmlUrl="${xml_attr(s.URL)}"/>`);
        });
        lines.push('        </outline>');
    }
    lines.push('    </body>', '</opml>', '');
    return lines.join("\n");
}

/**
 * Writes the full list as one OPML file, plus one OPML file per country in data/opml/ (named after the country code).
 * Files of countries that are no longer in the list are removed.
 * @param {Array} input_js Array of objects containing RSS news source information.
 */
function generate_opml_files(input_js){
    let groups = group_by_country(input_js),
        opml_dir = output_path+"opml/";

    fs.writeFile(output_path+output_file_name+".opml", build_opml("RSS-news-list: all news feeds", groups), write_file_cb);

    fs.mkdirSync(opml_dir, { recursive: true });
    let written = new Set();
    for (const group of groups) {
        let file_name = `${group[0]}.opml`;
        written.add(file_name);
        fs.writeFileSync(opml_dir+file_name, build_opml(`RSS-news-list: news feeds from ${country_title(group[0])}`, [group]));
    }
    fs.readdirSync(opml_dir)
        .filter(f => f.endsWith(".opml") && !written.has(f))
        .forEach(f => fs.unlinkSync(opml_dir+f));
}

/**
 * Write callback function for simple file write output.
 * @param {Object} err Error object returned from callback if writing of the file did not succeed.
 */
function write_file_cb(err){
    if (err) throw err;
}

// Readable names and ISO 3166-1 alpha-2 codes (used for the flag emoji) for the alpha-3 codes used in the list.
// Unknown codes fall back to the code itself, without a flag.
const countries = {
    AFG: { name: "Afghanistan", alpha2: "AF" },
    AGO: { name: "Angola", alpha2: "AO" },
    ALB: { name: "Albania", alpha2: "AL" },
    AND: { name: "Andorra", alpha2: "AD" },
    ARE: { name: "United Arab Emirates", alpha2: "AE" },
    ARG: { name: "Argentina", alpha2: "AR" },
    ARM: { name: "Armenia", alpha2: "AM" },
    ATG: { name: "Antigua and Barbuda", alpha2: "AG" },
    AUS: { name: "Australia", alpha2: "AU" },
    AUT: { name: "Austria", alpha2: "AT" },
    AZE: { name: "Azerbaijan", alpha2: "AZ" },
    BDI: { name: "Burundi", alpha2: "BI" },
    BEL: { name: "Belgium", alpha2: "BE" },
    BEN: { name: "Benin", alpha2: "BJ" },
    BFA: { name: "Burkina Faso", alpha2: "BF" },
    BGD: { name: "Bangladesh", alpha2: "BD" },
    BGR: { name: "Bulgaria", alpha2: "BG" },
    BHR: { name: "Bahrain", alpha2: "BH" },
    BHS: { name: "Bahamas", alpha2: "BS" },
    BIH: { name: "Bosnia and Herzegovina", alpha2: "BA" },
    BLR: { name: "Belarus", alpha2: "BY" },
    BLZ: { name: "Belize", alpha2: "BZ" },
    BOL: { name: "Bolivia", alpha2: "BO" },
    BRA: { name: "Brazil", alpha2: "BR" },
    BRB: { name: "Barbados", alpha2: "BB" },
    BRN: { name: "Brunei", alpha2: "BN" },
    BTN: { name: "Bhutan", alpha2: "BT" },
    BWA: { name: "Botswana", alpha2: "BW" },
    CAF: { name: "Central African Republic", alpha2: "CF" },
    CAN: { name: "Canada", alpha2: "CA" },
    CHE: { name: "Switzerland", alpha2: "CH" },
    CHL: { name: "Chile", alpha2: "CL" },
    CHN: { name: "China", alpha2: "CN" },
    CIV: { name: "Côte d'Ivoire", alpha2: "CI" },
    CMR: { name: "Cameroon", alpha2: "CM" },
    COD: { name: "Democratic Republic of the Congo", alpha2: "CD" },
    COG: { name: "Republic of the Congo", alpha2: "CG" },
    COL: { name: "Colombia", alpha2: "CO" },
    COM: { name: "Comoros", alpha2: "KM" },
    CPV: { name: "Cabo Verde", alpha2: "CV" },
    CRI: { name: "Costa Rica", alpha2: "CR" },
    CUB: { name: "Cuba", alpha2: "CU" },
    CYP: { name: "Cyprus", alpha2: "CY" },
    CZE: { name: "Czechia", alpha2: "CZ" },
    DEU: { name: "Germany", alpha2: "DE" },
    DJI: { name: "Djibouti", alpha2: "DJ" },
    DMA: { name: "Dominica", alpha2: "DM" },
    DNK: { name: "Denmark", alpha2: "DK" },
    DOM: { name: "Dominican Republic", alpha2: "DO" },
    DZA: { name: "Algeria", alpha2: "DZ" },
    ECU: { name: "Ecuador", alpha2: "EC" },
    EGY: { name: "Egypt", alpha2: "EG" },
    ERI: { name: "Eritrea", alpha2: "ER" },
    ESP: { name: "Spain", alpha2: "ES" },
    EST: { name: "Estonia", alpha2: "EE" },
    ETH: { name: "Ethiopia", alpha2: "ET" },
    FIN: { name: "Finland", alpha2: "FI" },
    FJI: { name: "Fiji", alpha2: "FJ" },
    FRA: { name: "France", alpha2: "FR" },
    GAB: { name: "Gabon", alpha2: "GA" },
    GBR: { name: "United Kingdom", alpha2: "GB" },
    GEO: { name: "Georgia", alpha2: "GE" },
    GHA: { name: "Ghana", alpha2: "GH" },
    GIN: { name: "Guinea", alpha2: "GN" },
    GMB: { name: "Gambia", alpha2: "GM" },
    GNB: { name: "Guinea-Bissau", alpha2: "GW" },
    GNQ: { name: "Equatorial Guinea", alpha2: "GQ" },
    GRC: { name: "Greece", alpha2: "GR" },
    GRD: { name: "Grenada", alpha2: "GD" },
    GTM: { name: "Guatemala", alpha2: "GT" },
    GUY: { name: "Guyana", alpha2: "GY" },
    HND: { name: "Honduras", alpha2: "HN" },
    HRV: { name: "Croatia", alpha2: "HR" },
    HTI: { name: "Haiti", alpha2: "HT" },
    HUN: { name: "Hungary", alpha2: "HU" },
    IDN: { name: "Indonesia", alpha2: "ID" },
    IND: { name: "India", alpha2: "IN" },
    IRL: { name: "Ireland", alpha2: "IE" },
    IRN: { name: "Iran", alpha2: "IR" },
    IRQ: { name: "Iraq", alpha2: "IQ" },
    ISL: { name: "Iceland", alpha2: "IS" },
    ISR: { name: "Israel", alpha2: "IL" },
    ITA: { name: "Italy", alpha2: "IT" },
    JAM: { name: "Jamaica", alpha2: "JM" },
    JOR: { name: "Jordan", alpha2: "JO" },
    JPN: { name: "Japan", alpha2: "JP" },
    KAZ: { name: "Kazakhstan", alpha2: "KZ" },
    KEN: { name: "Kenya", alpha2: "KE" },
    KGZ: { name: "Kyrgyzstan", alpha2: "KG" },
    KHM: { name: "Cambodia", alpha2: "KH" },
    KNA: { name: "Saint Kitts and Nevis", alpha2: "KN" },
    KOR: { name: "South Korea", alpha2: "KR" },
    KWT: { name: "Kuwait", alpha2: "KW" },
    LAO: { name: "Laos", alpha2: "LA" },
    LBN: { name: "Lebanon", alpha2: "LB" },
    LBR: { name: "Liberia", alpha2: "LR" },
    LBY: { name: "Libya", alpha2: "LY" },
    LCA: { name: "Saint Lucia", alpha2: "LC" },
    LIE: { name: "Liechtenstein", alpha2: "LI" },
    LKA: { name: "Sri Lanka", alpha2: "LK" },
    LSO: { name: "Lesotho", alpha2: "LS" },
    LTU: { name: "Lithuania", alpha2: "LT" },
    LUX: { name: "Luxembourg", alpha2: "LU" },
    LVA: { name: "Latvia", alpha2: "LV" },
    MAR: { name: "Morocco", alpha2: "MA" },
    MCO: { name: "Monaco", alpha2: "MC" },
    MDA: { name: "Moldova", alpha2: "MD" },
    MDG: { name: "Madagascar", alpha2: "MG" },
    MDV: { name: "Maldives", alpha2: "MV" },
    MEX: { name: "Mexico", alpha2: "MX" },
    MHL: { name: "Marshall Islands", alpha2: "MH" },
    MKD: { name: "North Macedonia", alpha2: "MK" },
    MLI: { name: "Mali", alpha2: "ML" },
    MLT: { name: "Malta", alpha2: "MT" },
    MMR: { name: "Myanmar", alpha2: "MM" },
    MNE: { name: "Montenegro", alpha2: "ME" },
    MNG: { name: "Mongolia", alpha2: "MN" },
    MOZ: { name: "Mozambique", alpha2: "MZ" },
    MRT: { name: "Mauritania", alpha2: "MR" },
    MUS: { name: "Mauritius", alpha2: "MU" },
    MWI: { name: "Malawi", alpha2: "MW" },
    MYS: { name: "Malaysia", alpha2: "MY" },
    NAM: { name: "Namibia", alpha2: "NA" },
    NER: { name: "Niger", alpha2: "NE" },
    NGA: { name: "Nigeria", alpha2: "NG" },
    NIC: { name: "Nicaragua", alpha2: "NI" },
    NLD: { name: "Netherlands", alpha2: "NL" },
    NOR: { name: "Norway", alpha2: "NO" },
    NPL: { name: "Nepal", alpha2: "NP" },
    NZL: { name: "New Zealand", alpha2: "NZ" },
    OMN: { name: "Oman", alpha2: "OM" },
    PAK: { name: "Pakistan", alpha2: "PK" },
    PAN: { name: "Panama", alpha2: "PA" },
    PER: { name: "Peru", alpha2: "PE" },
    PHL: { name: "Philippines", alpha2: "PH" },
    PLW: { name: "Palau", alpha2: "PW" },
    PNG: { name: "Papua New Guinea", alpha2: "PG" },
    POL: { name: "Poland", alpha2: "PL" },
    PRT: { name: "Portugal", alpha2: "PT" },
    PRY: { name: "Paraguay", alpha2: "PY" },
    QAT: { name: "Qatar", alpha2: "QA" },
    ROU: { name: "Romania", alpha2: "RO" },
    RUS: { name: "Russia", alpha2: "RU" },
    RWA: { name: "Rwanda", alpha2: "RW" },
    SAU: { name: "Saudi Arabia", alpha2: "SA" },
    SDN: { name: "Sudan", alpha2: "SD" },
    SEN: { name: "Senegal", alpha2: "SN" },
    SGP: { name: "Singapore", alpha2: "SG" },
    SLB: { name: "Solomon Islands", alpha2: "SB" },
    SLE: { name: "Sierra Leone", alpha2: "SL" },
    SLV: { name: "El Salvador", alpha2: "SV" },
    SMR: { name: "San Marino", alpha2: "SM" },
    SOM: { name: "Somalia", alpha2: "SO" },
    SRB: { name: "Serbia", alpha2: "RS" },
    SSD: { name: "South Sudan", alpha2: "SS" },
    STP: { name: "São Tomé and Príncipe", alpha2: "ST" },
    SUR: { name: "Suriname", alpha2: "SR" },
    SVK: { name: "Slovakia", alpha2: "SK" },
    SVN: { name: "Slovenia", alpha2: "SI" },
    SWE: { name: "Sweden", alpha2: "SE" },
    SWZ: { name: "Eswatini", alpha2: "SZ" },
    SYC: { name: "Seychelles", alpha2: "SC" },
    SYR: { name: "Syria", alpha2: "SY" },
    TCD: { name: "Chad", alpha2: "TD" },
    TGO: { name: "Togo", alpha2: "TG" },
    THA: { name: "Thailand", alpha2: "TH" },
    TJK: { name: "Tajikistan", alpha2: "TJ" },
    TKM: { name: "Turkmenistan", alpha2: "TM" },
    TLS: { name: "Timor-Leste", alpha2: "TL" },
    TON: { name: "Tonga", alpha2: "TO" },
    TTO: { name: "Trinidad and Tobago", alpha2: "TT" },
    TUN: { name: "Tunisia", alpha2: "TN" },
    TUR: { name: "Türkiye", alpha2: "TR" },
    TZA: { name: "Tanzania", alpha2: "TZ" },
    UGA: { name: "Uganda", alpha2: "UG" },
    UKR: { name: "Ukraine", alpha2: "UA" },
    URY: { name: "Uruguay", alpha2: "UY" },
    USA: { name: "United States", alpha2: "US" },
    UZB: { name: "Uzbekistan", alpha2: "UZ" },
    VCT: { name: "Saint Vincent and the Grenadines", alpha2: "VC" },
    VEN: { name: "Venezuela", alpha2: "VE" },
    VNM: { name: "Vietnam", alpha2: "VN" },
    VUT: { name: "Vanuatu", alpha2: "VU" },
    WSM: { name: "Samoa", alpha2: "WS" },
    YEM: { name: "Yemen", alpha2: "YE" },
    ZAF: { name: "South Africa", alpha2: "ZA" },
    ZMB: { name: "Zambia", alpha2: "ZM" },
    ZWE: { name: "Zimbabwe", alpha2: "ZW" }
};

/**
 * Returns the title of a country, for example: United Kingdom (GBR)
 * @param {String} country_code ISO 3166-1 alpha-3 Country code.
 */
function country_title(country_code){
    return countries[country_code] ? `${countries[country_code].name} (${country_code})` : country_code;
}

/**
 * Returns the title of a country prefixed with its flag emoji, for example: 🇬🇧 United Kingdom (GBR)
 * The flag is built from the two regional indicator symbols matching the alpha-2 code.
 * @param {String} country_code ISO 3166-1 alpha-3 Country code.
 */
function country_heading(country_code){
    if (!countries[country_code]) return country_title(country_code);

    let flag = [...countries[country_code].alpha2]
        .map(c => String.fromCodePoint(0x1F1E6 + c.charCodeAt(0) - 65))
        .join("");
    return `${flag} ${country_title(country_code)}`;
}

/**
 * Converts a heading title to the anchor GitHub generates for it.
 * Emoji are dropped but their trailing space is kept, so "🇬🇧 United Kingdom (GBR)" becomes "-united-kingdom-gbr".
 * @param {String} title Heading title.
 */
function heading_anchor(title){
    return title.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,"").replace(/\s/g,"-");
}

/**
 * Makes text safe to use inside a markdown table cell.
 * @param {String} text Cell text.
 */
function table_cell(text){
    return text.trim().replace(/\|/g,"\\|");
}

/**
 * Groups news sources by country, sorted by country title.
 * @param {Array} input_js Array of objects containing RSS news source information.
 * @returns {Array} [country_code, sources] pairs.
 */
function group_by_country(input_js){
    return Object.entries(groupBy(input_js,"src_country"))
        .sort(([a],[b]) => country_title(a).localeCompare(country_title(b)));
}

/**
 * Generates a markdown table body with the number of sources and feeds per country.
 * @param {Array} input_js Array of objects containing RSS news source information.
 */
function generate_country_overview_markdown(input_js){
    return group_by_country(input_js).map(([country_code, sources]) => {
        let title = country_heading(country_code),
            source_count = Object.keys(groupBy(sources,"src_name_short")).length;
        return `| [${title}](#${heading_anchor(title)}) | ${source_count} | ${sources.length} | [${country_code}.opml](${opml_base_url}${country_code}.opml) |`;
    }).join("\n");
}

/**
 * Generates markdown string of news sources grouped by country, with a collapsible feed table per source.
 * @param {Array} input_js Array of objects containing RSS news source information.
 */
function generate_news_list_markdown(input_js){
    let markdown_list ="";

    for (const [country_code, country_sources] of group_by_country(input_js)) {
        markdown_list+= `### ${country_heading(country_code)}\n\n`;

        for (const [source_name_short, sources] of Object.entries(groupBy(country_sources,"src_name_short"))) {
            let feed_label = sources.length === 1 ? "feed" : "feeds";

            markdown_list+= `<details>\n<summary><b>${source_name_short.trim()}</b> · ${sources[0].src_name_long.trim()} (${sources.length} ${feed_label})</summary>\n\n`;
            markdown_list+= "| Feed | URL |\n|------|-----|\n";

            sources.forEach(s => {
                markdown_list+= `| ${table_cell(s.name)} | ${s.URL} |\n`;
            });

            markdown_list+= "\n</details>\n\n";
        }
    }

    return markdown_list;
}

/**
 * Records today's feed count in the history file when it differs from the last recorded count.
 * Several runs on the same day keep only the last count of that day.
 * @param {Array} input_js Array of objects containing RSS news source information.
 * @returns {Array} History entries ({date, feed_count}) sorted by date.
 */
function update_history(input_js){
    let history = fs.existsSync(history_path) ? JSON.parse(fs.readFileSync(history_path,"utf-8")) : [],
        today = new Date().toISOString().slice(0,10),
        last = history[history.length-1];

    if (!last || last.feed_count !== input_js.length) {
        if (last && last.date === today) history.pop();
        history.push({ date: today, feed_count: input_js.length });
        fs.writeFileSync(history_path, JSON.stringify(history,null,2)+"\n");
    }
    return history;
}

/**
 * Generates a Mermaid line chart (rendered natively by GitHub) of the number of feeds over time.
 * Mermaid spaces line points evenly, so the history is sampled once per month (the count at the end
 * of each month) on a numeric year axis; that way the horizontal distance matches the time that passed.
 * @param {Array} history History entries ({date, feed_count}) sorted by date.
 */
function generate_growth_chart_markdown(history){
    let max = Math.max(...history.map(h => h.feed_count)),
        y_max = Math.ceil(max*1.1/100)*100,
        month_index = date => Number(date.slice(0,4))*12 + Number(date.slice(5,7)) - 1,
        first = month_index(history[0].date),
        last = month_index(history[history.length-1].date),
        counts = [];

    for (let m = first, i = 0; m <= last; m++) {
        while (i+1 < history.length && month_index(history[i+1].date) <= m) i++;
        counts.push(history[i].feed_count);
    }

    // Each month is plotted at year + month/12, rounded to keep the axis bounds short.
    let year_value = m => Math.round(m/12*1000)/1000;

    return [
        "```mermaid",
        "xychart-beta",
        `    x-axis "Year" ${year_value(first)} --> ${year_value(last)}`,
        `    y-axis "Feeds" 0 --> ${y_max}`,
        "    line [" + counts.join(", ") + "]",
        "```"
    ].join("\n");
}

/**
 * Warns about entries without a date_added property, so they can be fixed before merging.
 * @param {Array} input_js Array of objects containing RSS news source information.
 */
function check_date_added(input_js){
    let missing = input_js.filter(s => !/^\d{4}-\d{2}-\d{2}$/.test(s.date_added || ""));
    if (missing.length) {
        console.warn(`Warning: ${missing.length} entries have no valid date_added (YYYY-MM-DD):`);
        missing.forEach(s => console.warn(`  ${s.src_name_short} - ${s.name} (${s.URL})`));
    }
}

/**
 * Processes an array of news sources to provide metrics and format into a readable documentation file.
 * @param {Array} input_js Array of objects containing RSS news source information.
 */
function generate_documentation(input_js){
    let [URL_count,source_count] = get_metrics_from_list(input_js);
    let template_text ="";
    //Load in template documentation.
    fs.readFile(input_template_path,"utf-8",function(err,t_text){
        if(err)throw err;    
        template_text = t_text;
        
        let filled_text =  template_format(template_text,{
            URL_count:URL_count,
            source_count:source_count,
            country_count:group_by_country(input_js).length,
            growth_chart:generate_growth_chart_markdown(update_history(input_js)),
            country_overview:generate_country_overview_markdown(input_js),
            news_list:generate_news_list_markdown(input_js)
        })            

        fs.writeFile(output_template_path,filled_text,write_file_cb);
    });
}

/**
 * Counts the feeds and the distinct news sources.
 * A source is identified by its country and short name, because different outlets in different
 * countries can share a short name (e.g. "Nation" in Kenya and in Malawi).
 * @param {Array} input_js  Array of objects containing RSS news source information.
 * @returns {Array} [0] => count of feed URLs, [1] => count of distinct sources.
 */
function get_metrics_from_list(input_js){
    let unique_sources = new Set(input_js.map(s => `${s.src_country}|${s.src_name_short.trim()}`));
    return [input_js.length, unique_sources.size];
}

//Read in the input data and start conversion if there were no errors
fs.readFile(input_path,function(err,root_data){
    if(err)throw err;    
    let json_root_data =  JSON.parse(root_data);
    check_date_added(json_root_data);
    generate_data_files(json_root_data);
    generate_documentation(json_root_data);
});