"""Writes heat-check.golden.json from heat_check.py. Run: python3 heat-check.golden.py"""
import sys, json, os
sys.path.insert(0, os.path.expanduser('~/nldsl-digitwin/plan/research'))
sys.dont_write_bytecode=True
import heat_check as H
from math import log
out={}
cs={'best':(1,0.0,3000,H.Q_LOW_FACTOR),'base':(1,2.7,1000,1.0),'worn':(2,2.7,1000,1.0),'poor':(3,24.0,500,H.Q_HIGH_FACTOR)}
out['chamber']={}
for n,(i,a,e,q) in cs.items():
    s=H.chamber(288,insul=i,ach_day=a,a_exp=e,q_factor=q)
    out['chamber'][n]=dict(insul=i,ach=a,area=e,resp=q,pulp6=s[6][2]-4,pulp24=s[24][2]-4,pulp72=s[72][2]-4,air1=s[1][1]-4,air6=s[6][1]-4,h5=H.hours_to(s,2,5),h8=H.hours_to(s,2,8),h10=H.hours_to(s,2,10))
s=H.chamber(6,t_out=30.0); out['night30']=dict(pulp6=s[6][2]-4,air6=s[6][1]-4)
m=1e4
out['reefer']={str(k):H.lumped(6,4,50,k*75,m*H.CP_POTATO,H.respiration(6)*m)-4 for k in (.4,.7,.7*1.5)}
out['tarp']={str(k):[x-10 for x in H.slab(6,10,52,8,k,.48)] for k in (.15,.5)}
out['vaccineRoomHoursTo8']={f'{kg}@{u}':-(kg*3000+12072)/(u*28)*log(35/38)/3600 for kg in (100,300,1000) for u in (.17,.25)}
out['recoveryHoursPerK']=H.BAGS*50*H.CP_POTATO/((H.NHB_PULLDOWN_W-H.NHB_HOLD_W)*.4)/3600
ua=H.NHB_TRANS_W/H.NHB_DT*.4**(2/3); c=5e5*H.CP_POTATO
out['hotspot6h']={str(i):(i*ua*38/(.1*c)*86400+H.respiration(4)*86400/H.CP_POTATO)/4 for i in (1,3)}
out['mkt']={'warm':H.mkt([(714,5),(6,25)]),'freeze':H.mkt([(714,5),(6,-5)])}
out['vvm6hAt42']={}
for n,(a,b) in H.VVM.items():
    ea=H.arrhenius_ea(a,b); out['vvm6hAt42'][n]=100*.25/(a[1]*H.exp(ea/H.R*(1/315.15-1/310.15)))
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'heat-check.golden.json'), 'w'),indent=2)
