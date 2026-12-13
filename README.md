<p align="center">
  <a href="https://hotelcorporatecodes.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
      <img src="assets/hero-light.svg" alt="Hotel Corporate Codes: 290 corporate rate codes across 10 hotel groups, source-linked and machine-readable" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://hotelcorporatecodes.com"><img alt="live site" src="https://img.shields.io/badge/Live_Site-hotelcorporatecodes.com-12466E?style=flat-square&labelColor=0B1F33"></a>
  <a href="https://www.npmjs.com/package/@adsorgcn/hotel-corporate-codes"><img alt="npm version" src="https://img.shields.io/npm/v/%40adsorgcn%2Fhotel-corporate-codes?style=flat-square&color=12466E&labelColor=0B1F33"></a>
  <a href="https://doi.org/10.5281/zenodo.24061854"><img alt="Zenodo DOI" src="https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24061854-2E8B57?style=flat-square&labelColor=0B1F33"></a>
  <a href="https://hotelcorporatecodes.com/.well-known/mcp.json"><img alt="MCP server" src="https://img.shields.io/badge/MCP-hotelcorporatecodes.com%2Fmcp-F0B657?style=flat-square&labelColor=0B1F33"></a>
  <a href="https://github.com/adsorgcn/hotel-corporate-codes/releases"><img alt="data releases" src="https://img.shields.io/github/v/tag/adsorgcn/hotel-corporate-codes?filter=data-*&label=data%20release&style=flat-square&color=F0B657&labelColor=0B1F33"></a>
  <a href="https://www.youtube.com/@hotelcorporatecodes"><img alt="YouTube channel" src="https://img.shields.io/badge/YouTube-%40hotelcorporatecodes-12466E?style=flat-square&logo=youtube&logoColor=white&labelColor=0B1F33"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/adsorgcn/hotel-corporate-codes?style=flat-square&color=12466E&labelColor=0B1F33"></a>
</p>

<p align="center">
  The open reference dataset behind <a href="https://hotelcorporatecodes.com"><b>hotelcorporatecodes.com</b></a>.<br>
  Every record maps an organization's corporate rate code to a hotel group as plain JSON you can <code>require()</code>, query via MCP, or browse online.<br>
  Unknown values stay <code>null</code>. Nothing is invented to fill a cell.<br>
  <sub>The original HotelCorporateCodes.com. Independent, not affiliated with any hotel group.</sub>
</p>

<p align="center">
  <sub>
    <b>Brand Booking Guides:</b>
    <a href="https://hotelcorporatecodes.com/marriott-corporate-codes">Marriott</a> &middot;
    <a href="https://hotelcorporatecodes.com/hilton-corporate-codes">Hilton</a> &middot;
    <a href="https://hotelcorporatecodes.com/ihg-corporate-codes">IHG</a> &middot;
    <a href="https://hotelcorporatecodes.com/hyatt-corporate-codes">Hyatt</a> &middot;
    <a href="https://hotelcorporatecodes.com/wyndham-codes">Wyndham</a> &middot;
    <a href="https://hotelcorporatecodes.com/radisson-corporate-codes">Radisson</a> &middot;
    <a href="https://hotelcorporatecodes.com/best-western-codes">Best Western</a> &middot;
    <a href="https://hotelcorporatecodes.com/choice-hotels-codes">Choice</a> &middot;
    <a href="https://hotelcorporatecodes.com/accor-codes">Accor</a> &middot;
    <a href="https://hotelcorporatecodes.com/omni-corporate-codes">Omni</a> &middot;
    <a href="https://hotelcorporatecodes.com/car-rental-codes">Car Rentals</a>
  </sub>
</p>

<br>

<!-- stats:start -->

<table align="center">
  <tr>
    <td align="center"><h3>292</h3><sub>hotel codes</sub></td>
    <td align="center"><h3>10</h3><sub>hotel groups</sub></td>
    <td align="center"><h3>129</h3><sub>reported ranges</sub></td>
    <td align="center"><h3>6</h3><sub>official sources</sub></td>
    <td align="center"><h3>5</h3><sub>car-rental deals</sub></td>
  </tr>
</table>

<!-- stats:end -->

<br>

## Use It in Ten Seconds

<table>
  <tr>
    <th width="34%" align="left">1. Node.js &amp; Raw JSON</th>
    <th width="33%" align="left">2. AI Agents &amp; MCP Server</th>
    <th width="33%" align="left">3. Web Directory &amp; Pages</th>
  </tr>
  <tr>
    <td valign="top">
      Install the zero-dependency package:<br><br>
      <code>npm i @adsorgcn/hotel-corporate-codes</code><br><br>
      <sub>Ships pure JSON arrays in <a href="data/"><code>data/</code></a> plus <a href="index.js"><code>index.js</code></a>.</sub>
    </td>
    <td valign="top">
      Connect Claude Code, Cursor, or any MCP client:<br><br>
      <code>claude mcp add --transport http hotel-codes https://hotelcorporatecodes.com/mcp</code><br><br>
      <sub>Also via <a href="https://hotelcorporatecodes.com/.well-known/mcp.json">MCP card</a>, <a href="https://hotelcorporatecodes.com/api/agent/codes">REST API</a> &amp; <a href="https://hotelcorporatecodes.com/llms.txt"><code>llms.txt</code></a>.</sub>
    </td>
    <td valign="top">
      Browse with per-brand booking steps &amp; check-in FAQs:<br><br>
      <a href="https://hotelcorporatecodes.com"><b>hotelcorporatecodes.com ↗</b></a><br><br>
      <sub>Or explore the static <a href="https://adsorgcn.github.io/hotel-corporate-codes/">GitHub Pages collection</a>.</sub>
    </td>
  </tr>
</table>

```bash
npm install @adsorgcn/hotel-corporate-codes
```

```js
const codes = require('@adsorgcn/hotel-corporate-codes');

codes.findByCode('000243132');     // [{ brand: 'ihg', company: 'IBM', ... }]
codes.searchByCompany('siemens');  // Siemens at seven hotel groups
codes.getBrand('hyatt');           // the 18 Hyatt records
codes.totalCodes;                  // 290
```

<br>

## What a Record Looks Like

```json
{
  "code": "SIE",
  "company": "Siemens",
  "discount": "15-22%",
  "region": "Global",
  "idRequired": "Rarely",
  "note": "Best overall. Personal travel allowed.",
  "verified": "2026-03"
}
```

| Field | Meaning |
|:------|:--------|
| `code` | The string you type on the hotel site, leading zeros included. Always present, always a string. |
| `company` | The organisation the agreement belongs to. Always present. |
| `discount` | Range travellers reported, e.g. `10-15%`. A report, not a promise. `null` until someone reports one. |
| `region` | Where the agreement is known to apply. `null` when unknown. |
| `idRequired` | How often travellers were asked for proof of eligibility. `null` when unknown. |
| `note` | Free text from the original record; an empty string when there is none. |
| `verified` | Month a traveller last confirmed the code worked, `YYYY-MM`. `null` when never confirmed. |
| `source` | Page that publishes the code. Only present on sourced records. |

Files: one JSON array per hotel group in [`data/`](data/), plus [`data/car-rental.json`](data/car-rental.json). The npm package ships exactly those files and [`index.js`](index.js); no build step, no dependencies.

<br>

## The Codes

Ten hotel groups, one table each. Codes shown **bold** carry a reported discount range; the rest are known agreements with no range on file. The Source column links to the brand's official page when we have one (*official*), or to the record's page on the site (*site*). Open each group's guide link for exact rate-entry fields, portfolio sub-brands, and check-in FAQs.

<!-- codes:start -->

| Hotel group | Codes | With reported discount | Where to enter on brand site | Full booking & FAQ guide |
|:------------|------:|-----------------------:|:-----------------------------|:------------------------:|
| [Marriott Bonvoy](#marriott-bonvoy-127-codes) | **127** | 63 | [marriott.com](https://www.marriott.com) -> Lowest Regular Rate -> Corp/Promo Code (App: Special Rates) | [Marriott Guide ↗](https://hotelcorporatecodes.com/marriott-corporate-codes) |
| [Hilton Honors](#hilton-honors-51-codes) | **51** | 19 | [hilton.com](https://www.hilton.com) -> Special rates -> Corporate Account | [Hilton Guide ↗](https://hotelcorporatecodes.com/hilton-corporate-codes) |
| [IHG One Rewards](#ihg-one-rewards-29-codes) | **29** | 25 | [ihg.com](https://www.ihg.com) -> Rate Preference -> Corporate Special Rate -> Corporate ID | [IHG Guide ↗](https://hotelcorporatecodes.com/ihg-corporate-codes) |
| [World of Hyatt](#world-of-hyatt-18-codes) | **18** | 9 | [hyatt.com](https://www.hyatt.com) -> Special Rates -> Corporate or Group Code | [Hyatt Guide ↗](https://hotelcorporatecodes.com/hyatt-corporate-codes) |
| [Wyndham Rewards](#wyndham-rewards-18-codes) | **18** | 8 | [wyndhamhotels.com](https://www.wyndhamhotels.com) -> Special Rates -> Corporate Code | [Wyndham Guide ↗](https://hotelcorporatecodes.com/wyndham-codes) |
| [Radisson Rewards](#radisson-rewards-30-codes) | **30** | 0 | [radissonhotels.com](https://www.radissonhotels.com) -> Special Rates -> Corporate account ID | [Radisson Guide ↗](https://hotelcorporatecodes.com/radisson-corporate-codes) |
| [Best Western Rewards](#best-western-rewards-11-codes) | **11** | 2 | [bestwestern.com](https://www.bestwestern.com) -> Special Rates -> Corporate | [Best Western Guide ↗](https://hotelcorporatecodes.com/best-western-codes) |
| [Choice Privileges](#choice-privileges-6-codes) | **6** | 2 | [choicehotels.com](https://www.choicehotels.com) -> Special Rate -> Special Rate/Corp ID | [Choice Hotels Guide ↗](https://hotelcorporatecodes.com/choice-hotels-codes) |
| [Accor ALL](#accor-all-1-code) | **1** | 1 | [all.accor.com](https://all.accor.com) -> Business client with contract -> Client code + Access code | [Accor Guide ↗](https://hotelcorporatecodes.com/accor-codes) |
| [Omni Select Guest](#omni-select-guest-1-code) | **1** | 0 | [omnihotels.com](https://www.omnihotels.com) -> Special rates -> Corporate Code | [Omni Guide ↗](https://hotelcorporatecodes.com/omni-corporate-codes) |

### Marriott Bonvoy (127 codes)

- **Booking field:** [marriott.com](https://www.marriott.com) -> Lowest Regular Rate -> Corp/Promo Code (App: Special Rates).
- **Portfolio brands:** Courtyard, Residence Inn, Fairfield, SpringHill Suites, Sheraton, Westin, JW Marriott, W Hotels, The Ritz-Carlton, St. Regis, Autograph Collection.
- **Interactive directory & check-in FAQ:** [Marriott Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/marriott-corporate-codes)

<details>
<summary>Show all 127 Marriott codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`SIE`** | Siemens | 15-22% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-siemens) |
| **`IBM`** | IBM | 10-18% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-ibm) |
| **`ACC`** | Accenture | 12-20% | NA+EU | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-accenture) |
| **`DEL`** | Dell | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-dell) |
| **`DTC`** | Deloitte | 10-18% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-deloitte) |
| **`EYC`** | Ernst & Young | 10-18% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-ernst-young) |
| **`GEE`** | General Electric | 12-18% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-general-electric) |
| **`GGL`** | Google | 10-18% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-google) |
| **`APL`** | Apple | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-apple) |
| **`APC`** | Apple (alt) | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-apple-alt) |
| **`MCO`** | Microsoft | 10-18% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-microsoft) |
| **`ORA`** | Oracle | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-oracle) |
| **`SAP`** | SAP | 12-18% | EU+NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-sap) |
| **`CIS`** | Cisco | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-cisco) |
| **`HPQ`** | HP | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-hp) |
| **`IBS`** | Intel | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-intel) |
| **`ATT`** | AT&T | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-att) |
| **`FSF`** | Facebook/Meta | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-facebookmeta) |
| **`QUA`** | Qualcomm | 10-15% | NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-qualcomm) |
| **`BOA`** | Bank of America | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-bank-of-america) |
| **`JPM`** | JP Morgan Chase | 10-18% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-jp-morgan-chase) |
| **`CIT`** | Citigroup | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-citigroup) |
| **`HSB`** | HSBC | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-hsbc) |
| **`UBS`** | UBS | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-ubs) |
| **`AMX`** | American Express | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-american-express) |
| **`MOS`** | Morgan Stanley | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-morgan-stanley) |
| **`DBK`** | Deutsche Bank | 10-15% | EU+NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-deutsche-bank) |
| **`VSA`** | VISA | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-visa) |
| **`PRU`** | Prudential | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-prudential) |
| **`PEP`** | PepsiCo | 10-15% | NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-pepsico) |
| **`COK`** | Coca-Cola | 10-15% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-coca-cola) |
| **`PAG`** | Procter & Gamble | 10-16% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-procter-gamble) |
| **`NKE`** | Nike | 10-15% | NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-nike) |
| **`DIS`** | Disney | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-disney) |
| **`GAP`** | GAP Inc | 10-15% | NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-gap-inc) |
| **`MCD`** | McDonald's | 10-15% | NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-mcdonalds) |
| **`JOH`** | Johnson & Johnson | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-johnson-johnson) |
| **`PFZ`** | Pfizer | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-pfizer) |
| **`MMM`** | 3M | 10-15% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-3m) |
| **`SHL`** | Shell | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-shell) |
| **`PHI`** | Philips | 10-15% | EU+NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-philips) |
| **`TSN`** | ThyssenKrupp | 10-15% | EU | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-thyssenkrupp) |
| **`MLM`** | Bayer | 10-15% | EU+NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-bayer) |
| **`WEL`** | Wells Fargo | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-wells-fargo) |
| **`FDS`** | Macy's | 10-15% | NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-macys) |
| **`PCW`** | PwC | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-pwc) |
| **`SON`** | Sony | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-sony) |
| **`TOS`** | Toshiba | 10-15% | Asia | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-toshiba) |
| **`TOY`** | Toyota | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-toyota) |
| **`FRD`** | Ford | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-ford) |
| **`NIS`** | Nissan | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-nissan) |
| **`GMC`** | General Motors | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-general-motors) |
| **`DCX`** | DaimlerChrysler | 10-15% | EU+NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-daimlerchrysler) |
| **`DLA`** | Delta Airlines | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-delta-air-lines) |
| **`UAL`** | United Airlines | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-united-airlines) |
| **`LHS`** | Lufthansa M&M Elite | 10-15% | EU | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-lufthansa-mm-elite) |
| **`FED`** | FedEx | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-fedex) |
| **`A7A`** | Alibaba | 10-20% | Asia | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-alibaba) |
| **`MEB`** | eBreaks Weekend | 20% weekends | NA only | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-ebreaks-weekend) |
| **`OXD`** | Student (Enactus) | ¥400/night | China select | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-student-enactus) |
| **`LPR`** | Local Promo Rate | Varies | Varies | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-local-promo-rate) |
| **`AAA`** | AAA | 5-15% | NA | AAA card | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-aaa) |
| **`GOV`** | US Government | Per diem | US | Govt ID | [guide ↗](https://hotelcorporatecodes.com/codes/marriott-us-government) |
| `ATK` | A.T. Kearney | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-at-kearney) |
| `AET` | Aetna | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-aetna) |
| `AIG` | AIG | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-aig) |
| `A70` | Alaska Airlines | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-alaska-airlines) |
| `ALL` | Allstate | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-allstate) |
| `AA8` | American Airlines | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-american-airlines) |
| `AFI` | American Family Insurance | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-american-family-insurance) |
| `AMW` | Amway | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-amway) |
| `AOL` | AOL | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-aol) |
| `253568` | APAC | - | Asia | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-apac) |
| `APP` | Applied Materials | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-applied-materials) |
| `BOB` | Bank One | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-bank-one) |
| `BEC` | Bechtel | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-bechtel) |
| `256810` | BellSouth | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-bellsouth) |
| `BAR` | Best Available Rate | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-best-available-rate) |
| `340965` | BlackRock | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-blackrock) |
| `5298` | BMS | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-bms) |
| `BMW` | BMW | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-bmw) |
| `5171` | Boeing | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-boeing) |
| `CDH` | Cardinal Health | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-cardinal-health) |
| `CFA` | Chick-fil-A | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-chick-fil-a) |
| `CLX` | Clorox | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-clorox) |
| `CVG` | Convergys | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-convergys) |
| `281403` | CPI | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-cpi) |
| `283335` | CVS | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-cvs) |
| `D86` | De Beers | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-de-beers) |
| `11353` | Deutsche Bahn | - | EU | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-deutsche-bahn) |
| `2754` | DirecTV | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-directv) |
| `253511` | E&Y (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-ey-alt) |
| `EDD` | Eddie Bauer | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-eddie-bauer) |
| `EDS` | Electronic Data Systems | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-electronic-data-systems) |
| `EMC` | EMC | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-emc) |
| `XOM` | ExxonMobil | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-exxonmobil) |
| `295936` | Fed Rooms | - | US | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-fed-rooms) |
| `66272` | Federated | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-federated) |
| `FUS` | First USA | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-first-usa) |
| `FLT` | Fleet Bank | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-fleet-bank) |
| `FPL` | Florida Power | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-florida-power) |
| `FUJ` | Fuji | - | Asia | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-fuji) |
| `9360` | GE (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-ge-alt) |
| `G2D` | General Dynamics | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-general-dynamics) |
| `4764` | Gillette | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-gillette) |
| `254797` | Goldman Sachs | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-goldman-sachs) |
| `17885` | Harvard University | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-harvard-university) |
| `5444` | HP (alt 2) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-hp-alt-2) |
| `5105` | HP (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-hp-alt) |
| `290717` | IIDA | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-iida) |
| `INL` | Intel (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-intel-alt) |
| `10053` | Intuitive Surgical | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-intuitive-surgical) |
| `JCP` | JC Penney | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-jc-penney) |
| `KRO` | Kroger | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-kroger) |
| `LGM` | Legg Mason | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-legg-mason) |
| `LOW` | Lowe's | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-lowes) |
| `256547` | LVMH | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-lvmh) |
| `MAA` | Manhattan Associates | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-manhattan-associates) |
| `MMP` | Marriott Explore | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-marriott-explore) |
| `363006` | MIT | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-mit) |
| `59009` | Morgan Stanley (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-morgan-stanley-alt) |
| `NCY` | National City Bank | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-national-city-bank) |
| `NOR` | Northrop Grumman | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-northrop-grumman) |
| `NOV` | Novell | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-novell) |
| `NVL` | Novellus | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-novellus) |
| `77377` | Oracle (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-oracle-alt) |
| `PFE` | Pfizer (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/marriott-pfizer-alt) |

</details>

### Hilton Honors (51 codes)

- **Booking field:** [hilton.com](https://www.hilton.com) -> Special rates -> Corporate Account. Hilton also publishes company-specific booking pages at `hilton.com/en/preferred-rates/{company}/`.
- **Portfolio brands:** Hampton by Hilton, DoubleTree, Hilton Garden Inn, Embassy Suites, Homewood Suites, Home2 Suites, Conrad, Waldorf Astoria, Curio, Tapestry.
- **Interactive directory & check-in FAQ:** [Hilton Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/hilton-corporate-codes)

<details>
<summary>Show all 51 Hilton codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`302844100`** | Siemens T1 | 10-15% | Global | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-siemens-t1) |
| **`N0079268`** | Siemens Premium | 12-18% | Global | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-siemens-premium) |
| **`D323009803`** | Siemens Intl | 10-15% | International | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-siemens-intl) |
| **`0041604`** | MVP | 15-20% | Global | ⚠️ May ask | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-mvp) |
| **`N0001231`** | FedEx | 10% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-fedex) |
| **`0560054725`** | Team USA | 10-15% | US | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-team-usa) |
| **`N9880578`** | Blackstone | 12-18% | US | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-blackstone) |
| **`0901452`** | IBM (US) | 10-15% | US | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-ibm-us) |
| **`001368083`** | IBM (Intl) | 10-15% | International | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-ibm-intl) |
| **`9122532`** | HP | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-hp) |
| **`0001398`** | GE | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-ge) |
| **`0072799100`** | GE (alt) | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-ge-alt) |
| **`402371223`** | Akzo Nobel | 10-15% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-akzo-nobel) |
| **`355019365`** | Volvo | 10-15% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-volvo) |
| **`10850857`** | Accenture | 10-18% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-accenture) |
| **`0002544270`** | Oracle | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-oracle) |
| **`8122`** | Ford | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-ford) |
| **`N0710081`** | Bank of America | 10-15% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-bank-of-america) |
| **`AAA`** | AAA | 5-15% | NA | AAA card | [guide ↗](https://hotelcorporatecodes.com/codes/hilton-aaa) |
| `N0001542` | 3M | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-3m) |
| `N0156333` | Accenture (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-accenture-alt) |
| `N0000046` | AT&T | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-att) |
| `N0001125` | BASF | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-basf) |
| `N0437015` | Berkshire Hathaway | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-berkshire-hathaway) |
| `N2728493` | BP | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-bp) |
| `N0990552` | CapGemini | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-capgemini) |
| `N0001420` | Coca-Cola | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-coca-cola) |
| `N7654328` | Dell | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-dell) |
| `601560` | Deloitte | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-deloitte) |
| `N0997136` | Disney | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-disney) |
| `N0990214` | Dow Chemical | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-dow-chemical) |
| `D600198360` | FFEIE | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-ffeie) |
| `N2674000` | Fiat Chrysler | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-fiat-chrysler) |
| `N0900266` | Ford (alt) | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-ford-alt) |
| `N0903395` | General Motors | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-general-motors) |
| `N3846652` | Harley-Davidson | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-harley-davidson) |
| `N0794705` | Home Depot | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-home-depot) |
| `N2666284` | IBM (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-ibm-alt) |
| `N0381437` | JC Penney | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-jc-penney) |
| `N0990761` | Masco | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-masco) |
| `N1360871` | McDonald's | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-mcdonalds) |
| `N9890367` | McKesson | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-mckesson) |
| `N2741095` | McKinsey | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-mckinsey) |
| `N4083580` | Nestlé | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-nestl) |
| `N0992835` | Oracle (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-oracle-alt) |
| `N0000537` | Procter & Gamble | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-procter-gamble) |
| `N0000576` | Shell | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-shell) |
| `D343260360` | Sixt | - | EU | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-sixt) |
| `N4083735` | Target | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-target) |
| `N2435318` | Volvo (alt) | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-volvo-alt) |
| `N0156393` | Wells Fargo | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hilton-wells-fargo) |

</details>

### IHG One Rewards (29 codes)

- **Booking field:** [ihg.com](https://www.ihg.com) -> Rate Preference -> Corporate Special Rate -> Corporate ID.
- **Portfolio brands:** Holiday Inn, Holiday Inn Express, Crowne Plaza, InterContinental, Kimpton, Hotel Indigo, Staybridge Suites, Candlewood Suites, voco, Six Senses.
- **Interactive directory & check-in FAQ:** [IHG Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/ihg-corporate-codes)

<details>
<summary>Show all 29 IHG codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`104256`** | Siemens | 10-15% | Global | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-siemens) |
| **`000243132`** | IBM | 8-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-ibm) |
| **`100119498`** | Deloitte | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-deloitte) |
| **`000102806`** | GE | 8-12% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-ge) |
| **`000103772`** | Ford | 8-12% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-ford) |
| **`954410926`** | Cisco | 8-12% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-cisco) |
| **`100183394`** | Oracle | 8-12% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-oracle) |
| **`101672`** | 3M | 8-12% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-3m) |
| **`100857558`** | Microsoft | 8-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-microsoft) |
| **`954284898`** | Dell | 8-12% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-dell) |
| **`293512`** | Walmart | 8-10% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-walmart) |
| **`100211707`** | Lenovo | 8-12% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-lenovo) |
| **`150711`** | AT&T | 8-12% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-att) |
| **`888400`** | Target | 8-10% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-target) |
| **`000109207`** | FedEx | 8-12% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-fedex) |
| **`109568`** | Bank of America | 8-12% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-bank-of-america) |
| **`100371240`** | Honda | 8-10% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-honda) |
| **`954409548`** | Toyota | 8-10% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-toyota) |
| **`108146`** | UPS | 8-10% | NA | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-ups) |
| **`128813`** | Coca-Cola | 8-12% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-coca-cola) |
| **`953100013`** | Philips | 8-12% | EU+NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-philips) |
| **`128554`** | Motorola | 8-10% | NA | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-motorola) |
| **`787158528`** | Perkopolis | Varies | NA | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-perkopolis) |
| **`AAA`** | AAA | 5-10% | NA | AAA card | [guide ↗](https://hotelcorporatecodes.com/codes/ihg-aaa) |
| **`954984999`** | Global E | Varies (Global E corporate rate) | US | - | [official ↗](https://www.ihg.com/crowneplaza/hotels/pl/pl/atlanta/atlcp/hoteldetail/global-e) |
| `100862437` | Ace Hardware | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/ihg-ace-hardware) |
| `ASU` | Arizona State University | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/ihg-arizona-state-university) |
| `251321` | Bayer | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/ihg-bayer) |
| `262552` | ConocoPhillips | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/ihg-conocophillips) |

</details>

### World of Hyatt (18 codes)

- **Booking field:** [hyatt.com](https://www.hyatt.com) -> Special Rates -> Corporate or Group Code.
- **Portfolio brands:** Hyatt Regency, Grand Hyatt, Hyatt Place, Hyatt House, Hyatt Centric, Park Hyatt, Andaz, Thompson Hotels, Alila, JdV by Hyatt.
- **Interactive directory & check-in FAQ:** [Hyatt Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/hyatt-corporate-codes)

<details>
<summary>Show all 18 Hyatt codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`16605`** | Siemens | 10-15% | Global | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-siemens) |
| **`13717`** | IBM | 8-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-ibm) |
| **`NC95864`** | Accenture | 10-15% | Global | ✅ Rarely | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-accenture) |
| **`NC16700`** | GE | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-ge) |
| **`12624`** | Credit Suisse | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-credit-suisse) |
| **`90010`** | Oracle | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-oracle) |
| **`60155`** | Samsung | 10-15% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-samsung) |
| **`69333`** | US Government | Per diem | US | ❌ Required | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-us-government) |
| **`AAA`** | AAA | 5-10% | NA | AAA card | [guide ↗](https://hotelcorporatecodes.com/codes/hyatt-aaa) |
| `15985` | AAA (alt 2) | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-aaa-alt-2) |
| `17500` | AAA (alt) | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-aaa-alt) |
| `27450` | AON | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-aon) |
| `79103` | Bank of America | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-bank-of-america) |
| `86458` | BMW | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-bmw) |
| `97920` | BNP Paribas | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-bnp-paribas) |
| `88762` | BP | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-bp) |
| `13365` | Cisco | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-cisco) |
| `68083` | Company TVL Rate | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/hyatt-company-tvl-rate) |

</details>

### Wyndham Rewards (18 codes)

- **Booking field:** [wyndhamhotels.com](https://www.wyndhamhotels.com) -> Special Rates -> Corporate Code.
- **Portfolio brands:** La Quinta, Days Inn, Super 8, Ramada, Wingate, Wyndham Garden, Microtel, Baymont, Hawthorn, Trademark Collection.
- **Interactive directory & check-in FAQ:** [Wyndham Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/wyndham-codes)

<details>
<summary>Show all 18 Wyndham codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`8000003449`** | Siemens | 10-15% | Global | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/wyndham-siemens) |
| **`1000012142`** | IBM | 8-12% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/wyndham-ibm) |
| **`AAA`** | AAA | 5-10% | NA | AAA card | [guide ↗](https://hotelcorporatecodes.com/codes/wyndham-aaa) |
| **`8000000082`** | Access Development | Up to 20% off Standard Rate | US | Membership proof at check-in | [official ↗](https://www.wyndhamhotels.com/hotel-deals/access) |
| **`1000089912`** | OfferFit | 20% off Best Available Rate | US | OfferFit employees | [official ↗](https://www.wyndhamhotels.com/hotel-deals/offerfit-friends-and-family) |
| **`8000002970`** | Passport Unlimited | Up to 20% off Standard Rate | US | Membership proof at check-in | [official ↗](https://www.wyndhamhotels.com/hotel-deals/passport) |
| **`1000012794`** | Aya Healthcare | 18-22% off Standard Rate | US | Aya Healthcare membership | [official ↗](https://www.wyndhamhotels.com/hotel-deals/aya-healthcare-discount) |
| **`1000057687`** | Windfall GPO | 12-22% off Standard Rate | US | Windfall GPO membership | [official ↗](https://www.wyndhamhotels.com/hotel-deals/windfall-discount) |
| `8000000066` | ABN | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-abn) |
| `1000007598` | AIChE | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-aiche) |
| `1000010014` | ASCP | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-ascp) |
| `1000008537` | Business Advantage Plus | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-business-advantage-plus) |
| `803277` | Century 21 | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-century-21) |
| `1000008946` | Civil Air Patrol | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-civil-air-patrol) |
| `1000000265` | EC Purchasing | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-ec-purchasing) |
| `1000007604` | MTA | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-mta) |
| `1000007844` | NYSUT | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-nysut) |
| `55067752` | SmithBucklin | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/wyndham-smithbucklin) |

</details>

### Radisson Rewards (30 codes)

- **Booking field:** [radissonhotels.com](https://www.radissonhotels.com) -> Special Rates -> Corporate account ID.
- **Portfolio brands:** Radisson Blu, Radisson RED, Radisson Collection, Radisson Individuals, Park Plaza, Park Inn by Radisson, Country Inn & Suites.
- **Interactive directory & check-in FAQ:** [Radisson Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/radisson-corporate-codes)

<details>
<summary>Show all 30 Radisson codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| `WP1229` | 3M | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-3m) |
| `73362` | A&W Food Services | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-aw-food-services) |
| `41289` | ABB | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-abb) |
| `10478` | Abbott Laboratories | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-abbott-laboratories) |
| `14410` | Accenture | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-accenture) |
| `61709` | Aecom | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-aecom) |
| `64410` | Agilent Technologies | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-agilent-technologies) |
| `55957` | Agrium | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-agrium) |
| `47273` | Air Canada | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-air-canada) |
| `WC2279` | Allergan | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-allergan) |
| `55816` | AT&T | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-att) |
| `72694` | Bank of America | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-bank-of-america) |
| `20494` | Boeing | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-boeing) |
| `27810` | Cisco | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-cisco) |
| `54614` | Dell | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-dell) |
| `72736` | Deloitte | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-deloitte) |
| `50614` | ExxonMobil | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-exxonmobil) |
| `67614` | FedEx | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-fedex) |
| `14812` | GE | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-ge) |
| `57614` | Google | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-google) |
| `56614` | HP | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-hp) |
| `18608` | IBM | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-ibm) |
| `22700` | Intel | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-intel) |
| `29614` | Johnson & Johnson | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-johnson-johnson) |
| `43614` | Microsoft | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-microsoft) |
| `10002` | Oracle | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-oracle) |
| `47614` | Pfizer | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-pfizer) |
| `60614` | Shell | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-shell) |
| `36008` | Siemens | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-siemens) |
| `31814` | Toyota | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/radisson-toyota) |

</details>

### Best Western Rewards (11 codes)

- **Booking field:** [bestwestern.com](https://www.bestwestern.com) -> Special Rates -> Corporate.
- **Portfolio brands:** Best Western, Best Western Plus, Best Western Premier, BW Premier Collection, SureStay, WorldHotels, Aiden, Glo.
- **Interactive directory & check-in FAQ:** [Best Western Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/best-western-codes)

<details>
<summary>Show all 11 Best Western codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`01261720`** | Siemens | 10-15% | Global | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/bestwestern-siemens) |
| **`AAA`** | AAA | 5-10% | NA | AAA card | [guide ↗](https://hotelcorporatecodes.com/codes/bestwestern-aaa) |
| `1333080` | Accenture | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-accenture) |
| `1402540` | Bank of America | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-bank-of-america) |
| `1476170` | Best Business Worldwide | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-best-business-worldwide) |
| `1388930` | California IT | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-california-it) |
| `1374180` | Deloitte | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-deloitte) |
| `1353080` | FedEx | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-fedex) |
| `101841` | Ford | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-ford) |
| `322510` | GE | - | Global | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-ge) |
| `1402610` | Joe's House | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/bestwestern-joes-house) |

</details>

### Choice Privileges (6 codes)

- **Booking field:** [choicehotels.com](https://www.choicehotels.com) -> Special Rate -> Special Rate/Corp ID.
- **Portfolio brands:** Comfort Inn, Comfort Suites, Quality Inn, Sleep Inn, Cambria, Ascend Collection, Country Inn & Suites, WoodSpring Suites, MainStay Suites.
- **Interactive directory & check-in FAQ:** [Choice Hotels Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/choice-hotels-codes)

<details>
<summary>Show all 6 Choice Hotels codes</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`00058650`** | Siemens | 10-12% | Global | ✅ No | [guide ↗](https://hotelcorporatecodes.com/codes/choice-siemens) |
| **`AAA`** | AAA | 5-10% | NA | AAA card | [guide ↗](https://hotelcorporatecodes.com/codes/choice-aaa) |
| `845160` | ABN | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/choice-abn) |
| `00845160` | Allied Business Network | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/choice-allied-business-network) |
| `76514` | Harvard | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/choice-harvard) |
| `318810` | Yale University | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/choice-yale-university) |

</details>

### Accor ALL (1 code)

- **Booking field:** [all.accor.com](https://all.accor.com) -> Business client with contract -> Client code + Access code.
- **Portfolio brands:** Sofitel, Fairmont, Raffles, Pullman, Novotel, Mercure, MGallery, Swissotel, Movenpick, ibis, ibis Styles, Adagio.
- **Interactive directory & check-in FAQ:** [Accor Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/accor-codes)

<details>
<summary>Show the code</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| **`CORP091`** | Various | 10-20% | Global | ⚠️ Sometimes | [guide ↗](https://hotelcorporatecodes.com/codes/accor-various) |

</details>

### Omni Select Guest (1 code)

- **Booking field:** [omnihotels.com](https://www.omnihotels.com) -> Special rates -> Corporate Code.
- **Portfolio brands:** Omni Hotels & Resorts.
- **Interactive directory & check-in FAQ:** [Omni Corporate Codes on HotelCorporateCodes.com ↗](https://hotelcorporatecodes.com/omni-corporate-codes)

<details>
<summary>Show the code</summary>

| Code | Company | Discount | Region | ID check | Source |
|:-----|:--------|:---------|:-------|:---------|:------:|
| `N0099999` | AT&T | - | NA | - | [site ↗](https://hotelcorporatecodes.com/codes/omni-att) |

</details>

<!-- codes:end -->

<br>

## Car Rental Agreements

Full booking and insurance eligibility guidance: [**Car Rental Reference Codes ↗**](https://hotelcorporatecodes.com/car-rental-codes) &middot; [**National Car Rental Corporate Guide ↗**](https://hotelcorporatecodes.com/national-rental-car-rental-corporate-codes.html)

| Brand | Company | Business reference | Leisure reference | Where it goes | Note |
|:------|:--------|:-------------------|:------------------|:--------------|:-----|
| Hertz | Siemens US | `2117694` | `16762` | Discount/CDP/Club code | Leisure code carries no insurance |
| Avis | Siemens US | `A372100` | `A372190` | AWD number | |
| Sixt | Siemens US | `9797404` | `19211696` | Corporate code | |
| Hertz | Siemens CA | `25046` | `93678` | Discount/CDP/Club code | Canada |
| Avis | Siemens CA | `A372104` | `A372180` | AWD number | Canada |

Business and leisure references can carry different terms. Choose the one allowed for your trip, then check eligible drivers, locations, insurance and extra fees on the rental site.

<br>

## Codes That Need No Company

| Code | Program | Reported discount | What you need |
|:-----|:--------|:------------------|:--------------|
| `AAA` | American Automobile Association | 5-15% | AAA membership card |
| `AARP` | Senior rate | 5-15% | Age 62+ (65+ at Hilton) |
| `MEB` | Marriott eBreaks | 20% off weekends | Nothing (North America, Fri to Sun) |
| `GOV` | US Government | Per diem rates | Government ID |

<br>

## Field Notes

- **Checks vary by hotel.** Some hotels ask every corporate-rate guest for proof and some rarely ask. Either way, eligibility comes from your organisation's agreement, not from whether anyone checks.
- **Compare before you book.** A corporate rate is not automatically the lowest; weekend promotions and flash sales can beat it for the same room and dates.
- **Points follow the program's rules.** Corporate rates are usually qualifying rates, but read the terms: Marriott, for example, does not award points for meeting or group rooms you do not pay for yourself.
- **If you are asked for proof and have none,** the hotel may change your booking to its public rate. Marriott's rules name the Best Available Rate. Confirm your eligibility before you rely on the corporate rate.

<br>

## Watch: Hotel Corporate Rates Explained

Short explainers on the [Hotel Corporate Codes](https://www.youtube.com/@hotelcorporatecodes) YouTube channel. Each one is also embedded on the site page it explains.

| # | Video | Length | On the site |
|:--|:------|:-------|:------------|
| 1 | [What Is a Hotel Corporate Rate? Who Can Use It and How to Book It](https://youtu.be/16do5leVpUA) | 3:00 | [Home](https://hotelcorporatecodes.com/) |
| 2 | [Is a Hotel Corporate Rate Always the Cheapest? 5 Rate Types Compared](https://youtu.be/hMYkKQ6DGeg) | 3:34 | [How to use a code](https://hotelcorporatecodes.com/tips) |
| 3 | [Marriott, Hilton, IHG Corporate Codes: Where to Enter, Points, Proof](https://youtu.be/jvLFzXxar_s) | 3:33 | [Brand pages](https://hotelcorporatecodes.com/hilton-corporate-codes) |
| 4 | [Do Hotels Check ID for Corporate Rates? What to Show at Check-In](https://youtu.be/nDW9WfkWN3c) | 4:33 | [Do hotels check corporate codes?](https://hotelcorporatecodes.com/q/do-hotels-check-corporate-codes.html) |
| 5 | [What Should You Check Before Booking a Hotel Corporate Rate?](https://youtu.be/TwxOMfsHE-E) | 4:31 | [Every code page, under Before you book](https://hotelcorporatecodes.com/codes/marriott-ibm) |
| 6 | [Marriott Corporate Code Verification: How the Work Email Check Works](https://youtu.be/cB4CJYjMPVE) | 4:47 | [Marriott corporate codes](https://hotelcorporatecodes.com/marriott-corporate-codes) |
| 7 | [Can I Book a Hotel Corporate Rate for Someone Else? It Depends on Who Stays](https://youtu.be/AzWFOGJNl78) | 4:46 | [How to use a code, step 1](https://hotelcorporatecodes.com/tips) |

<br>

## Where the Data Comes From

- **Site mirror.** 286 of the 290 hotel records match what [hotelcorporatecodes.com](https://hotelcorporatecodes.com) serves through its public `/api/agent/codes` endpoint. The other 4 (IHG Global E; Wyndham Access Development, OfferFit and Passport Unlimited) come from official pages through the data releases below and are not on the site yet. Discount ranges, regions and ID notes on the original 123 records are traveller reports collected over years; the newer records carry `null` until someone reports.
- **Evidence-graded releases.** Codes added with an official source are published as tagged releases `data-v1.0.N` on the [`hotel-data-maintenance`](https://github.com/adsorgcn/hotel-corporate-codes/tree/hotel-data-maintenance) branch, each with the source URL and the month it was checked.
- **Separate citation archives.** Daily data releases and reviewed Zenodo snapshots use separate publishing paths. See the [archiving process](https://github.com/adsorgcn/hotel-corporate-codes/blob/main/docs/ARCHIVING.md).
- **No fabrication.** The test suite rejects records that are missing fields, duplicate a code within a brand, carry a malformed `verified` month or a non-HTTPS `source`. `npm run build:readme -- --check` fails if these tables drift from the JSON.

<br>

## Contributing

Found a code, or a change in how a brand checks eligibility? Open an issue with the code, the brand, and where you saw it. A link to the official page gets the record a `source` field and a place in the next data release. Please do not send guessed discount percentages; `null` is the honest value.

```bash
npm test                 # schema, uniqueness, formatting, API
npm run build:readme     # regenerate the tables above from data/
```

<br>

<!-- citation:start -->

## Cite this dataset

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24061854.svg)](https://doi.org/10.5281/zenodo.24061854)

The recommended citation points to the reviewed dataset archive, release **1.1.0+doi.1**, with data files fixed at [commit 1a577d8](https://github.com/adsorgcn/hotel-corporate-codes/tree/1a577d8f2df5fe8d65a7d22e861e34aa8083c767). For reproducibility, use the [version DOI 10.5281/zenodo.24061854](https://doi.org/10.5281/zenodo.24061854) and download the archive from [Zenodo](https://zenodo.org/records/24061854).

**APA**

Zhu, L. Q. (2026). *Hotel Corporate Codes: a source-linked corporate-rate code dataset* (1.1.0+doi.1) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.24061854

**BibTeX**

```bibtex
@dataset{zhu_hotel_corporate_codes_2026,
  author = {Zhu, Long Quan},
  title = {Hotel Corporate Codes: a source-linked corporate-rate code dataset},
  year = {2026},
  version = {1.1.0+doi.1},
  publisher = {Zenodo},
  doi = {10.5281/zenodo.24061854},
  url = {https://doi.org/10.5281/zenodo.24061854}
}
```

Machine-readable citation: [CITATION.cff](https://github.com/adsorgcn/hotel-corporate-codes/blob/main/CITATION.cff). Archive metadata: [.zenodo.json](https://github.com/adsorgcn/hotel-corporate-codes/blob/main/.zenodo.json).

## References

The dataset description cites the following literature on fixed-tier pricing, rate fences, pricing disclosure and hotel revenue management. Ma and Schwartz examine the limitations of fixed-percentage fenced discounts. The other papers provide related context; the code records were not derived from these papers.

- Jing Ma, Zvi Schwartz (2023). Revenue Analytics: The Problem With Fixed-Tier Pricing. *Cornell Hospitality Quarterly*. [DOI: 10.1177/19389655231152456](https://doi.org/10.1177/19389655231152456).
- Basak Denizci Guillet, Rob Law, Qu Xiao (2014). Rate Fences in Hotel Revenue Management and Their Applications to Chinese Leisure Travelers: A Fractional Factorial Design Approach. *Cornell Hospitality Quarterly*. [DOI: 10.1177/1938965513507497](https://doi.org/10.1177/1938965513507497).
- Basak Denizci Guillet, Yuanyuan Guo, Rob Law (2015). Segmenting Hotel Customers Based on Rate Fences Through Conjoint and Cluster Analysis. *Journal of Travel & Tourism Marketing*. [DOI: 10.1080/10548408.2015.1063825](https://doi.org/10.1080/10548408.2015.1063825).
- Sunmee Choi, Anna S. Mattila (2005). Impact of Information on Customer Fairness Perceptions of Hotel Revenue Management. *Cornell Hotel and Restaurant Administration Quarterly*. [DOI: 10.1177/0010880404270032](https://doi.org/10.1177/0010880404270032).
- Graziano Abrate, Giampaolo Viglia (2016). Strategic and tactical price decisions in hotel revenue management. *Tourism Management*. [DOI: 10.1016/j.tourman.2016.02.006](https://doi.org/10.1016/j.tourman.2016.02.006).

See [the reference checks](https://github.com/adsorgcn/hotel-corporate-codes/blob/main/docs/ANCHORS.md) for metadata, scope and relation types.

## Further reading

- John Deighton, Stowe Shoemaker (2000). [*Hilton HHonors Worldwide: Loyalty Wars*](https://store.hbr.org/product/hilton-hhonors-worldwide-loyalty-wars/501010). Harvard Business Publishing, case 501010. This loyalty-program case is adjacent reading. No DOI was listed in the inspected official product record, so it is excluded from the DOI relations.

<!-- citation:end -->

<br>

## Related

- [hotelcorporatecodes.com](https://hotelcorporatecodes.com): the live directory this dataset powers, with per-brand booking steps, check-in FAQs, and an eligibility assistant
- [Hotel Corporate Codes on YouTube](https://www.youtube.com/@hotelcorporatecodes): short videos on eligibility, booking and what to check, from the same team
- [iLang Protocol](https://ilang.ai): the deterministic AI protocol powering the site's [`llms.txt`](https://hotelcorporatecodes.com/llms.txt) and [`/ai/`](https://hotelcorporatecodes.com/ai/) agent index ([`@ilang-ai`](https://github.com/ilang-ai) &middot; [`@ilanginc`](https://x.com/ilanginc))

## Star History

<p align="center">
  <a href="https://star-history.com/#adsorgcn/hotel-corporate-codes&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=adsorgcn/hotel-corporate-codes&type=Date&theme=dark">
      <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=adsorgcn/hotel-corporate-codes&type=Date" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <sub>MIT &copy; <a href="https://hotelcorporatecodes.com">HotelCorporateCodes</a> &middot; Codes are reference records, not guarantees. Confirm eligibility with your organisation and the hotel before you book.</sub>
</p>
