SELECT sku, SUM(sales) AS units_sold, MAX(final_stock) AS stock,
       ROUND(MAX(final_stock)*30.0/NULLIF(SUM(sales),0),2) AS days_left
FROM inventory GROUP BY sku ORDER BY days_left;
