import json,os
from cfg2 import CFG
tpl=open('engine.html').read()
for k,c in CFG.items():
    os.makedirs('out/'+k,exist_ok=True)
    html=tpl.replace('__TITLE__','App '+c['name']+' · Muestra Ceiba').replace('__CFG__',json.dumps(c,ensure_ascii=False))
    open('out/'+k+'/index.html','w').write(html)
print(list(CFG))
