# Portfolio Case Study: Supply Chain & Logistics Analytics
**End-to-End Data Analytics & Business Intelligence Solution**

**Author:** Mustafa Ragab — Junior Data Analyst & AI Student  
**Project Type:** End-to-End Enterprise Analytics, Data Quality Rectification & BI Architecture  
**Workflow Stack:** Microsoft Excel ➔ Power Query ➔ SQL Server ➔ Python (Pandas &amp; Data Analysis) ➔ Power BI (DAX)  
**Live Visualizations:** 3 Interactive Power BI Dashboard Views (Overview, Logistics Performance, Customers & Orders)

---

## Executive Summary

Global supply chain and logistics operations generate high-velocity, multi-source data spanning shipments, route legs, carrier performance metrics, warehouse utilization, and customer support tickets. However, real-world operational data is frequently plagued by structural errors, column shifts, missing attributes, and untyped fields that prevent executive leadership from making reliable decisions.

This project delivers a complete, professional **Supply Chain & Logistics Analytics** solution. Rather than performing a single isolated query or superficial visualization, this project demonstrates the **full professional lifecycle of a modern Data Analyst**:

1. **Initial Raw Data Inspection (Excel)**: Diagnosing structural flaws, missing values, and column-shift anomalies.
2. **Data Cleaning & Transformation (Power Query)**: Re-aligning shifted records, imputing/cleansing missing data, enforcing strict types, and generating production-ready clean datasets.
3. **Database Architecture & Integrity Testing (SQL Server)**: Creating normalized relational schemas, validating primary and composite keys (`Date + Region + Carrier`), and correcting integer truncation bugs in aggregate functions.
4. **Relational Business Analysis (SQL)**: Answering critical business questions regarding freight cost ratios, on-time delivery percentages, carrier bottlenecks, and customer acquisition efficiency.
5. **Exploratory Data Analysis & Statistical Modeling (Python)**: Computing statistical distributions, outlier bounds, time-series seasonal patterns, and correlation matrices to prove operational bottleneck hypotheses.
6. **Data Modeling & BI Dashboard Development (Power BI & DAX)**: Engineering a star-schema model with a dedicated DAX Calendar/Date table (with chronological weekday sorting), dynamic DAX measures, and an interactive 3-page executive reporting suite.
7. **Business Strategy & Operational Recommendations**: Synthesizing empirical findings into actionable capacity, carrier, and customer service recommendations.

---

## Core Project Metrics at a Glance

| Metric Category | Key Performance Indicator | Value | Business Significance |
| :--- | :--- | :--- | :--- |
| **Financial Scale** | Total Shipment Value | **$103.69M** | Total enterprise merchandise moved across global routes |
| **Operational Volume** | Total Shipments Evaluated | **728 records** | Shipment-level operational transactions |
| **Logistics Volume** | Total Shipments Processed | **146,120** | Aggregated regional network movement volume |
| **Logistics Spend** | Total Freight Cost | **$5.18M** | Direct transportation cost (~5.01% of shipment value; Avg: $7,121) |
| **Fulfillment Reliability**| On-Time Delivery Rate | **84.07%** | 612 on-time shipments vs 116 delayed shipments (15.93%) |
| **Bottleneck Severity** | Average Transit Delay | **2.45 hrs** | Delay duration concentrated in high-volume carriers (OceanExpress: 4.0 hrs) |
| **Customs Velocity** | Avg Customs Clearance Time | **3.71 days** | Stable customs processing disproving clearance as the primary delay driver |
| **Network Integrity** | Total Damage Claims | **572 claims** | Strong positive correlation (r = 0.97) with delay hours (Asia-Pacific: 357) |
| **Warehouse Pressure** | Average Warehouse Utilization | **78.00%** | Higher warehouse utilization was strongly associated with higher delays (r = 0.89) |
| **Customer Base** | Total Active Customers | **750 accounts** | High-value B2B and institutional accounts |
| **Order Economics** | Total Order Value / Avg Value | **$11.36M / $15.14K**| Average order size across global customer segments (Asia-Pacific leading: $22.10K) |
| **Customer Sentiment** | Average Satisfaction Score | **4.18 / 5.00** | Inversely correlated (r = -0.63) with support ticket volume |

---

## Tools & Specialized Role of Each Technology

A central principle of this project is that **each tool was selected for its specific, optimal role in the analytics pipeline**:

```
[Raw Disjointed Data]
         │
         ▼
 1. MICROSOFT EXCEL
    └── Raw data inspection, visual anomaly spotting, cell-level audit
         │
         ▼
 2. POWER QUERY
    └── Structural realignment, handling column shifts, type standardization, CSV export
         │
         ▼
 3. SQL SERVER
    └── Relational schema creation, integrity constraints, composite key validation, T-SQL queries
         │
         ▼
 4. PYTHON (PANDAS / EDA)
    └── Statistical summaries, outlier detection, Pearson correlation matrix, time-series decomposition
         │
         ▼
 5. POWER BI & DAX
    └── Dimensional star schema, Date/Calendar table, DAX business measures, 3-page interactive dashboard
         │
         ▼
[Executive Business Insights & Strategic Actions]
```

---

## Phase 1: Microsoft Excel — Initial Data Inspection & Quality Audit

Before loading any data into analytical engines or databases, Microsoft Excel was employed to conduct a visual audit and surface data-quality defects that would silently compromise automated pipelines.

### Defects Discovered:
1. **Severe Column-Shift Anomaly**: In the raw shipment dataset, several records had a missing `destination_country` value. Because the raw file was comma-delimited without strict field quotation, the subsequent columns shifted one position to the left. As a result, dates appeared in numeric cost columns, and currency values were placed in status fields.
2. **Inconsistent Data Types**: Numerical quantities and monetary amounts were interspersed with currency symbols (`$`), commas, and trailing whitespaces, preventing direct mathematical computation.
3. **Ghost / Blank Rows**: Multiple completely blank rows and trailing whitespace rows existed at the bottom of the raw sheets, which would inflate row counts if not purged.
4. **Structural Misalignment Across Tables**: Mismatches between date formats (`DD/MM/YYYY` vs. `YYYY-MM-DD`) and non-standard carrier naming conventions (`Ocean Express` vs `OceanExpress`).

Excel served as the exploratory diagnostic lens, documenting the exact transformation rules required for Phase 2.

---

## Phase 2: Power Query — Data Cleaning & Transformation

Power Query was utilized as the primary ETL engine to programmatically remediate the data defects identified in Excel and prepare standardized CSVs.

### Transformation Operations Executed:
1. **Resolving the Column Shift**:
   - Isolated records where the destination country was shifted.
   - Inserted a conditional repair step to reconstruct the missing destination attribute, shift numeric values back to `freight_cost` and `shipment_value`, and restore column alignment.
2. **Filtering Blank and Corrupted Rows**:
   - Applied global null and blank filters to purge empty rows and placeholder artifacts.
3. **Data Type Standardization**:
   - Enforced explicit data types: Dates converted to `Date`, monetary values to `Currency` / `Decimal`, delays to `Int64`, and text fields trimmed and standardized to `Text`.
4. **Sanitizing Categorical Columns**:
   - Standardized carrier identifiers (`OceanExpress`, `FastShip`, `GlobalConnect`, `ReliableLogistics`).
   - Standardized regional classifications (`Asia-Pacific`, `North America`, `Europe`, `Middle East`, `Africa`).
5. **Validated CSV Generation**:
   - Exported three clean, validated CSV files ready for database ingestion: `Cleaned_Customers.csv`, `Cleaned_Shipments.csv`, and `Cleaned_LogisticsPerformance.csv`.

---

## Phase 3: SQL Server — Data Import, Integrity Testing & Relational Modeling

The sanitized CSVs were imported into Microsoft SQL Server. Strict data types were established, including `DATE`, `INT`, `DECIMAL(18,2)`, and `VARCHAR`.

### Database Integrity Validations:
- **`Customers` Table**: Verified exact count of **750 rows** and confirmed primary key uniqueness on `customer_id`.
- **`Shipment` Table**: Verified exact count of **728 rows** and validated `shipment_id` uniqueness and foreign key integrity to `customer_id`.
- **`LogisticsPerformance` Table**: Verified regional tracking data. Implemented a composite uniqueness validation across `(Date, Region, Carrier)` to ensure no duplicate daily carrier logs existed.

### Critical SQL Calculation Correction (Integer Truncation Fix):
During preliminary querying, an aggregate calculation for the average number of customer support tickets produced truncated results because the underlying column was stored as integer (`INT`):

```sql
-- Problematic query (produced truncated integer results):
SELECT AVG(support_tickets) FROM Customers; -- Yielded rounded integer, masking decimals

-- Production-grade solution (preventing integer truncation):
SELECT AVG(CAST(support_tickets AS DECIMAL(10, 2))) AS avg_support_tickets
FROM Customers;
```

---

## Phase 4: SQL Server — Business Questions & Operational Analysis

SQL Server was leveraged to execute targeted analytical queries to answer strategic operational and financial questions:

### 1. Shipment & Freight Performance
- **Total Value & Spend**: Computed global shipment value ($103.69M) and total freight spend ($5.18M).
- **Freight Cost Ratio**: Revealed that freight cost accounts for almost exactly **5.01%** of shipment value across all product categories, indicating fixed-percentage carrier pricing agreements.
- **On-Time Delivery**: Categorized deliveries using conditional logic, establishing that **84.07% (612 shipments)** arrived on schedule, while **15.93% (116 shipments)** suffered delays.

### 2. Product Category Distribution
- **Industrial Equipment** accounted for the largest share of shipment value (**$37.6M**), followed closely by **Electronics ($34.9M)**, **Textiles ($17.9M)**, and **Consumer Goods ($13.2M)**.
- Freight costs scaled proportionally with product value, demonstrating no category-specific freight penalties.

### 3. Route & Logistics Hub Identification
- Grouped multi-leg shipments by origin, intermediate transit hub, and destination.
- Identified **Mumbai** as the single most critical transit hub across high-value global routes, handling key flows between Asia-Pacific, the Middle East, and Europe.

### 4. Customer Acquisition & Segment Economics
- **Asia-Pacific** emerged as the highest-yield customer segment, generating **$4.132M** in order value with the highest average order value (**$22.10K**) and lowest relative customer acquisition cost (CAC).
- **North America** followed with **$3.3765M** (average order value: **$17.87K**), **Europe** with **$2.364M**, **Africa** with **$743K**, and **Middle East** with **$741K**.
- Africa exhibited the highest average lead time (16.8 days) coupled with lower customer satisfaction scores.

### 5. Carrier Performance & Bottleneck Analysis
- **OceanExpress** handled the highest shipment volume (~52K shipments), but registered the highest average delay (**4.0 hours**) and the greatest volume of damage claims.
- **ReliableLogistics** delivered the lowest delay (**1.0 hour**) and minimal claims, despite handling moderate volume.

---

## Phase 5: Python — Exploratory Data Analysis & Statistical Modeling

Python (Pandas, NumPy, Matplotlib, SciPy) was utilized to conduct rigorous statistical exploration and uncover non-linear relationships that SQL queries alone cannot identify.

### Correlation Analysis & Statistical Hypotheses:

```python
# Pearson Correlation Matrix Computation in Python
import pandas as pd
import matplotlib.pyplot as plt

# Logistics Performance Relationships
logistics_corr = logistics_df[['avg_delay_hrs', 'damage_claims', 'shipments_processed', 'warehouse_utilization_pct']].corr()
print(logistics_corr)
```

| Metric 1 | Metric 2 | Pearson Correlation ($r$) | Statistical & Business Interpretation |
| :--- | :--- | :---: | :--- |
| **Average Delay** | **Damage Claims** | **+0.97** | Extremely strong positive correlation. Delays cause congestion, double-handling, and hasty cargo transfers that directly cause freight damage. |
| **Average Delay** | **Shipments Processed** | **+0.95** | High shipment volume overwhelms terminal capacity, resulting in compounding delays. |
| **Warehouse Utilization** | **Average Delay** | **+0.89** | Higher warehouse utilization was strongly associated with higher average delays (correlation = 0.89). |
| **Support Tickets** | **Satisfaction Score** | **-0.63** | Strong negative relationship. Customers forced to open multiple support tickets report markedly lower satisfaction scores. |
| **Lead Time** | **Order Value** | **-0.33** | Moderate negative correlation. High delivery lead times deter high-value corporate re-orders. |
| **Shipment Value** | **Freight Cost** | **+1.00** | Perfect linear scaling. Confirms contractual value-based freight rate structure. |
| **Customs Clearance** | **Shipment Value** | **+0.78** | Higher-value shipments undergo more extensive documentation audits. |

### Outlier Detection & Time-Series Findings:
- **Outliers**: Identified extreme anomalies in support tickets (values > 4 tickets) and damage claim spikes tied to specific seasonal peak days in Asia-Pacific.
- **Time-Series Volatility**: Daily shipment value exhibited high operational noise, but monthly aggregated volume revealed an undeniable **upward trend from Q2 2024 through Q4 2025**, concluding 2025 at peak annual throughput.
- **Customs Clearance Nuance**: Analysis disproved the hypothesis that customs clearance was the main cause of shipment delays. Carrier delays correlated with warehouse capacity and terminal congestion rather than customs processing times.

---

## Phase 6: Power BI — Data Modeling, DAX Measures & Dashboard Architecture

To make these insights intuitive and interactive for business executives, a complete Power BI solution was constructed.

### 1. Data Model & Star Schema
- Built relationships between the primary dimensional entities (`Customers`, `Shipments`, `LogisticsPerformance`) and a dedicated **Date / Calendar Table**.
- Centralized date dimension enabled seamless cross-filtering across financial quarters, months, and weekdays.

### 2. Dedicated DAX Calendar Table:
```dax
DateTable = 
ADDCOLUMNS (
    CALENDAR ( MIN(Shipment[ShipmentDate]), MAX(Shipment[ShipmentDate]) ),
    "Year", YEAR ( [Date] ),
    "Month Number", MONTH ( [Date] ),
    "Month", FORMAT ( [Date], "mmm" ),
    "Year Month", FORMAT ( [Date], "yyyy-mm" ),
    "Day Name", FORMAT ( [Date], "dddd" ),
    "Day Number", WEEKDAY ( [Date], 2 )
)
```
*Day Name was explicitly sorted by `Day Number` in the model view to guarantee correct chronological weekday sorting on all visuals.*

### 3. Core DAX Measures:
```dax
// Total Financial Metrics
Total Shipment Value = SUM(Shipment[ShipmentValue])
Total Freight Cost = SUM(Shipment[FreightCost])
Total Order Value = SUM(Customers[OrderValue])
Average Order Value = AVERAGE(Customers[OrderValue])

// Operational Metrics
Total Shipments = COUNTROWS(Shipment)
On-Time Shipments = CALCULATE(COUNTROWS(Shipment), Shipment[DeliveryStatus] = "On-Time")
On-Time Delivery % = DIVIDE([On-Time Shipments], [Total Shipments], 0)

// Average Delay with safe formatting
Avg Delay Hours = AVERAGE(LogisticsPerformance[DelayHours])

// Warehouse Utilization Percentage Formatting Fix (Preventing 7800% display error)
Avg Warehouse Utilization = 
VAR RawUtil = AVERAGE(LogisticsPerformance[WarehouseUtilization])
RETURN
IF(RawUtil > 1, RawUtil / 100, RawUtil)

// Customer Metrics
Total Customers = DISTINCTCOUNT(Customers[CustomerID])
Avg Satisfaction Score = AVERAGE(Customers[SatisfactionScore])
Total Damage Claims = SUM(LogisticsPerformance[DamageClaims])
```

---

## Interactive Dashboard Architecture (3 Connected Report Views)

The Power BI report suite is organized into three synchronized pages sharing a consistent executive dark theme, unified typography, and persistent slicers.

### Page 1: Supply Chain & Logistics Analytics — Overview
*Executive-level command center evaluating enterprise scale and operational health.*
- **Top KPI Cards**: Total Shipment Value ($103.69M), Total Shipments (728), Total Freight Cost ($5.18M), On-Time Delivery % (84.07%), Average Delay (2.45 hrs).
- **Monthly Shipment Value**: Area chart illustrating 2024–2025 growth trajectory with holiday peaks in December ($10.5M) and late-year acceleration ($9.6M Nov, $9.5M Oct).
- **Total Shipments by Delivery Status**: Donut visual displaying 84.07% on-time vs 15.93% delayed.
- **Total Shipment Value by Product Category**: Bar chart showing Industrial Equipment ($37.6M), Electronics ($34.9M), Textiles ($17.9M), and Consumer Goods ($13.2M).
- **Business Highlights Panel**: Direct executive callouts covering Operational Capacity (2.45 hrs avg delay), Delivery Performance (84.07%), and Business Growth ($103.69M).

### Page 2: Supply Chain & Logistics Analytics — Logistics Performance
*Operational efficiency deep-dive diagnosing carrier and terminal bottlenecks.*
- **Top KPI Cards**: Total Shipments Processed (146,120), Average Delay (2.45 hrs), Damage Claims (572), Average Warehouse Utilization (78%).
- **Average Delay by Carrier**: Column chart ranking carriers: OceanExpress (4.0 hrs), FastShip (3.0 hrs), GlobalConnect (2.0 hrs), ReliableLogistics (1.0 hr).
- **Total Damage Claims by Region**: Horizontal bar visual showing Asia-Pacific leading in freight claims (357), followed by North America (155) and Europe (60).
- **Shipment Volume vs Average Delay**: Scatter visual with trend line proving the positive scaling relationship ($r = 0.95$).
- **Warehouse Utilization vs Average Delay**: Scatter visual with trend line proving capacity-induced delays ($r = 0.89$).
- **Interactive Filters**: Region, Carrier, and Day of Week.

### Page 3: Supply Chain & Logistics Analytics — Customers & Orders
*Customer experience, commercial value, and order fulfillment dynamics.*
- **Top KPI Cards**: Total Customers (750), Total Order Value ($11.36M), Average Order Value ($15.14K), Average Satisfaction Score (4.18 / 5.0).
- **Order Value by Market Segment**: Column chart highlighting Asia-Pacific ($4.132M, $22.10K AOV), North America ($3.3765M, $17.87K AOV), Europe ($2.364M), Africa ($743K), and Middle East ($741K).
- **Satisfaction Score vs Support Tickets**: Scatter plot with negative trend line ($r = -0.63$) demonstrating that tickets erode customer retention.
- **Lead Time vs Order Value**: Scatter plot with downward trend line ($r = -0.33$) demonstrating order value shrinkage under extended lead times (12–19 days).
- **Interactive Filters**: Market Segment, Support Tickets, and Day of Week.

---

## Actionable Business Insights & Strategic Recommendations

### 1. Optimize Warehouse Capacity & Mitigate Bottlenecks
- **Insight**: Higher warehouse utilization was strongly associated with higher average delays ($r = 0.89$) and cargo damage claims ($r = 0.97$).
- **Recommendation**: Implement dynamic buffer staging rules. When regional warehouse capacity approaches normal operational thresholds, automatically reroute non-urgent shipments to secondary consolidation centers.

### 2. Restructure Carrier Contracts & SLA Enforcement
- **Insight**: OceanExpress moves the greatest volume (~52K) but records double the delay of competitors (4.0 hrs vs 1.0-2.0 hrs) and is responsible for the majority of damage claims.
- **Recommendation**: Establish tier-based SLA penalties for damage claims and transit delays. Shift a 15–20% allocation of OceanExpress volume to ReliableLogistics and GlobalConnect to balance network load.

### 3. Re-Engineer Customer Support & Issue Resolution
- **Insight**: Support tickets exhibit a -0.63 negative correlation with customer satisfaction. Customers with 2+ tickets drop below a 3.5 satisfaction rating.
- **Recommendation**: Introduce proactive shipment tracking notifications. Resolving customer inquiries on first contact (FCR) will directly protect accounts responsible for over $11.36M in order revenue.

### 4. Capitalize on Asia-Pacific Growth While Reducing Africa Lead Times
- **Insight**: Asia-Pacific is the most profitable and acquisition-efficient market ($4.132M order value, $22.10K AOV), but bears the highest damage claims (357). Africa suffers from 17-day lead times and lower satisfaction.
- **Recommendation**: Reinforce packaging standards and protective dunnage for Asia-Pacific routes out of the Mumbai transit hub. For Africa, evaluate establishing a regional forward-distribution point to compress lead times below 12 days.

---

## Summary of Analytical Competencies Demonstrated

| Competency Area | Methodologies & Technologies Applied |
| :--- | :--- |
| **Data Quality & Hygiene** | Structural inspection in Excel; column-shift repair in Power Query; blank row elimination; data type coercion |
| **Database Engineering** | Normalized schemas; primary & composite key validation (`Date + Region + Carrier`); integer-to-decimal casting |
| **Exploratory Data Analysis** | Summary distributions; outlier detection; statistical hypothesis validation; time-series seasonality |
| **Statistical Analysis** | Pearson correlation matrix ($r = 0.97, 0.95, 0.89, -0.63, -0.33$); regression trend-line fitting |
| **Business Intelligence & BI** | Star-schema modeling; centralized DAX Date Table; customized DAX measures; percentage scaling repair |
| **Dashboard Design** | Executive dark UI; synchronized cross-page filtering; visual hierarchy; business highlight callouts |
| **Strategic Storytelling** | End-to-end translation of raw data into concrete executive operations and capacity planning recommendations |
