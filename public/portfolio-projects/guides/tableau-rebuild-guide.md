# Tableau rebuild guide — Sales & Campaign Performance (sample data)

**Honest label:** Tableau-ready dashboard project. No native .twbx is included; follow these steps in Tableau Public/Desktop to recreate it, then publish and link your Tableau Public profile here.

Dataset: `data/tableau_sales_campaign_sample.csv` (2,200 sample orders, 2023–2025). Sample data — not employer results.

## Steps
1. Connect > Text file > `tableau_sales_campaign_sample.csv`. Set `order_date` to Date, `sales`/`profit`/`unit_price` to Number (decimal), `discount` to Number with % format.
2. Calculated fields:
   - `Profit Margin %` = `SUM([profit]) / SUM([sales])`
   - `Avg Order Value` = `SUM([sales]) / COUNTD([order_id])`
   - `Order Month` = `DATETRUNC('month', [order_date])`
3. Worksheet 1 — Monthly trend: Columns = `Order Month` (continuous), Rows = `SUM(sales)`, mark = Line + Area, color `#10243e`.
4. Worksheet 2 — Sales by region: Rows = `region`, Columns = `SUM(sales)`, sort descending, bar color `#f2a541`, label values.
5. Worksheet 3 — Sales by category: Rows = `category`, Columns = `SUM(sales)`, bar color `#0e7c7b`.
6. Worksheet 4 — Channel share: `channel` on Color, `SUM(sales)` on Angle, mark = Pie, show % labels.
7. Worksheet 5 — Product scatter: Columns = `SUM(sales)`, Rows = `SUM(profit)`, Detail = `product`, color `#e4572e`.
8. Dashboard (1200×800): KPI text boxes for Total Sales ($2,135,278 on the sample), Profit Margin (19.6%), Avg Order Value; trend top-left, region top-right, category/channel/scatter below. Add filters for Region, Category, Channel and set them to apply to all worksheets.
9. Publish to Tableau Public, then replace the dashboard image link on the portfolio page with your live Tableau Public URL.

## What the sample shows (computed from the shipped CSV)
- Total sample sales $2,135,278, profit $419,578, margin 19.6%.
- West is the largest region ($736,440); Online is 50.9% of sales.
- Category margins are close (19.3%–19.9%), so growth is a volume/channel story in this sample, not a margin-mix story.
