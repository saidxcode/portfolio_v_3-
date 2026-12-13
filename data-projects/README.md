# Electricity forecasting with real measurements

[Open the project, data, benchmark and FastAPI service](https://github.com/saidxcode/--electricity-load-forecasting) · 158 Portuguese meters · 365 held-out days in 2014.

# Data analytics | Three reproducible case studies

All records in the three demos below are synthetic (seed 73). No employer or research records are included. Results illustrate methods and do not estimate real performance.

| Question | Files | Finding |
|---|---|---|
| Which items need review? | [30 days of sales](inventory.csv), [SQL](coverage.sql), [ranking](coverage.csv) | 9 of 100 items have less than a week of inventory at recent demand. Final stock is one snapshot repeated per item. |
| Can cancellation risk be ranked? | [Subscriptions](customers.csv) | Logistic regression on tenure, monthly fee and support tickets gives ROC AUC 0.802 on 1,000 stratified holdout rows. The simulator itself uses logistic probabilities. |
| How many counters? | [Queue events](queue.csv) | With exponential interarrival and service times averaging 3 and 8 minutes, adding a fourth counter cuts mean waiting from 16.27 to 2.28 minutes in one simulated run. First 500 customers excluded as warm-up. |

## Run from this directory with Python 3.12

    python -m pip install -r requirements.txt
    python analyse.py



Open inventory.html locally to filter the stock report. Regeneration replaces generated CSV and HTML files.
