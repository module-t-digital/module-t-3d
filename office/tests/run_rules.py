# © 2026 Module-T. Rule tests for the office configurator.
# Usage: serve docs/ on port 8765 (python3 -m http.server 8765 in docs/), then:
#   python3 office/tests/run_rules.py 1,2,3 400          random operations (seeds, steps per seed)
#   MT_TEST=rules_plans.js python3 office/tests/run_rules.py 1 1   every catalogue plan
# Uses the ?debug=1 hook in app.js. Prints rule violations (should be 0).
import json,sys
from playwright.sync_api import sync_playwright
import os
HERE=os.path.dirname(os.path.abspath(__file__))
js=open(os.path.join(HERE,os.environ.get('MT_TEST','rules_fuzz.js'))).read()
seeds=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else [1,2,3]
steps=int(sys.argv[2]) if len(sys.argv)>2 else 400
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':900,'height':700})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/office/?lang=en&delivery=monoblock&debug=1');pg.wait_for_timeout(3000)
    allbad=[]
    for s in seeds:
        res=pg.evaluate(f"({js})({s},{steps})")
        allbad+=res
    kinds={}
    for x in allbad:
        for v in x.get('v',[x.get('err','?')]):
            k=' '.join(w for w in v.split() if not any(c.isdigit() for c in w))[:70]
            kinds.setdefault(k,[]).append(x)
    print('violations:',len(allbad))
    for k,xs in sorted(kinds.items(),key=lambda kv:-len(kv[1])):
        x=xs[0];print(f'\n[{len(xs)}x] {k}\n   e.g. size {x.get("size")} step {x["step"]} op: {x["op"]}\n   v: {x.get("v",x.get("err"))[:3]}\n   log: {x["log"][-5:]}\n   parts: {x.get("parts")}\n   against: {x.get("furn")}')
    print('page errors:',errs[:5])
    b.close()
