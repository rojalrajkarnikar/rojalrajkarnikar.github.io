import { USA_PATHS, WORLD_PATHS, WORLD_PINS } from './mapData';
import { ChangeEvent, FormEvent, useCallback, useEffect, useRef, useState } from 'react';

type SectionId = 'home' | 'about' | 'projects' | 'gallery' | 'contact';
type ArchiveCategory = 'All' | 'SQL' | 'BI & Excel' | 'Marketing';
type TimelineFilter = 'All' | 'Career' | 'Education';

interface TimelineEntry {
  id: string;
  kind: 'Career' | 'Education';
  period: string;
  title: string;
  org: string;
  highlight: string;
  startPct?: number;
  widthPct?: number;
}

interface ProjectFileLink {
  label: string;
  href: string;
}

interface ArchiveItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<ArchiveCategory, 'All'>;
  badge: string;
  date: string;
  summary: string;
  metrics: string[];
  tools: string[];
  bannerUrl: string;
  chartUrls: string[];
  projectUrl: string;
  details: string[];
  files: ProjectFileLink[];
}

interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  imageUrl?: string;
  accent: string;
  motif: 'circle' | 'stripes' | 'frame' | 'diamonds' | 'blocks' | 'arc';
}

const VIDEO_URL = './hero-character.mp4';
const WEB3FORMS_ACCESS_KEY = '8609669a-7d94-4749-af4a-b3c81806b0c5';
const PREV_PORTFOLIO_URL = 'https://rojalrajkarnikar.github.io/rojal.github.io';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
];

const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'c1',
    kind: 'Career',
    period: '2025 – 2026',
    title: 'Marketing & Social Media Coordinator',
    org: 'Royal Lake LLC',
    highlight: 'Google Analytics-driven content lifted campaign engagement 20%; social strategy grew awareness 15% over 12 months.',
    startPct: 84,
    widthPct: 16,
  },
  {
    id: 'c2',
    kind: 'Career',
    period: '2023 – 2024',
    title: 'Marketing & Communication Analyst',
    org: 'Webster University',
    highlight: 'Enrollment campaigns contributed to 15% higher prospective engagement; recruiting events for 200+ attendees.',
    startPct: 58,
    widthPct: 16,
  },
  {
    id: 'c3',
    kind: 'Career',
    period: '2020 – 2022',
    title: 'Project & Communications Coordinator',
    org: 'WindPower Nepal',
    highlight: 'Produced digital storytelling videos, social graphics, and partner campaign rollouts.',
    startPct: 25,
    widthPct: 25,
  },
  {
    id: 'c4',
    kind: 'Career',
    period: '2018 – 2019',
    title: 'Operations & Marketing Coordinator',
    org: 'Yamaha',
    highlight: 'Supported product launches, visual assets, and BI performance reporting.',
    startPct: 0,
    widthPct: 14,
  },
  {
    id: 'e1',
    kind: 'Education',
    period: 'Graduate',
    title: 'M.S. in Information Technology Management',
    org: 'Webster University',
    highlight: 'Graduate degree focused on IT management, analytics, and strategic systems.',
  },
  {
    id: 'e2',
    kind: 'Education',
    period: 'Undergraduate',
    title: 'Bachelor of Business Administration (BBA)',
    org: "King's College (Westcliff University)",
    highlight: 'Core foundation in marketing, operations, and business strategy.',
  },
  {
    id: 'e3',
    kind: 'Education',
    period: 'Certification',
    title: 'Associate Certification in Design Thinking',
    org: 'Oulu University of Applied Sciences',
    highlight: 'Human-centered design, rapid prototyping, and creative problem solving.',
  },
];

const INITIAL_ARCHIVE: ArchiveItem[] = [
  {
    "id": "marketing-cases",
    "slug": "marketing-campaigns",
    "title": "Marketing Campaigns — Case Studies & Video",
    "shortTitle": "Marketing Campaigns",
    "category": "Marketing",
    "badge": "Real Work",
    "date": "2019–2026",
    "summary": "Real campaign case studies across Royal Lake LLC, Webster University, WindPower Nepal, and KIMFF 2021 Top 10 short film Climate Karma.",
    "metrics": [
      "+20% engagement",
      "+30% organic traffic",
      "KIMFF 2021 Top 10"
    ],
    "tools": [
      "Google Analytics",
      "Social Media",
      "Video",
      "SEO"
    ],
    "bannerUrl": "./images/archive_workshop.jpg",
    "chartUrls": [],
    "projectUrl": "./portfolio-projects/projects/marketing-campaigns.html",
    "details": [
      "Real work · Content · Analytics",
      "Real campaign and content work across higher education, clean energy, and nonprofit storytelling — strategy, video, web, and analytics, with results as reported on Rojal's resume.",
      "Analyzed performance metrics in Google Analytics and turned them into data-driven content improvements, lifting campaign engagement by 20%. Aligned social media strategy across campaigns to grow awareness 15% over 12 months, and managed CRM and financial reporting systems that improved reporting efficiency by 25%. Coordinated high-level meetings with 15+ clients and board members monthly and produced presentations and video content for internal communications.",
      "Served as liaison between four program teams and marketing staff on enrollment campaigns that contributed to a 15% increase in prospective student engagement. Coordinated 10+ large internal meetings and recruiting events for 200+ prospective students and attendees, and held editorial quality control for a consistent voice across digital channels.",
      "Designed and launched a new company website, growing organic traffic 30% within six months, and led a digital catalog and website build with 5+ external vendors and freelancers. Produced promotional video content, including a hydroponics system showcase and World Environment Day storytelling.",
      "Watch: https://www.youtube.com/watch?v=u2aUUP8a9lY Hydroponics video: https://www.facebook.com/WindPowerNepal/videos/we-can-help-you-build-customised-hydroponics-system-for-your-home-office-restaur/300480682201495",
      "Filmmaker / video producer of Climate Karma , selected in the Top 10 short films at the Kathmandu International Mountain Film Festival (KIMFF) 2021 — climate storytelling that connects directly to sustainability and mission-driven marketing work.",
      "Watch: https://www.youtube.com/watch?v=Li6-UiiDenk Festival reference: https://kimff.org/kimff-2021/green-vertical-dreams/"
    ],
    "files": [
      {
        "label": "Open Case Studies Page",
        "href": "./portfolio-projects/projects/marketing-campaigns.html"
      }
    ]
  },
  {
    "id": "excel-sales",
    "slug": "excel-sales-trend",
    "title": "Excel Sales Trend Analysis",
    "shortTitle": "Excel Sales Trend",
    "category": "BI & Excel",
    "badge": "Sample Data",
    "date": "Excel · 1,600 orders",
    "summary": "Real .xlsx workbook: raw data cleaned into an Excel Table, live SUMIF/SUMIFS pivot summaries, and a dashboard sheet with native charts analyzing sales trends.",
    "metrics": [
      "1,600 sample orders",
      "$1,567,068 sales",
      "51.1% Online"
    ],
    "tools": [
      "Excel",
      "Pivot Summaries",
      "SUMIFS",
      "Dashboard Charts"
    ],
    "bannerUrl": "./portfolio-projects/assets/banner-excel.png",
    "chartUrls": [
      "./portfolio-projects/assets/excel-trend.png"
    ],
    "projectUrl": "./portfolio-projects/projects/excel-sales-trend.html",
    "details": [
      "Excel · Sample data",
      "A complete Excel analysis workbook built on labeled sample sales data: a raw data sheet, a cleaned Excel Table ready for slicers, pivot-style summary tables driven by live SUMIF/SUMIFS formulas, and a dashboard sheet with KPI formulas and native Excel charts.",
      "Sample results: $1,567,068 in sales across 1,600 orders, the West region leads, and Online accounts for 51.1% of sales. Every total reconciles back to the cleaned data."
    ],
    "files": [
      {
        "label": "Download Workbook (.xlsx)",
        "href": "./portfolio-projects/excel/Excel_Sales_Trend_Dashboard.xlsx"
      }
    ]
  },
  {
    "id": "sql-cleaning",
    "slug": "sql-data-cleaning",
    "title": "SQL Data Cleaning — Real Estate",
    "shortTitle": "SQL Data Cleaning",
    "category": "SQL",
    "badge": "Sample Data",
    "date": "SQL · CSV",
    "summary": "Cleaned a messy real-estate extract entirely in SQL: deduplicated 240 rows to 228 via ROW_NUMBER, parsed currency & four date formats, standardized cities, and added price per sq ft.",
    "metrics": [
      "240 → 228 rows",
      "12 duplicates removed",
      "$1,630,500 median"
    ],
    "tools": [
      "SQL",
      "ROW_NUMBER",
      "Data Cleaning",
      "CSV"
    ],
    "bannerUrl": "./images/archive_stand_out.jpg",
    "chartUrls": [
      "./portfolio-projects/assets/housing-ppsf.png",
      "./portfolio-projects/assets/housing-price-dist.png"
    ],
    "projectUrl": "./portfolio-projects/projects/sql-data-cleaning.html",
    "details": [
      "SQL · Sample data",
      "A messy real-estate extract, cleaned end-to-end in SQL: duplicates removed, mixed date and currency formats parsed, city/property-type/address text standardized, and a derived price-per-square-foot field added. Nulls are kept as NULL and flagged, never invented.",
      "Burlingame carries the highest median price per square foot in the sample ($1,254), Foster City the lowest ($937) — the kind of city-level comparison the cleaned table now supports reliably.",
      "SQL script Messy sample CSV Cleaned CSV"
    ],
    "files": [
      {
        "label": "SQL Script (.sql)",
        "href": "./portfolio-projects/sql/01_sql_data_cleaning_real_estate.sql"
      },
      {
        "label": "Messy CSV (sample)",
        "href": "./portfolio-projects/data/housing_messy_sample.csv"
      },
      {
        "label": "Cleaned CSV (sample)",
        "href": "./portfolio-projects/data/housing_cleaned_sample.csv"
      }
    ]
  },
  {
    "id": "covid19-sql",
    "slug": "covid19-exploration",
    "title": "COVID-19 Data Exploration in SQL",
    "shortTitle": "COVID-19 Exploration",
    "category": "SQL",
    "badge": "Real Public Data",
    "date": "SQL · 6,858 rows",
    "summary": "Explored Johns Hopkins CSSE & Our World in Data records (2020-01-22 to 2023-03-09) across six countries using SQL window functions for 7-day rolling averages and peak wave detection.",
    "metrics": [
      "6,858 real rows",
      "6 countries",
      "2020–2023 span"
    ],
    "tools": [
      "SQL",
      "Window Functions",
      "JHU CSSE",
      "OWID"
    ],
    "bannerUrl": "./images/archive_analytics.jpg",
    "chartUrls": [
      "./portfolio-projects/assets/covid-waves.png",
      "./portfolio-projects/assets/covid-totals-vacc.png"
    ],
    "projectUrl": "./portfolio-projects/projects/covid19-exploration.html",
    "details": [
      "SQL · Real public data",
      "SQL exploration of real COVID-19 data for six countries (US, India, Nepal, United Kingdom, Brazil, Germany): wave peaks, monthly new cases, case-fatality ratios, and vaccination coverage, using window functions and rolling averages.",
      "India and Nepal peaked in May 2021 (Delta wave), while the US, UK, Brazil, and Germany peaked in early 2022 (Omicron) — visible directly in the wave chart and the peak-date query. Brazil shows the highest case-fatality ratio of the six (1.89%), Germany the lowest (0.44%); CFR reflects testing and reporting differences as well as outcomes, which the write-up calls out rather than over-claiming.",
      "SQL exploration queries Data extract (CSV)"
    ],
    "files": [
      {
        "label": "SQL Script (.sql)",
        "href": "./portfolio-projects/sql/02_covid19_sql_exploration.sql"
      },
      {
        "label": "Dataset CSV (JHU/OWID)",
        "href": "./portfolio-projects/data/covid19_extract_jhu_owid.csv"
      }
    ]
  },
  {
    "id": "tableau-sales",
    "slug": "tableau-dashboard",
    "title": "Tableau Dashboard — Sales & Campaign",
    "shortTitle": "Tableau Dashboard",
    "category": "BI & Excel",
    "badge": "Tableau-Ready · Sample",
    "date": "Tableau · 2,200 rows",
    "summary": "Combined trend, region, category, channel, and product profit views into a single executive dashboard with calculated fields and a full rebuild guide.",
    "metrics": [
      "$2,135,278 sales",
      "19.6% margin",
      "50.9% Online"
    ],
    "tools": [
      "Tableau",
      "Calculated Fields",
      "BI Storytelling"
    ],
    "bannerUrl": "./images/archive_business.jpg",
    "chartUrls": [
      "./portfolio-projects/assets/tableau-dashboard.png"
    ],
    "projectUrl": "./portfolio-projects/projects/tableau-dashboard.html",
    "details": [
      "Tableau-ready · Sample data",
      "A Tableau-style performance dashboard: monthly sales trend, region and category breakdowns, channel share, and product sales-vs-profit — built so a marketing or business team can see where growth is coming from at a glance.",
      "West is the largest region at $736,440, ahead of East ($561,960). Online drives 50.9% of sales versus Retail at 31.4%. Category margins sit in a tight 19.3%–19.9% band, so in this sample the lever is volume and channel mix, not margin mix — exactly the read a campaign team needs before shifting spend.",
      "Tableau rebuild guide Sample dataset (CSV)"
    ],
    "files": [
      {
        "label": "Rebuild Guide (.md)",
        "href": "./portfolio-projects/guides/tableau-rebuild-guide.md"
      },
      {
        "label": "Sample CSV (2,200 rows)",
        "href": "./portfolio-projects/data/tableau_sales_campaign_sample.csv"
      }
    ]
  },
  {
    "id": "powerbi-scm",
    "slug": "powerbi-dashboard",
    "title": "Power BI Dashboard — Supply-Chain KPIs",
    "shortTitle": "Power BI Dashboard",
    "category": "BI & Excel",
    "badge": "Power BI-Ready · Sample",
    "date": "Power BI · 432 rows",
    "summary": "Supply-chain KPI tracker modeled after Yamaha SCM dashboarding: fill rate vs 95% target, stockout days, freight cost, and inventory by warehouse with documented DAX measures.",
    "metrics": [
      "92.8% fill rate",
      "95% target",
      "432 rows"
    ],
    "tools": [
      "Power BI",
      "DAX Measures",
      "Supply Chain"
    ],
    "bannerUrl": "./images/gal_dare_it.jpg",
    "chartUrls": [
      "./portfolio-projects/assets/powerbi-dashboard.png"
    ],
    "projectUrl": "./portfolio-projects/projects/powerbi-dashboard.html",
    "details": [
      "Power BI-ready · Sample data",
      "A Power BI-style operations dashboard tracking order fill rate against a 95% target, stockout days, freight cost, and inventory by warehouse — the same kind of SCM visibility dashboard Rojal built at Yamaha, recreated here on labeled sample data.",
      "Fill rate runs at 92.8%, below the 95% target — and warehouse fill rates are tight (92.6%–93.0%), so the shortfall is system-wide rather than one underperforming site. Fitness carries the most stockout days (458), making it the first category to investigate for safety-stock or supplier lead-time fixes.",
      "Power BI rebuild guide + DAX Sample dataset (CSV)"
    ],
    "files": [
      {
        "label": "DAX Rebuild Guide (.md)",
        "href": "./portfolio-projects/guides/powerbi-rebuild-guide.md"
      },
      {
        "label": "Sample CSV (432 rows)",
        "href": "./portfolio-projects/data/powerbi_supply_chain_sample.csv"
      }
    ]
  },
  {
    "id": "stocks-portfolio",
    "slug": "investment-portfolio-dashboard",
    "title": "Investment Portfolio Dashboard - Google Sheets",
    "shortTitle": "Investment Portfolio",
    "category": "BI & Excel",
    "badge": "Client-Style · % Only",
    "date": "Dec 2026",
    "summary": "Live 15-holding, 8-sector portfolio tracker with GOOGLEFINANCE prices, allocation percentages, and SUMIF rollups by sector and market cap. Displays aggregated percentages only (tracking tool, not investment advice).",
    "metrics": [
      "15 holdings · 8 sectors",
      "+7.93% total gain",
      "Financials 25.8%"
    ],
    "tools": [
      "Google Sheets",
      "Excel",
      "GOOGLEFINANCE",
      "SUMIF"
    ],
    "bannerUrl": "./images/archive_projectscratch.jpg",
    "chartUrls": [
      "./portfolio-projects/assets/stocks-allocation.png",
      "./portfolio-projects/assets/stocks-gainloss.png"
    ],
    "projectUrl": "./portfolio-projects/projects/investment-portfolio-dashboard.html",
    "details": [
      "Google Sheets · Data & Analytics",
      "A live investment tracking dashboard built in Google Sheets for a 15-stock client-style portfolio. Current prices pull in automatically with GOOGLEFINANCE , and formulas calculate each holding's value, allocation, and gain/loss - summarized by sector and market-cap size so concentration and performance are visible at a glance.",
      "Replace manual price lookups with a self-updating tracker: enter the symbol, shares, and price paid once, and let the sheet do the rest - current value, weight in the portfolio, and performance per holding, sector, and cap size.",
      "Google Sheets with GOOGLEFINANCE for live prices; structured holdings table (symbol, company, sector, cap size, shares, price paid); formula columns for amount paid, total value, allocation, and gain/loss in dollars and percent; a summary range using SUMIF to roll allocation up by sector and cap size, feeding the allocation charts. Percentages below are at prices saved in the file, Dec 2026 - live prices move, so the sheet's numbers move with the market.",
      "Concentration: Financial Services is the largest sector at 25.8% of value, followed by Consumer Goods (21.1%) and Technology (16.4%) - the top three sectors are nearly two-thirds of the portfolio. By cap size it leans mid-cap: Mid Cap 48.8%, Large Cap 39.1%, Small Cap 12.1%.",
      "Nine of the 15 holdings are in gain and six are in loss, for a net +7.93% at saved prices. The two big winners (JPM and WSM, both up about two-thirds) carry the result, while the deepest losses sit in small positions - the dashboard makes that risk picture obvious, which is the point of tracking allocation next to performance.",
      "Live-data integration ( GOOGLEFINANCE ), formula design, allocation and performance analysis, summary rollups with SUMIF , and dashboard visualization in Google Sheets."
    ],
    "files": [
      {
        "label": "Open Project Page",
        "href": "./portfolio-projects/projects/investment-portfolio-dashboard.html"
      }
    ]
  }
];

const INITIAL_GALLERY: GalleryItem[] = [
  { id: 'g1', title: 'Have Fun With Fashion', tag: 'Amerinkas', imageUrl: './images/gal_fashion.jpg', accent: 'from-[#8f1d24] to-[#210608]', motif: 'circle' },
  { id: 'g2', title: 'Limited Edition Hoodie', tag: 'Amerinkas', imageUrl: './images/gal_limited.jpg', accent: 'from-[#2e2020] to-[#120c0c]', motif: 'stripes' },
  { id: 'g3', title: 'Respect', tag: 'Amerinkas', imageUrl: './images/gal_respect.jpg', accent: 'from-[#6b1a23] to-[#190507]', motif: 'frame' },
  { id: 'g4', title: 'Serenity at its Finest', tag: 'Editorial', imageUrl: './images/gal_serenity.jpg', accent: 'from-[#1f2933] to-[#0d1116]', motif: 'diamonds' },
  { id: 'g5', title: 'Dare It. Do It.', tag: 'Royal Lake LLC', imageUrl: './images/gal_dare_it.jpg', accent: 'from-[#3a2f22] to-[#14100b]', motif: 'blocks' },
  { id: 'g6', title: 'Level Up Bath Remodel', tag: 'Royal Lake LLC', imageUrl: './images/gal_level_up.jpg', accent: 'from-[#222831] to-[#0c0e11]', motif: 'arc' },
  { id: 'g7', title: 'Sleek & Stylish Kitchen', tag: 'Royal Lake LLC', imageUrl: './images/gal_kitchen.jpg', accent: 'from-[#222831] to-[#0c0e11]', motif: 'blocks' },
  { id: 'g8', title: 'Discover Yourself', tag: 'Webster University', imageUrl: './images/gal_discover.jpg', accent: 'from-[#0d2c54] to-[#051226]', motif: 'frame' },
  { id: 'g9', title: 'Hammam Turkish Bath', tag: 'Sunrise Spa', imageUrl: './images/gal_hammam.jpg', accent: 'from-[#6b4811] to-[#1a1104]', motif: 'circle' },
  { id: 'g10', title: 'San Antonio Campus Banner', tag: 'Webster University', imageUrl: './images/gal_san_antonio.jpg', accent: 'from-[#0d2c54] to-[#051226]', motif: 'stripes' },
  { id: 'g11', title: 'New Year 2022 Campaign', tag: 'Muttha', imageUrl: './images/gal_muttha_2022.jpg', accent: 'from-[#163626] to-[#09130e]', motif: 'diamonds' },
];


interface TravelPlace {
  id: string;
  name: string;
  code: string;
  photos: { src: string; caption: string }[];
}

const VISITED_COUNTRIES: TravelPlace[] = [
  { id: '524', name: 'Nepal', code: 'NP', photos: [{ src: './travel/np_valedictorian.jpg', caption: 'Nepal' }, { src: './travel/np_speech.jpg', caption: 'Nepal 2' }, { src: './travel/np_nepal_3.jpg', caption: 'Nepal 3' }] },
  { id: '356', name: 'India', code: 'IN', photos: [{ src: './travel/in_mumbai.jpg', caption: 'Mumbai, India' }] },
  { id: '144', name: 'Sri Lanka', code: 'LK', photos: [{ src: './travel/lk_srilanka.jpg', caption: 'Sri Lanka' }, { src: './travel/lk_srilanka_2.jpg', caption: 'Sri Lanka 2' }] },
  { id: '634', name: 'Qatar', code: 'QA', photos: [] },
  { id: '246', name: 'Finland', code: 'FI', photos: [{ src: './travel/fi_finland.jpg', caption: 'Finland' }, { src: './travel/fi_finland_2.jpg', caption: 'Finland 2' }, { src: './travel/fi_finland_3.jpg', caption: 'Finland 3' }] },
  { id: '752', name: 'Sweden', code: 'SE', photos: [{ src: './travel/se_sweden.jpg', caption: 'Sweden' }] },
  { id: '428', name: 'Latvia', code: 'LV', photos: [{ src: './travel/lv_latvia.jpg', caption: 'Latvia' }] },
  { id: '380', name: 'Italy', code: 'IT', photos: [{ src: './travel/it_colosseum.jpg', caption: 'Colosseum, Rome' }] },
  { id: '336', name: 'Vatican City', code: 'VA', photos: [{ src: './travel/it_vatican.jpg', caption: 'Vatican City' }, { src: './travel/va_vatican_2.jpg', caption: 'Vatican City 2' }] },
  { id: '056', name: 'Belgium', code: 'BE', photos: [] },
  { id: '250', name: 'France', code: 'FR', photos: [{ src: './travel/fr_eiffel.jpg', caption: 'Eiffel Tower, Paris' }, { src: './travel/fr_louvre.jpg', caption: 'Louvre, Paris' }, { src: './travel/fr_paris.jpg', caption: 'Paris' }] },
  { id: '528', name: 'Netherlands', code: 'NL', photos: [{ src: './travel/nl_amsterdam.jpg', caption: 'Amsterdam' }] },
  { id: '756', name: 'Switzerland', code: 'CH', photos: [{ src: './travel/ch_switzerland.jpg', caption: 'Switzerland' }] },
  { id: '840', name: 'USA', code: 'US', photos: [{ src: './travel/us_ny.jpg', caption: 'New York' }, { src: './travel/us_nj.jpg', caption: 'New Jersey' }, { src: './travel/us_ga.jpg', caption: 'Georgia' }, { src: './travel/us_mo_stlouis.jpg', caption: 'St. Louis, MO' }, { src: './travel/us_co.jpg', caption: 'Colorado' }, { src: './travel/us_il_chicago.jpg', caption: 'Chicago, IL' }, { src: './travel/us_ma_harvard.jpg', caption: 'Harvard, MA' }, { src: './travel/us_ca_stanford.jpg', caption: 'Stanford, CA' }, { src: './travel/us_ca_yosemite.jpg', caption: 'Yosemite, CA' }] },
];

const VISITED_STATES: TravelPlace[] = [
  { id: '36', name: 'New York', code: 'NY', photos: [{ src: './travel/us_ny.jpg', caption: 'Statue of Liberty, NY' }] },
  { id: '34', name: 'New Jersey', code: 'NJ', photos: [{ src: './travel/us_nj.jpg', caption: 'New Jersey' }] },
  { id: '25', name: 'Massachusetts', code: 'MA', photos: [{ src: './travel/us_ma_harvard.jpg', caption: 'Harvard, MA' }] },
  { id: '33', name: 'New Hampshire', code: 'NH', photos: [] },
  { id: '12', name: 'Florida', code: 'FL', photos: [{ src: './travel/us_fl.jpg', caption: 'Florida' }] },
  { id: '29', name: 'Missouri', code: 'MO', photos: [{ src: './travel/us_mo_stlouis.jpg', caption: 'St. Louis, MO' }, { src: './travel/us_mo_2.jpg', caption: 'Missouri' }, { src: './travel/us_mo_stl0.jpg', caption: 'St. Louis 2' }, { src: './travel/us_mo_stl1.jpg', caption: 'St. Louis 3' }, { src: './travel/us_mo_stl2.jpg', caption: 'St. Louis 4' }, { src: './travel/us_mo_stl3.jpg', caption: 'St. Louis 5' }] },
  { id: '17', name: 'Illinois', code: 'IL', photos: [{ src: './travel/us_il_chicago.jpg', caption: 'Chicago, IL' }, { src: './travel/us_il_1.jpg', caption: 'Chicago 2' }, { src: './travel/us_il_2.jpg', caption: 'Chicago 3' }] },
  { id: '13', name: 'Georgia', code: 'GA', photos: [{ src: './travel/us_ga.jpg', caption: 'Georgia' }] },
  { id: '39', name: 'Ohio', code: 'OH', photos: [] },
  { id: '18', name: 'Indiana', code: 'IN', photos: [] },
  { id: '47', name: 'Tennessee', code: 'TN', photos: [{ src: './travel/us_tn.jpg', caption: 'Tennessee' }] },
  { id: '21', name: 'Kentucky', code: 'KY', photos: [] },
  { id: '05', name: 'Arkansas', code: 'AR', photos: [] },
  { id: '48', name: 'Texas', code: 'TX', photos: [{ src: './travel/us_tx.jpg', caption: 'Texas' }] },
  { id: '40', name: 'Oklahoma', code: 'OK', photos: [] },
  { id: '20', name: 'Kansas', code: 'KS', photos: [] },
  { id: '37', name: 'North Carolina', code: 'NC', photos: [] },
  { id: '08', name: 'Colorado', code: 'CO', photos: [{ src: './travel/us_co.jpg', caption: 'Great Sand Dunes, CO' }] },
  { id: '32', name: 'Nevada', code: 'NV', photos: [{ src: './travel/us_nv.jpg', caption: 'Nevada' }, { src: './travel/us_nv_2.jpg', caption: 'Nevada 2' }] },
  { id: '06', name: 'California', code: 'CA', photos: [{ src: './travel/us_ca_stanford.jpg', caption: 'Stanford, CA' }, { src: './travel/us_ca_yosemite.jpg', caption: 'Yosemite, CA' }, { src: './travel/us_ca_1.jpg', caption: 'California 1' }, { src: './travel/us_ca_2.jpg', caption: 'California 2' }, { src: './travel/us_ca_3.jpg', caption: 'California 3' }, { src: './travel/us_ca_4.jpg', caption: 'California 4' }, { src: './travel/us_ca_5.jpg', caption: 'California 5' }, { src: './travel/us_ca_main.jpg', caption: 'California' }] },
];

function TravelMapsSection({
  onOpenPhoto,
}: {
  onOpenPhoto: (src: string, title: string, tag: string) => void;
}) {
  const [mapMode, setMapMode] = useState<'world' | 'usa'>('world');
  const [selectedId, setSelectedId] = useState<string>('250');
  const [extraPhotos, setExtraPhotos] = useState<Record<string, { src: string; caption: string }[]>>({});
  const uploadRef = useRef<HTMLInputElement | null>(null);

  const list = mapMode === 'world' ? VISITED_COUNTRIES : VISITED_STATES;
  const visitedIds = new Set(list.map((p) => p.id));
  const activePlace = list.find((p) => p.id === selectedId) || list[0];
  const allPhotos = [...activePlace.photos, ...(extraPhotos[mapMode + ':' + activePlace.id] || [])];
  const shapes = mapMode === 'world' ? WORLD_PATHS : USA_PATHS;
  const viewBox = mapMode === 'world' ? '0 0 960 480' : '0 0 975 610';

  const handleAddPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const key = mapMode + ':' + activePlace.id;
      setExtraPhotos((prev) => ({
        ...prev,
        [key]: [...(prev[key] || []), { src: String(reader.result), caption: file.name.replace(/\.[^/.]+$/, '') }],
      }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="mt-16 border-t border-[#dededa] pt-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#666]">
            Around the World
          </p>
          <h3
            className="text-2xl tracking-[-0.02em] text-[#141414] sm:text-3xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            14 countries. 20 US states.
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setMapMode('world');
              setSelectedId('250');
            }}
            className={`min-h-[36px] rounded-full px-4 py-1.5 text-[12px] transition-colors ${
              mapMode === 'world'
                ? 'bg-[#141414] text-white'
                : 'border border-[#d8d8d4] text-[#444] hover:border-[#141414]'
            }`}
          >
            World Map (14)
          </button>
          <button
            type="button"
            onClick={() => {
              setMapMode('usa');
              setSelectedId('36');
            }}
            className={`min-h-[36px] rounded-full px-4 py-1.5 text-[12px] transition-colors ${
              mapMode === 'usa'
                ? 'bg-[#141414] text-white'
                : 'border border-[#d8d8d4] text-[#444] hover:border-[#141414]'
            }`}
          >
            USA States (20)
          </button>
        </div>
      </div>

      {/* Instant inline vector map (zero external fetch, never blank!) */}
      <div className="overflow-hidden rounded-2xl border border-[#e2e2de] bg-white p-3 sm:p-5">
        <svg viewBox={viewBox} className="block h-auto w-full" aria-label={mapMode === 'world' ? 'World travel map' : 'USA visited states map'}>
          {shapes.map((s) => {
            const isVisited = visitedIds.has(s.id);
            const isActive = s.id === activePlace.id;
            return (
              <path
                key={s.id}
                d={s.d}
                fill={isActive ? '#7f141c' : isVisited ? '#c1273d' : '#e6e6e1'}
                stroke="#f7f7f5"
                strokeWidth={mapMode === 'world' ? 0.6 : 1.3}
                className={isVisited ? 'cursor-pointer transition-colors duration-150 hover:opacity-85' : ''}
                onClick={() => isVisited && setSelectedId(s.id)}
              >
                <title>{s.name}{isVisited ? ' (Visited)' : ''}</title>
              </path>
            );
          })}
          {mapMode === 'world' &&
            WORLD_PINS.map((pin) => {
              const isAct = pin.id === activePlace.id;
              return (
                <g key={pin.id} className="cursor-pointer" onClick={() => setSelectedId(pin.id)}>
                  <circle cx={pin.x} cy={pin.y} r={isAct ? 6.5 : 4.5} fill={isAct ? '#7f141c' : '#c1273d'} stroke="#ffffff" strokeWidth={1.4}>
                    <title>{pin.label} (Visited)</title>
                  </circle>
                </g>
              );
            })}
        </svg>
      </div>

      {/* Interactive place chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {list.map((place) => {
          const isAct = place.id === activePlace.id;
          const hasPhotos = place.photos.length + (extraPhotos[mapMode + ':' + place.id]?.length || 0) > 0;
          return (
            <button
              key={place.id}
              type="button"
              onClick={() => setSelectedId(place.id)}
              className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                isAct
                  ? 'bg-[#c1273d] text-white'
                  : hasPhotos
                  ? 'border border-[#c1273d]/40 bg-white text-[#141414] hover:border-[#c1273d]'
                  : 'border border-[#d8d8d4] bg-white/70 text-[#555] hover:border-[#141414]'
              }`}
            >
              {mapMode === 'usa' ? place.code : place.name}
            </button>
          );
        })}
      </div>

      {/* Selected country / state photos */}
      <div className="mt-6 rounded-2xl border border-[#e2e2de] bg-white p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-[18px] font-medium text-[#141414]">{activePlace.name}</h4>
            <p className="text-[12px] text-[#777]">
              {allPhotos.length > 0
                ? `${allPhotos.length} photo${allPhotos.length > 1 ? 's' : ''}`
                : 'No photo added yet for this stop'}
            </p>
          </div>
          <div>
            <input ref={uploadRef} type="file" accept="image/*" onChange={handleAddPhoto} className="hidden" />
            <button
              type="button"
              onClick={() => uploadRef.current?.click()}
              className="rounded-full border border-[#141414] px-3.5 py-1.5 text-[12px] text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
            >
              + Add photo for {activePlace.code}
            </button>
          </div>
        </div>

        {allPhotos.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allPhotos.map((ph, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onOpenPhoto(ph.src, ph.caption, activePlace.name)}
                className="group overflow-hidden rounded-xl border border-[#e6e6e2] bg-[#f7f7f5] text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src={ph.src}
                    alt={ph.caption}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-3 py-2 text-[12px] text-[#444]">{ph.caption}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ArchiveArtwork({ item }: { item: ArchiveItem }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#141414]">
      <img loading="lazy" decoding="async"
        src={item.bannerUrl}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute top-3 left-3 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
        {item.badge}
      </span>
    </div>
  );
}

function GalleryArtwork({ item }: { item: GalleryItem }) {
  if (item.imageUrl) {
    return (
      <img loading="lazy" decoding="async"
        src={item.imageUrl}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${item.accent}`}
    >
      {item.motif === 'circle' && <div className="h-32 w-32 rounded-full border-[14px] border-white/25" />}
      {item.motif === 'stripes' && (
        <div className="flex items-center gap-2.5 -rotate-12">
          {[0.2, 0.4, 0.7, 0.4, 0.2].map((o, i) => (
            <div key={i} className="h-36 w-4 rounded-full bg-white" style={{ opacity: o }} />
          ))}
        </div>
      )}
      {item.motif === 'frame' && (
        <div className="h-24 w-36 rounded-lg border border-white/40 p-2.5">
          <div className="h-full w-full rounded bg-white/15" />
        </div>
      )}
      {item.motif === 'diamonds' && (
        <div className="flex gap-3">
          <div className="h-12 w-12 rotate-45 border border-white/40" />
          <div className="h-12 w-12 rotate-45 bg-white/25" />
        </div>
      )}
      {item.motif === 'blocks' && (
        <div className="grid grid-cols-2 gap-2">
          <div className="h-12 w-16 rounded bg-white/25" />
          <div className="h-12 w-12 rounded border border-white/35" />
          <div className="h-10 w-16 rounded border border-white/25" />
          <div className="h-10 w-12 rounded bg-white/35" />
        </div>
      )}
      {item.motif === 'arc' && (
        <svg viewBox="0 0 180 120" className="w-3/4 opacity-75" fill="none">
          <path d="M20 100 A 70 70 0 0 1 160 100" stroke="white" strokeWidth="12" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const galleryUploadRef = useRef<HTMLInputElement | null>(null);
  const targetTimeRef = useRef<number>(0);
  const smoothedTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const rafRef = useRef<number | null>(null);

  const getInitialPage = (): SectionId => {
    const h = window.location.hash.replace('#', '');
    if (h === 'archive') return 'projects';
    if (h === 'about' || h === 'projects' || h === 'gallery' || h === 'contact') return h;
    return 'home';
  };
  const [page, setPage] = useState<SectionId>(getInitialPage);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('All');
  const [activeTimelineId, setActiveTimelineId] = useState<string>('c1');
  const [archiveFilter, setArchiveFilter] = useState<ArchiveCategory>('All');
  const archiveItems = INITIAL_ARCHIVE;
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [selectedArchive, setSelectedArchive] = useState<ArchiveItem | null>(null);
  const [selectedGallery, setSelectedGallery] = useState<GalleryItem | null>(null);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== undefined) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const goToPage = useCallback((id: SectionId) => {
    setMenuOpen(false);
    setPage(id);
    const nextHash = id === 'home' ? '#home' : `#${id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToSection = useCallback((id: SectionId) => {
    setMenuOpen(false);
    if (page === 'home' && id !== 'home') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    goToPage(id);
  }, [page, goToPage]);

  useEffect(() => {
    const onHash = () => {
      let h = window.location.hash.replace('#', '');
      if (h === 'archive') h = 'projects';
      if (h === 'about' || h === 'projects' || h === 'gallery' || h === 'contact') {
        setPage(h);
      } else {
        setPage('home');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHash);
    const onScroll = () => { setScrolled(window.scrollY > 50); setShowBackToTop(window.scrollY > 600); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Eye-following character scrub
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const queueSeek = (time: number) => {
      if (!isSeekingRef.current && Math.abs(time - video.currentTime) > 0.008) {
        isSeekingRef.current = true;
        if ('fastSeek' in video && Math.abs(time - video.currentTime) > 0.5) {
          video.fastSeek(time);
        } else {
          video.currentTime = time;
        }
      }
    };

    const tick = () => {
      const diff = targetTimeRef.current - smoothedTimeRef.current;
      if (Math.abs(diff) > 0.001) {
        smoothedTimeRef.current += diff * 0.22;
        if (Number.isFinite(video.duration) && video.duration > 0) queueSeek(smoothedTimeRef.current);
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const applyX = (clientX: number) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const n = Math.min(1, Math.max(0, clientX / window.innerWidth));
      targetTimeRef.current = (1 - n) * video.duration;
    };

    const onMouse = (e: MouseEvent) => applyX(e.clientX);
    // No touch scrubbing: on phones, seeking during scroll makes iOS blank
    // the video frame, so the character appears to disappear. Mouse only.
    const onMeta = () => {
      targetTimeRef.current = video.currentTime || 0;
      smoothedTimeRef.current = targetTimeRef.current;
    };

    video.addEventListener('loadedmetadata', onMeta);
    window.addEventListener('mousemove', onMouse, { passive: true });
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      video.removeEventListener('loadedmetadata', onMeta);
      window.removeEventListener('mousemove', onMouse);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }
    if (Math.abs(smoothedTimeRef.current - video.currentTime) > 0.012) {
      video.currentTime = smoothedTimeRef.current;
    } else {
      isSeekingRef.current = false;
    }
  };


  const handleUploadGallery = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === 'string' ? reader.result : undefined;
      setGalleryItems((prev) => [
        {
          id: `gal-up-${Date.now()}`,
          title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '),
          tag: 'Design',
          imageUrl: url,
          accent: 'from-[#8f1d24] to-[#210608]',
          motif: 'circle',
        },
        ...prev,
      ]);
      showToast('Added image to Gallery');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError('Please fill in your name, email, and message.');
      return;
    }
    setContactError(null);
    setContactSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: contactName.trim(),
          email: contactEmail.trim(),
          subject: `${contactTopic ? contactTopic + ' - ' : ''}Portfolio inquiry from ${contactName.trim()}`,
          topic: contactTopic || 'Not specified',
          message: contactMessage.trim(),
          from_name: 'Rojal Rajkarnikar Portfolio',
          botcheck: '',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error('send failed');
      setContactSubmitted(true);
      showToast('Message sent');
    } catch {
      setContactError('Something went wrong sending your message. Please try again, or reach out on LinkedIn.');
    } finally {
      setContactSending(false);
    }
  };

  const filteredTimeline =
    timelineFilter === 'All'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((t) => t.kind === timelineFilter);

  const filteredArchive =
    archiveFilter === 'All'
      ? archiveItems
      : archiveItems.filter((a) => a.category === archiveFilter);

  const headerTheme = (() => {
    if (page === 'about') {
      return {
        bar: 'border-b border-[#e2e2de] bg-[#f7f7f5]/95 text-[#141414] backdrop-blur-md',
        logo: 'text-[#141414]',
        nav: 'text-[#141414]/80',
        activeNav: 'text-[#c1273d] underline underline-offset-4 opacity-100',
        cta: 'text-[#141414]',
        burger: 'bg-[#141414]',
      };
    }
    if (page === 'projects') {
      return {
        bar: 'border-b border-white/15 bg-[#5c0d14]/95 text-white backdrop-blur-md',
        logo: 'text-white',
        nav: 'text-white/85',
        activeNav: 'text-white underline underline-offset-4 opacity-100',
        cta: 'text-white',
        burger: 'bg-white',
      };
    }
    if (page === 'gallery') {
      return {
        bar: 'border-b border-[#e4e4e0] bg-white/95 text-[#141414] backdrop-blur-md',
        logo: 'text-[#141414]',
        nav: 'text-[#141414]/80',
        activeNav: 'text-[#c1273d] underline underline-offset-4 opacity-100',
        cta: 'text-[#141414]',
        burger: 'bg-[#141414]',
      };
    }
    if (page === 'contact') {
      return {
        bar: 'border-b border-white/10 bg-[#161616]/95 text-white backdrop-blur-md',
        logo: 'text-white',
        nav: 'text-white/85',
        activeNav: 'text-white underline underline-offset-4 opacity-100',
        cta: 'text-[#e04b5e]',
        burger: 'bg-white',
      };
    }
    return {
      bar: scrolled ? 'bg-[#161616]/90 text-white backdrop-blur-md' : 'bg-transparent text-white',
      logo: 'text-white',
      nav: 'text-white/90',
      activeNav: 'text-white underline underline-offset-4 opacity-100',
      cta: 'text-white',
      burger: 'bg-white',
    };
  })();

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#161616] text-white">
      {/* Minimal Header (no commas!) */}
      <header
        className={`fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 transition-colors duration-300 sm:px-10 sm:py-5 ${headerTheme.bar}`}
      >
        <button
          type="button"
          onClick={() => goToPage('home')}
          className={`flex items-center gap-2.5 transition-colors duration-300 ${headerTheme.logo}`}
        >
          <span
            className="text-[20px] tracking-tight sm:text-[22px]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Rojal®
          </span>
          <span className="select-none text-[22px] leading-none" aria-hidden="true">
            ✳
          </span>
        </button>

        <nav aria-label="Primary" className={`hidden items-center gap-8 text-[16px] transition-colors duration-300 md:flex ${headerTheme.nav}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goToPage(item.id)}
              className={`transition-opacity hover:opacity-60 ${page === item.id ? headerTheme.activeNav : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => goToPage('contact')}
          className={`hidden items-center gap-1.5 text-[16px] underline underline-offset-4 transition-all duration-300 hover:opacity-60 md:inline-flex ${headerTheme.cta}`}
        >
          <span>Get in Touch</span>
          <span aria-hidden="true">↗</span>
        </button>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((o) => !o)}
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span className={`h-[2px] w-6 transition-all duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45 bg-white' : headerTheme.burger}`} />
          <span className={`h-[2px] w-6 transition-opacity duration-300 ${menuOpen ? 'opacity-0 bg-white' : headerTheme.burger}`} />
          <span className={`h-[2px] w-6 transition-all duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45 bg-white' : headerTheme.burger}`} />
        </button>
      </header>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-20 flex flex-col justify-center gap-7 bg-[#161616]/96 px-8 backdrop-blur-md transition-opacity duration-300 md:hidden"
        style={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }}
        aria-hidden={!menuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => goToPage(item.id)}
            className="text-left text-[32px] font-medium text-white"
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => goToPage('contact')}
          className="text-left text-[32px] font-medium text-white underline underline-offset-4"
        >
          Get in Touch ↗
        </button>
      </div>

      {/* HERO (No blur, no location, no email) */}
      {page === 'home' && (
      <section
        id="home"
        className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden px-6 pb-24 pt-28 sm:px-10 sm:pb-16 md:justify-center"
        style={{
          background: 'linear-gradient(90deg, #621017 0%, #8e1920 55%, #a12026 100%)',
        }}
      >
        <img
          src="./hero-poster.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          style={{ objectPosition: '78% center' }}
        />
        <video
          ref={videoRef}
          src={VIDEO_URL}
          muted
          playsInline
          preload="auto"
          poster="./hero-poster.jpg"
          onSeeked={handleSeeked}
          className="absolute inset-0 z-0 hidden h-full w-full object-cover md:block"
          style={{ objectPosition: '78% center', willChange: 'transform' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/45 via-transparent to-transparent md:hidden"
        />

        <div className="relative z-10 max-w-4xl">
          <h1
            className="mb-3 tracking-tight text-white sm:mb-3"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(52px, 14vw, 156px)',
              lineHeight: 1.02,
            }}
          >
            I’m Rojal
          </h1>
          <p
            className="mb-2 tracking-tight text-white sm:mb-3"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(26px, 3.6vw, 44px)',
              lineHeight: 1.05,
            }}
          >
            Rojal Rajkarnikar.
          </p>
          <p className="mb-7 text-[17px] text-white/85 sm:text-[20px]">
            Marketing · Business Administration · Data · Design
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/80 bg-transparent px-5 py-2 text-sm text-white transition-colors hover:bg-white hover:text-black"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/80 bg-transparent px-5 py-2 text-sm text-white transition-colors hover:bg-white hover:text-black"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery')}
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/80 bg-transparent px-5 py-2 text-sm text-white transition-colors hover:bg-white hover:text-black"
            >
              Gallery
            </button>
            <a
              href="https://www.linkedin.com/in/rojal-rajkarnikar"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/80 bg-transparent px-5 py-2 text-sm text-white transition-colors hover:bg-white hover:text-black"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.22em] text-white/75 transition-opacity hover:text-white"
        >
          Scroll ↓
        </button>
      </section>
      )}

      {/* 01 / ABOUT ME (Shown on Home scroll AND dedicated About page) */}
      {(page === 'home' || page === 'about') && (
      <section id="about" className={`bg-[#f7f7f5] px-6 text-[#141414] sm:px-10 ${page === 'about' ? 'min-h-screen pt-32 pb-24' : 'py-24 sm:py-32'}`}>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
          <div className="flex flex-col justify-between md:col-span-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#555]">
                01 / About Me
              </p>
            </div>
            <span className="mt-8 hidden text-[36px] leading-none text-[#c1273d] md:block" aria-hidden="true">
              ✳
            </span>
          </div>

          <div className="md:col-span-9">
            <h2
              className="mb-10 tracking-[-0.03em] sm:mb-12"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(40px, 6.2vw, 76px)',
                lineHeight: 0.98,
              }}
            >
              <span className="block text-[#141414]">Big ideas.</span>
              <span className="block text-[#141414]">Clear data.</span>
              <span className="block text-[#9e9e9a]">Real impact.</span>
            </h2>

            <div className="mb-10 grid max-w-3xl gap-6 text-[16px] leading-relaxed text-[#444] sm:grid-cols-2 sm:gap-10">
              <p>
                I’m Rojal Rajkarnikar, a marketer and data analyst with 5+ years across brand
                campaigns, communications, and operations.
              </p>
              <p>
                I turn messy numbers into clear visuals and sharp creative. Ideas move smoothly
                from strategy to execution.
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="mb-8 inline-flex items-center gap-2 text-[15px] text-[#141414] underline underline-offset-4 transition-opacity hover:opacity-60"
            >
              <span>Explore my work</span>
              <span aria-hidden="true">↗</span>
            </button>

            <div className="mb-16 flex flex-wrap gap-2.5">
              {['Digital Marketing', 'Data Visualization', 'Brand Design'].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#d8d8d4] bg-white px-4 py-1.5 text-[13px] text-[#333]"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Clean minimal Timeline */}
            <div className="border-t border-[#dededa] pt-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#666]">
                  Timeline
                </p>
                <div className="flex gap-2">
                  {(['All', 'Career', 'Education'] as TimelineFilter[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setTimelineFilter(tab)}
                      className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                        timelineFilter === tab
                          ? 'bg-[#141414] text-white'
                          : 'border border-[#d8d8d4] text-[#444] hover:border-[#141414]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Visual horizontal career axis (2018 -> 2026) */}
              {timelineFilter !== 'Education' && (
                <div className="mb-10 rounded-2xl border border-[#e2e2de] bg-white p-5 sm:p-6">
                  <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[#777]">
                    <span>2018</span>
                    <span>2020</span>
                    <span>2022</span>
                    <span>2024</span>
                    <span>2026</span>
                  </div>
                  <div className="relative h-8 w-full">
                    <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#e6e6e2]" />
                    {TIMELINE_ITEMS.filter((t) => t.kind === 'Career').map((item) => {
                      const isActive = activeTimelineId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveTimelineId(item.id)}
                          title={`${item.period} · ${item.org}`}
                          style={{
                            left: `${item.startPct ?? 0}%`,
                            width: `${item.widthPct ?? 14}%`,
                          }}
                          className={`group absolute top-1/2 h-3.5 -translate-y-1/2 rounded-full transition-all duration-200 ${
                            isActive
                              ? 'bg-[#c1273d] ring-4 ring-[#c1273d]/20'
                              : 'bg-[#141414]/80 hover:bg-[#c1273d]'
                          }`}
                        >
                          <span className="sr-only">{item.org}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] text-[#555]">
                    {TIMELINE_ITEMS.filter((t) => t.kind === 'Career').map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTimelineId(item.id)}
                        className={`inline-flex items-center gap-1.5 transition-colors ${
                          activeTimelineId === item.id
                            ? 'font-medium text-[#c1273d]'
                            : 'hover:text-[#141414]'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            activeTimelineId === item.id ? 'bg-[#c1273d]' : 'bg-[#141414]/40'
                          }`}
                        />
                        <span>{item.org}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Vertical visual spine with dated entries */}
              <div className="relative space-y-6">
                {filteredTimeline.map((entry, idx) => {
                  const isActive = activeTimelineId === entry.id;
                  const isLast = idx === filteredTimeline.length - 1;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setActiveTimelineId(entry.id)}
                      className="group grid w-full grid-cols-[88px_18px_1fr] items-start gap-3 text-left sm:grid-cols-[120px_24px_1fr] sm:gap-5"
                    >
                      <div className="pt-0.5 text-right font-mono text-[12px] tracking-tight sm:text-[13px]">
                        <span className={isActive ? 'font-semibold text-[#c1273d]' : 'text-[#555]'}>
                          {entry.period}
                        </span>
                        <span className="mt-0.5 block text-[10px] uppercase tracking-wider text-[#999]">
                          {entry.kind}
                        </span>
                      </div>

                      <div className="relative flex h-full flex-col items-center">
                        <span
                          className={`relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 transition-all duration-200 ${
                            isActive
                              ? 'scale-110 border-[#c1273d] bg-[#c1273d]'
                              : 'border-[#141414]/50 bg-[#f7f7f5] group-hover:border-[#c1273d]'
                          }`}
                        />
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="mt-1 w-[1.5px] flex-1 bg-[#d8d8d4]"
                            style={{ minHeight: '44px' }}
                          />
                        )}
                      </div>

                      <div
                        className={`rounded-2xl border p-4 transition-all duration-200 sm:p-5 ${
                          isActive
                            ? 'border-[#c1273d]/40 bg-white shadow-sm'
                            : 'border-[#e4e4e0] bg-white/60 hover:border-[#141414]/30 hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[16px] font-medium text-[#141414] sm:text-[17px]">
                            {entry.title}
                          </h3>
                          <span className="text-[13px] font-medium text-[#555]">
                            {entry.org}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#666]">
                          {entry.highlight}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Travel Maps & Photos (ONLY shown on separate About page, never on Home scroll) */}
            {page === 'about' && (
              <TravelMapsSection
                onOpenPhoto={(src, title, tag) =>
                  setSelectedGallery({
                    id: 'travel-' + title,
                    title,
                    tag,
                    imageUrl: src,
                    accent: 'from-[#161616] to-[#0a0a0a]',
                    motif: 'circle',
                  })
                }
              />
            )}
          </div>
        </div>
      </section>
      )}

      {/* 02 / PROJECTS (Shown on Home scroll AND dedicated Projects page) */}
      {(page === 'home' || page === 'projects') && (
      <section id="projects" className={`border-t border-[#e6e6e2] bg-white px-6 text-[#141414] sm:px-10 ${page === 'projects' ? 'min-h-screen pt-32 pb-24' : 'py-24 sm:py-28'}`}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#666]">
                02 / Projects
              </p>
              <h2
                className="text-4xl tracking-[-0.03em] text-[#141414] sm:text-5xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Selected projects.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'SQL', 'BI & Excel', 'Marketing'] as ArchiveCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setArchiveFilter(cat)}
                  className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                    archiveFilter === cat
                      ? 'bg-[#141414] text-white'
                      : 'border border-[#d8d8d4] text-[#444] hover:border-[#141414]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArchive.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedArchive(item)}
                className="group overflow-hidden rounded-2xl border border-[#e6e6e2] bg-[#f7f7f5] text-left transition-colors hover:border-[#141414]/40"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ArchiveArtwork item={item} />
                </div>
                <div className="flex items-baseline justify-between gap-3 px-5 py-4">
                  <h3 className="text-[16px] font-medium text-[#141414]">{item.title}</h3>
                  <span className="font-mono text-[11px] text-[#777]">{item.date}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 03 / GALLERY (Shown on Home scroll AND dedicated Gallery page) */}
      {(page === 'home' || page === 'gallery') && (
      <section id="gallery" className={`border-t border-[#e6e6e2] bg-[#f7f7f5] px-6 text-[#141414] sm:px-10 ${page === 'gallery' ? 'min-h-screen pt-32 pb-24' : 'py-24 sm:py-28'}`}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#666]">
                03 / Gallery
              </p>
              <h2
                className="text-4xl tracking-[-0.03em] text-[#141414] sm:text-5xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Design wall.
              </h2>
            </div>
            <div>
              <input
                ref={galleryUploadRef}
                type="file"
                accept="image/*"
                onChange={handleUploadGallery}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => galleryUploadRef.current?.click()}
                className="rounded-full bg-[#141414] px-5 py-2 text-[13px] text-white transition-opacity hover:opacity-80"
              >
                + Add design image
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedGallery(item)}
                className="group overflow-hidden rounded-2xl border border-[#e6e6e2] bg-white text-left transition-colors hover:border-[#141414]/40"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <GalleryArtwork item={item} />
                </div>
                <div className="flex items-center justify-between px-4 py-3.5">
                  <span className="text-[14px] font-medium text-[#141414]">{item.title}</span>
                  <span className="text-[12px] text-[#777]">{item.tag}</span>
                </div>
              </button>
            ))}
          </div>
          {/* More posters on Canva (brought over from the old portfolio) */}
          <div className="mt-16 border-t border-[#dededa] pt-12">
            <div className="mb-8">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#666]">
                Poster Collections
              </p>
              <h3
                className="text-2xl tracking-[-0.02em] text-[#141414] sm:text-3xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                More posters on Canva.
              </h3>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#666]">
                Full collections of social media posts and posters, made with Adobe Creative Suite and Canva. Click any collection to view them all.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'Posters for Webster University', tag: 'Webster University', img: './images/gal_discover.jpg', href: 'https://www.canva.com/design/DAG_3GlHWr8/VrucegcGytPCkIlWdLkd6Q/view' },
                { title: 'Latest Featured Posts & Designs', tag: 'Featured', img: './images/archive_stand_out.jpg', href: 'https://www.canva.com/design/DAG_3ROf_CM/4rGklZFD5TgkhRGml2kLCw/view' },
                { title: 'Freelancing for a Client', tag: 'Clothing brand · USA', img: './images/gal_respect.jpg', href: 'https://www.canva.com/design/DAG_3RjY9oA/ixGdXuTlb1hD7sDsDNWzaw/view' },
                { title: 'Renewable Energy Company, Nepal', tag: 'Clients in Nepal, USA & Australia', img: './images/gal_hammam.jpg', href: 'https://www.canva.com/design/DAG_3jZWyg0/yucSKTlZfCYI_6j5-9JZjw/view' },
                { title: 'USAID Projects', tag: 'Disaster Risk Management', img: './images/archive_workshop.jpg', href: 'https://www.canva.com/design/DAG_3exjqOI/3HAPBYzASncEottAalkf9g/view' },
                { title: 'WindPower Nepal & Muttha', tag: 'Renewable energy · Nepal', img: './images/gal_muttha_2022.jpg', href: 'https://www.canva.com/design/DAG_3S4xHuY/7oI8eCWHfc818T9zL2Yt_w/view' },
              ].map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-2xl border border-[#e6e6e2] bg-white text-left transition-colors hover:border-[#141414]/40"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <div>
                      <span className="block text-[14px] font-medium text-[#141414]">{c.title}</span>
                      <span className="text-[12px] text-[#777]">{c.tag}</span>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#141414] px-3 py-1 text-[12px] text-[#141414] transition-colors group-hover:bg-[#141414] group-hover:text-white">
                      Show more ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Video & Social Work */}
          <div className="mt-16 border-t border-[#dededa] pt-12">
            <div className="mb-8">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#666]">
                Video &amp; Social Reels
              </p>
              <h3
                className="text-2xl tracking-[-0.02em] text-[#141414] sm:text-3xl"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                YouTube &amp; TikTok.
              </h3>
            </div>

            <div className="mb-8 grid gap-6 md:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#e6e6e2] bg-white">
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/Li6-UiiDenk"
                    title="Green Vertical Dream - Windpower Nepal"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <h4 className="text-[15px] font-medium text-[#141414]">Green Vertical Dream</h4>
                    <p className="text-[12px] text-[#777]">YouTube · Windpower Nepal</p>
                  </div>
                  <a
                    href="https://www.youtube.com/watch?v=Li6-UiiDenk"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#141414] px-3.5 py-1 text-[12px] text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
                  >
                    Watch ↗
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#e6e6e2] bg-white">
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/u2aUUP8a9lY"
                    title="World Environment Day. #OnlyOneEarth - Windpower Nepal"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <h4 className="text-[15px] font-medium text-[#141414]">World Environment Day. #OnlyOneEarth</h4>
                    <p className="text-[12px] text-[#777]">YouTube · Windpower Nepal</p>
                  </div>
                  <a
                    href="https://www.youtube.com/watch?v=u2aUUP8a9lY"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#141414] px-3.5 py-1 text-[12px] text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
                  >
                    Watch ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { id: '7338843745988660522', label: 'WebsterU Reel 01' },
                { id: '7423485784839179562', label: 'WebsterU Reel 02' },
                { id: '7446862877958491435', label: 'WebsterU Reel 03' },
              ].map((tk) => (
                <a
                  key={tk.id}
                  href={`https://www.tiktok.com/@websteru/video/${tk.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#e6e6e2] bg-[#161616] p-5 text-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="rounded-full bg-[#c1273d] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                      TikTok
                    </span>
                    <span className="text-sm text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </div>
                  <div>
                    <h4 className="text-[16px] font-medium text-white">{tk.label}</h4>
                    <p className="mt-0.5 font-mono text-[11px] text-white/60">@websteru</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 04 / SAY HELLO (Get in Touch IS the footer on every page + dedicated page!) */}
      <footer id="contact" className={`bg-[#161616] px-6 text-white sm:px-10 ${page === 'contact' ? 'min-h-screen pt-32 pb-10 flex flex-col justify-between' : 'pt-24 pb-10 sm:pt-32'}`}>
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
              04 / Say Hello
            </p>
            <h2
              className="mb-6 tracking-[-0.03em]"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(42px, 5vw, 64px)',
                lineHeight: 0.98,
              }}
            >
              Got an idea?
              <br />
              Let’s talk<span className="text-[#e04b5e]">.</span>
            </h2>
            <p className="mb-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              A campaign, an analytics project, or a role you have in mind. Send a note.
            </p>
            <p className="mb-10 text-[14px] leading-relaxed text-white/70">
              <a href="https://www.linkedin.com/in/rojal-rajkarnikar" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white">linkedin.com/in/rojal-rajkarnikar</a>
            </p>
            <span className="inline-block text-[54px] leading-none text-[#e04b5e]" aria-hidden="true">
              ✳
            </span>
          </div>

          <div className="lg:col-span-7">
            {contactSubmitted ? (
              <div className="py-10">
                <h3
                  className="mb-3 text-3xl text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Thanks, {contactName}.
                </h3>
                <p className="mb-7 max-w-md text-[15px] text-white/65">
                  Your message has been sent. I’ll get back to you soon.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactName('');
                      setContactEmail('');
                      setContactTopic('');
                      setContactMessage('');
                    }}
                    className="rounded-full border border-white/25 px-6 py-3 text-sm text-white hover:border-white"
                  >
                    New message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-2 block text-[12px] text-white/55">
                      Your name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Alex Taylor"
                      className="w-full border-0 border-b border-white/20 bg-transparent pb-3 text-base text-white placeholder-white/30 outline-none transition-colors focus:border-white"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-2 block text-[12px] text-white/55">
                      Your email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full border-0 border-b border-white/20 bg-transparent pb-3 text-base text-white placeholder-white/30 outline-none transition-colors focus:border-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-topic" className="mb-2 block text-[12px] text-white/55">
                    What’s on your mind?
                  </label>
                  <select
                    id="c-topic"
                    value={contactTopic}
                    onChange={(e) => setContactTopic(e.target.value)}
                    className="w-full border-0 border-b border-white/20 bg-[#161616] pb-3 text-base text-white outline-none transition-colors focus:border-white"
                  >
                    <option value="">Select a topic</option>
                    <option value="Marketing Collaboration">Marketing Collaboration</option>
                    <option value="Data & Analytics Project">Data &amp; Analytics Project</option>
                    <option value="Design Work">Design Work</option>
                    <option value="Job Opportunity">Job Opportunity</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="mb-2 block text-[12px] text-white/55">
                    Your message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell me a little about your idea..."
                    className="w-full resize-none border-0 border-b border-white/20 bg-transparent pb-3 text-base text-white placeholder-white/30 outline-none transition-colors focus:border-white"
                    required
                  />
                </div>

                {contactError && <p className="text-sm text-[#f28492]">{contactError}</p>}

                <button
                  type="submit"
                  disabled={contactSending}
                  className="inline-flex items-center gap-3 rounded-full bg-white/85 px-7 py-3.5 text-[14px] text-[#161616] transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-60"
                >
                  <span>{contactSending ? 'Sending…' : 'Send message'}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </div>
        </div>
        <div className="mx-auto mt-20 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7 text-[12px] text-white/45">
          <span>© 2026 Rojal Rajkarnikar</span>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => goToPage('about')} className="hover:text-white">About</button>
            <button type="button" onClick={() => goToPage('projects')} className="hover:text-white">Projects</button>
            <button type="button" onClick={() => goToPage('gallery')} className="hover:text-white">Gallery</button>
            <a
              href={PREV_PORTFOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-white"
            >
              Previous portfolio ↗
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Project Viewer Modal */}
      {selectedArchive && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedArchive(null)}
        >
          <div
            className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#161616] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#c1273d] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                  {selectedArchive.badge}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  {selectedArchive.category} · {selectedArchive.date}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArchive(null)}
                className="rounded-full border border-white/25 px-4 py-1 text-xs text-white transition-colors hover:bg-white hover:text-[#161616]"
              >
                Close
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              <div>
                <h3
                  className="mb-2 text-2xl sm:text-3xl"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {selectedArchive.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  {selectedArchive.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedArchive.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white"
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40 p-2">
                <img loading="lazy" decoding="async"
                  src={selectedArchive.bannerUrl}
                  alt={selectedArchive.title}
                  className="mx-auto max-h-[42vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              {selectedArchive.chartUrls.length > 0 && (
                <div className="space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    Charts &amp; Dashboard Views
                  </p>
                  {selectedArchive.chartUrls.map((cu, idx) => (
                    <div
                      key={cu}
                      className="overflow-hidden rounded-xl border border-white/10 bg-white p-2"
                    >
                      <img loading="lazy" decoding="async"
                        src={cu}
                        alt={`${selectedArchive.title} chart ${idx + 1}`}
                        className="mx-auto max-h-[65vh] w-auto max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              )}

              {selectedArchive.details.length > 0 && (
                <div className="space-y-2 border-t border-white/10 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    Project Notes
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-white/75">
                    {selectedArchive.details.map((d, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e04b5e]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
                <a
                  href={selectedArchive.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-medium text-[#161616] transition-opacity hover:opacity-85"
                >
                  Open full project page ↗
                </a>
                {selectedArchive.files.map((fl) => (
                  <a
                    key={fl.href}
                    href={fl.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 px-4 py-2 text-xs text-white transition-colors hover:border-white"
                  >
                    {fl.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox (full uncropped image) */}
      {selectedGallery && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedGallery(null)}
        >
          <div
            className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#161616] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-1 items-center justify-center overflow-hidden bg-black/60 p-3 sm:p-5">
              {selectedGallery.imageUrl ? (
                <img loading="lazy" decoding="async"
                  src={selectedGallery.imageUrl}
                  alt={selectedGallery.title}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
                />
              ) : (
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg">
                  <GalleryArtwork item={selectedGallery} />
                </div>
              )}
            </div>
            <div className="flex shrink-0 items-center justify-between border-t border-white/10 px-5 py-4">
              <div>
                <h3 className="text-lg font-medium">{selectedGallery.title}</h3>
                <p className="text-xs text-white/55">{selectedGallery.tag}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGallery(null)}
                className="rounded-full border border-white/25 px-4 py-1.5 text-xs text-white transition-colors hover:bg-white hover:text-[#161616]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#c1273d] text-xl text-white shadow-lg transition-transform hover:scale-105 sm:bottom-6"
        >
          ↑
        </button>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-full bg-white px-4 py-2 text-xs text-[#161616] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
