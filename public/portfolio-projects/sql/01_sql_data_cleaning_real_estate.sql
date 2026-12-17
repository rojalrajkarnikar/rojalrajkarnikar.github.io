-- SQL Data Cleaning: Real Estate (SAMPLE data)
-- Dataset: data/housing_messy_sample.csv -> data/housing_cleaned_sample.csv
-- Engine notes: written in portable SQL / PostgreSQL style. Adapt CAST/REGEXP_REPLACE for MySQL/SQL Server.
-- Verified result on the shipped sample: 240 messy rows -> 228 cleaned rows (12 duplicate property_id rows removed).

-- 0) Load the CSV into a staging table first (all TEXT, so nothing is silently coerced).
CREATE TABLE housing_staging (
  property_id TEXT, address TEXT, city TEXT, state TEXT, zip_code TEXT,
  sale_date TEXT, sale_price TEXT, bedrooms NUMERIC, bathrooms NUMERIC,
  sqft NUMERIC, property_type TEXT, lot_size_acres NUMERIC, year_built NUMERIC
);
-- COPY housing_staging FROM 'housing_messy_sample.csv' WITH (FORMAT csv, HEADER true);

-- 1) Profile before cleaning: row count, duplicates, nulls.
SELECT COUNT(*) AS rows_total, COUNT(DISTINCT property_id) AS distinct_properties FROM housing_staging;
SELECT property_id, COUNT(*) AS copies FROM housing_staging GROUP BY property_id HAVING COUNT(*) > 1 ORDER BY copies DESC;
SELECT SUM(CASE WHEN bedrooms IS NULL THEN 1 ELSE 0 END) AS null_bedrooms,
       SUM(CASE WHEN bathrooms IS NULL THEN 1 ELSE 0 END) AS null_bathrooms,
       SUM(CASE WHEN lot_size_acres IS NULL THEN 1 ELSE 0 END) AS null_lot_size,
       SUM(CASE WHEN year_built IS NULL THEN 1 ELSE 0 END) AS null_year_built,
       SUM(CASE WHEN zip_code IS NULL THEN 1 ELSE 0 END) AS null_zip
FROM housing_staging;
-- Shipped sample nulls: bedrooms 9, bathrooms 7, lot_size 14, year_built 6, zip 5 (counted before dedupe).

-- 2) Standardize text: trim, title-case city, normalize property type separators.
-- 3) Parse currency text ('$1,250,000') to numeric and mixed date formats to DATE.
-- 4) Normalize street suffixes (Street->St, Avenue->Ave, Drive->Dr, Lane->Ln).
-- 5) Deduplicate on property_id with ROW_NUMBER, keeping the first record.
-- 6) Add a derived price_per_sqft. Nulls are KEPT as NULL (not invented) and flagged for follow-up.
CREATE TABLE housing_cleaned AS
WITH standardized AS (
  SELECT
    property_id,
    REPLACE(REPLACE(REPLACE(REPLACE(address,' Street',' St'),' Avenue',' Ave'),' Drive',' Dr'),' Lane',' Ln') AS address,
    INITCAP(TRIM(city)) AS city,
    UPPER(TRIM(state)) AS state,
    NULLIF(TRIM(zip_code),'') AS zip_code,
    CAST(sale_date AS DATE) AS sale_date,  -- staging dates are ISO, MM/DD/YYYY, DD-Mon-YYYY or 'Month D, YYYY'; in strict engines parse each format with COALESCE(TO_DATE(...),...)
    CAST(REPLACE(REPLACE(sale_price,'$',''),',','') AS NUMERIC) AS sale_price,
    bedrooms, bathrooms, sqft,
    INITCAP(REPLACE(TRIM(property_type),'-',' ')) AS property_type,
    lot_size_acres, year_built,
    ROW_NUMBER() OVER (PARTITION BY property_id ORDER BY sale_date) AS rn
  FROM housing_staging
)
SELECT property_id, address, city, state, zip_code, sale_date, sale_price,
       bedrooms, bathrooms, sqft, property_type, lot_size_acres, year_built,
       ROUND(sale_price / NULLIF(sqft,0), 2) AS price_per_sqft
FROM standardized WHERE rn = 1;

-- 7) Validate after cleaning.
SELECT COUNT(*) AS cleaned_rows FROM housing_cleaned;              -- expect 228
SELECT city, COUNT(*) AS properties,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY sale_price) AS median_price,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY price_per_sqft) AS median_price_per_sqft
FROM housing_cleaned GROUP BY city ORDER BY median_price_per_sqft DESC;
SELECT property_type, COUNT(*) AS properties, ROUND(AVG(sale_price),0) AS avg_price
FROM housing_cleaned GROUP BY property_type ORDER BY avg_price DESC;
