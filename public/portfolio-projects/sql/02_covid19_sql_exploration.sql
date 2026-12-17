-- COVID-19 SQL Exploration (REAL public data extract)
-- Sources: Johns Hopkins CSSE global time series (cases/deaths, 2020-01-22 to 2023-03-09)
--          + Our World in Data share of people with at least one vaccine dose.
-- Extract shipped: data/covid19_extract_jhu_owid.csv (6,858 rows; US, India, Nepal, United Kingdom, Brazil, Germany)
-- Note: JHU stopped updating this series on 2023-03-09, so totals are 'as of' that date, not current.

CREATE TABLE covid19 (
  country TEXT, date DATE, total_cases NUMERIC, total_deaths NUMERIC,
  new_cases NUMERIC, new_deaths NUMERIC, cases_7d_avg NUMERIC,
  share_at_least_one_dose_pct NUMERIC
);
-- COPY covid19 FROM 'covid19_extract_jhu_owid.csv' WITH (FORMAT csv, HEADER true);
-- (Rename "Country/Region" to country on import.)

-- Q1. Latest totals and case-fatality ratio by country
SELECT country, MAX(date) AS as_of, MAX(total_cases) AS total_cases, MAX(total_deaths) AS total_deaths,
       ROUND(MAX(total_deaths) * 100.0 / NULLIF(MAX(total_cases),0), 2) AS cfr_pct
FROM covid19 GROUP BY country ORDER BY total_cases DESC;

-- Q2. Peak wave: highest 7-day average of new cases, and when it happened
SELECT country, date AS peak_date, ROUND(cases_7d_avg) AS peak_7d_avg_new_cases
FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY country ORDER BY cases_7d_avg DESC) AS rn FROM covid19) t
WHERE rn = 1 ORDER BY peak_7d_avg_new_cases DESC;

-- Q3. Monthly new cases (wave shape over time)
SELECT country, DATE_TRUNC('month', date) AS month, SUM(new_cases) AS new_cases, SUM(new_deaths) AS new_deaths
FROM covid19 GROUP BY country, DATE_TRUNC('month', date) ORDER BY country, month;

-- Q4. Vaccination coverage: highest reported share with at least one dose
SELECT country, MAX(share_at_least_one_dose_pct) AS max_share_at_least_one_dose_pct
FROM covid19 GROUP BY country ORDER BY max_share_at_least_one_dose_pct DESC;

-- Q5. Deaths lagging cases: compare 7-day avg deaths 14 days after peak-case windows
SELECT country, date, ROUND(cases_7d_avg) AS cases_7d_avg,
       LEAD(new_deaths, 14) OVER (PARTITION BY country ORDER BY date) AS new_deaths_14d_later
FROM covid19 ORDER BY country, date;

-- Q6. Rolling 30-day totals with window functions
SELECT country, date,
       SUM(new_cases) OVER (PARTITION BY country ORDER BY date ROWS BETWEEN 29 PRECEDING AND CURRENT ROW) AS cases_last_30d
FROM covid19 ORDER BY country, date;
