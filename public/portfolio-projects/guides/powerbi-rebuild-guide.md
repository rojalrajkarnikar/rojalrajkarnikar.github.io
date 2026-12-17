# Power BI rebuild guide — Supply-Chain KPI Tracking (sample data)

**Honest label:** Power BI-ready dashboard project. No native .pbix is included; follow these steps in Power BI Desktop to recreate it. Theme mirrors the kind of SCM dashboard Rojal built at Yamaha (per his resume); the numbers here are from labeled sample data, not Yamaha results.

Dataset: `data/powerbi_supply_chain_sample.csv` (432 rows = 36 months × 3 warehouses × 4 categories, 2023–2025).

## Steps
1. Get Data > Text/CSV > `powerbi_supply_chain_sample.csv`. Set `month` to Date; create a Date table (Modeling > New table: `Date = CALENDAR(DATE(2023,1,1), DATE(2025,12,31))`) and relate it to `month`.
2. DAX measures:
   - `Fill Rate % = DIVIDE(SUM(SupplyChain[units_fulfilled]), SUM(SupplyChain[units_demanded]))`
   - `Stockout Days = SUM(SupplyChain[stockout_days])`
   - `Freight Cost = SUM(SupplyChain[freight_cost])`
   - `Avg Delivery Days = AVERAGE(SupplyChain[avg_delivery_days])`
   - `Returns = SUM(SupplyChain[returns])`
   - `Fill Rate vs Target = [Fill Rate %] - 0.95`
3. Visuals: KPI cards (Fill Rate %, Stockout Days, Freight Cost); line chart Month × Fill Rate % with a 95% constant line; bar chart Warehouse × Fill Rate %; bar chart Category × Stockout Days; column chart Month × Freight Cost; bar chart Warehouse × average inventory_on_hand.
4. Slicers: Warehouse, Category, Year. Theme colors: navy `#10243e`, teal `#0e7c7b`, amber `#f2a541`, coral `#e4572e`.
5. Publish to Power BI Service (if licensed) or export PDF/PNG and link it from the portfolio page.

## What the sample shows (computed from the shipped CSV)
- Overall fill rate 92.8% — below a 95% target in this sample, which is exactly the gap the dashboard is built to surface.
- Warehouse fill rates are tight (92.6%–93.0%), so the issue is system-wide, not one site.
- Fitness has the most stockout days (458); total sample freight cost is $7,977,409.
