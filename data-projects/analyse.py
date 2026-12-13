"""Rebuild three demonstrations from a fixed seed."""
import sqlite3
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(73)
# Inventory: trailing 30 days, one row per item per day
stock = rng.integers(20, 500, 100)
sales = rng.poisson(rng.uniform(1, 12, 100), (30, 100))
df = pd.DataFrame(dict(day=np.repeat(np.arange(1,31),100), sku=np.tile(np.arange(100),30),
                       sales=sales.flatten(), final_stock=np.tile(stock,30)))
df.to_csv('inventory.csv',index=False)
db = sqlite3.connect(':memory:')
df.to_sql('inventory',db,index=False)
report = pd.read_sql(open('coverage.sql').read(),db)
assert len(report)==100
report.to_csv('coverage.csv',index=False)
report.to_html('inventory.html',index=False)
print('Items below 7 days:',sum(report.days_left<7))

# Subscription cancellation over the next month
n=5000
x=pd.DataFrame(dict(months=rng.integers(1,61,n),tickets=rng.poisson(1,n),fee=rng.integers(20,101,n)))
y=rng.binomial(1,1/(1+np.exp(1.6+.045*x.months-.85*x.tickets-.012*x.fee)))
x.assign(churn=y).to_csv('customers.csv',index=False)
a,b,c,d=train_test_split(x,y,test_size=.2,random_state=42,stratify=y)
model=LogisticRegression().fit(a,c)
print('Churn test AUC:',round(roc_auc_score(d,model.predict_proba(b)[:,1]),3))

# Same arrivals and service times for each counter configuration
arrivals=rng.exponential(3,5000).cumsum()
service=rng.exponential(8,5000)
events=pd.DataFrame(dict(arrival_min=arrivals,service_min=service))
for k in (3,4,5):
    free=np.zeros(k)
    waits=[]
    for t,s in zip(arrivals,service):
        i=free.argmin()
        waits.append(max(0,free[i]-t))
        free[i]=max(t,free[i])+s
    events[f'wait_{k}']=waits
    print(k,'counters, mean wait (min):',round(np.mean(waits[500:]),2))
events.to_csv('queue.csv',index=False)

from pathlib import Path
Path('inventory.html').write_text("""<!doctype html><meta charset=utf-8><title>Inventory</title>
<style>body{max-width:760px;margin:4em auto;font:16px system-ui;color:#183557}table{width:100%;border-collapse:collapse;margin-top:2em}td,th{padding:10px;border:1px solid #dde7ee;text-align:right}th{background:#173655;color:white}tr.low{background:#ffeddf}</style>
<h1>Inventory coverage</h1>Simulated · 30 days of sales · 100 items
<p>Show items below <input type=number value=7 min=0 id=limit> days of stock</p><b id=count></b>
""" + report.to_html(index=False) + """<script>
function refresh(){let n=0;for(const r of document.querySelectorAll('tbody tr')){
r.hidden=Number(r.cells[3].textContent)>=Number(document.querySelector('#limit').value);
if(!r.hidden)n++;r.classList.toggle('low',Number(r.cells[3].textContent)<7)}
document.querySelector('#count').textContent=n+' items'}
document.querySelector('#limit').oninput=refresh;refresh()</script>""",encoding='utf8')
