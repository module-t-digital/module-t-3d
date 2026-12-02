"""Plan-based SN-24 with sanitary-family options, not fabrication drawings."""
import argparse,json
from pathlib import Path
import numpy as np
from mesh_model import Model
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT.parent/'docs/sn24/assets'
SPEC=json.loads((OUT/'product-dimensions.json').read_text())
SN24_HEIGHT=SPEC['active_product']['external_height_cm']/100

def build(height=SN24_HEIGHT,wall_mm=50,wc_type='classic',figure=False):
    if wall_mm not in (40,50,60,100) or wc_type not in ('classic','inox','turk'):raise ValueError('Unsupported variant')
    m=Model();m.visual_options={'wall_mm':wall_mm,'wc':wc_type,'family_reference':True}
    m.height_status='user_confirmed' if abs(height-SN24_HEIGHT)<1e-6 else 'custom_value'
    t=wall_mm/1000;offset=t-.05;left=-.682+t;right=.682-t;back=-.682+t
    mat=lambda n,c,metal=0,rough=.5,mask=False:m.material(n,c,metallic=metal,roughness=rough,mask=mask)
    # Keep unselected alternatives invisible in the original GLB as well.
    def opt(n,c,metal=0,rough=.5):
        visible=not n.startswith('opt:') or n.startswith(('opt:accessories:','opt:fan100:','opt:wcclassic:'))
        return mat(n,[*c,1 if visible else 0],metal,rough,True)
    frame=mat('Beyaz celik cerceve',[.90,.91,.92],.08,.27)
    front_frame=opt('cut:front:frame',[.90,.91,.92],.08,.27)
    front_seal=opt('cut:front:seal',[.19,.22,.24],0,.9)
    roof=opt('roof',[.90,.91,.92],.08,.27)
    metal=mat('Metal aksesuar',[.64,.67,.70],.95,.18)
    dark=mat('Koyu bosluklar',[.025,.032,.04],0,.85)
    rubber=mat('Kapi contasi',[.19,.22,.24],0,.9)
    door=mat('Kapi kanadi',[.88,.89,.90],.035,.29)
    line=mat('Kapi derzi',[.75,.78,.80],0,.5)
    floor=mat('Zemin PVC',[.24,.265,.29],0,.79)
    cement=mat('Fiber cimento',[.42,.43,.42],0,.95)
    tile=opt('opt:tiles:surface',[.79,.80,.78],0,.30)
    ceramic=mat('Lavabo seramik',[.94,.95,.96],0,.14)
    water=mat('Su',[.28,.45,.48],.08,.13)
    conduit=mat('PVC tesisat',[.87,.90,.92],0,.48)
    # Exact structural base footprint, with pockets from the reference photograph.
    c=.655
    for x in [-c,c]:m.box([.12,.14,1.43],[x,.07,0],frame,bevel=.003)
    m.box([1.43,.14,.12],[0,.07,-c],frame,bevel=.003)
    m.box([1.19,.045,.12],[0,.1175,c],frame,bevel=.002)
    m.box([1.19,.018,.12],[0,.009,c],frame,bevel=.001)
    for a,b in [(-.595,-.405),(-.155,.155),(.405,.595)]:m.box([b-a,.077,.12],[(a+b)/2,.0565,c],frame,bevel=.001)
    for x in [-.28,.28]:
        m.box([.246,.072,.008],[x,.055,.594],dark)
        m.box([.246,.006,.11],[x,.022,.65],metal,bevel=.001)
        for dx in [-.121,.121]:m.box([.005,.070,.11],[x+dx,.056,.65],metal,bevel=.001)
    # MT Bungalow family reference: 18 mm cement board and 2.5 mm PVC.
    m.box([1.31,.018,1.31],[0,.1535,0],cement,bevel=.0006)
    m.box([1.31,.0025,1.31],[0,.16375,0],floor)
    for x in np.linspace(-.489,.489,4):
        for z in np.linspace(-.489,.489,4):m.box([.320,.0015,.320],[x,.166,z],tile,bevel=.0004)
    bottom,top=.165,height-.14;wh=top-bottom;wy=(top+bottom)/2
    for x in [-c,c]:
        for z in [-c,c]:m.box([.12,top-.14,.12],[x,(top+.14)/2,z],front_frame if z>0 else frame,bevel=.003)
    for x in [-c,c]:m.box([.12,.14,1.43],[x,height-.07,0],roof,'roof',bevel=.003)
    for z in [-c,c]:m.box([1.19,.14,.12],[0,height-.07,z],roof,'roof',bevel=.003)
    m.box([1.19,.05,1.19],[0,top+.025,0],roof,'roof',bevel=.001)
    m.box([1.19,.004,1.19],[0,height-.006,0],roof,'roof',bevel=.001)
    wm={}
    for side in ['left','right','rear','front']:
        wm[side]={'outer':opt(f'panel:{side}:outer',[.86,.875,.89],.025,.33),
                  'inner':opt(f'panel:{side}:inner',[.89,.90,.91],0,.43),
                  'core':opt(f'panel:{side}:core',[.80,.67,.32],0,.96),
                  'seam':opt(f'panel:{side}:seam',[.82,.835,.85],0,.58)}
    cover=opt('panel:right:cover',[.86,.875,.89],.025,.33)
    for side,sign in [('left',-1),('right',1)]:
        q=wm[side];ox=sign*(.682-.00025)
        m.box([t-.001,wh,1.19],[sign*(.682-t/2),wy,0],q['core'])
        m.box([.0005,wh,1.19],[sign*(.682-t+.00025),wy,0],q['inner'])
        if side=='left':m.box([.0005,wh,1.19],[ox,wy,0],q['outer'])
        else:
            for z0,z1,y0,y1 in [(-.595,-.26,bottom,top),(.26,.595,bottom,top),(-.26,.26,bottom,1.05),(-.26,.26,1.85,top)]:
                m.box([.0005,y1-y0,z1-z0],[ox,(y0+y1)/2,(z0+z1)/2],q['outer'])
            m.box([.0005,.80,.52],[ox,1.45,0],cover)
        for z in np.linspace(-.5,.5,11):
            spans=[(bottom,top)] if side=='left' or abs(z)>.26 else [(bottom,1.05),(1.85,top)]
            for y0,y1 in spans:m.box([.0013,y1-y0,.003],[sign*.68265,(y0+y1)/2,z],q['seam'])
    q=wm['rear']
    m.box([1.19,wh,.0005],[0,wy,-.68175],q['outer'])
    m.box([1.19,wh,t-.001],[0,wy,-.682+t/2],q['core'])
    m.box([1.19,wh,.0005],[0,wy,back-.00025],q['inner'])
    for x in np.linspace(-.5,.5,11):m.box([.003,wh,.0013],[x,wy,-.68265],q['seam'])
    # Keep the 700 x 1850 mm leaf interpreted from the supplied plan.
    lw,lh,lb=.70,1.85,.18;dt=lb+lh;q=wm['front']
    def front_panel(w,h,x,y):
        m.box([w,h,.0005],[x,y,.68175],q['outer'])
        m.box([w,h,t-.001],[x,y,.682-t/2],q['core'])
        m.box([w,h,.0005],[x,y,.682-t+.00025],q['inner'])
    for s in [-1,1]:
        front_panel(.198,wh,s*.496,wy)
        for x in [.45,.55]:m.box([.003,wh,.0013],[s*x,wy,.68265],q['seam'])
        m.box([.036,1.918,.048],[s*.379,lb+lh/2,.69],front_frame,bevel=.002)
        m.box([.007,lh+.006,.009],[s*.353,lb+lh/2,.695],front_seal)
    front_panel(.794,top-dt-.035,0,(top+dt+.035)/2)
    m.box([.794,.036,.048],[0,dt+.018,.69],front_frame,bevel=.002)
    m.box([.794,.022,.06],[0,.169,.69],metal,bevel=.001)
    m.box([lw,lh,.035],[lw/2,lh/2,.003],door,'door',bevel=.003)
    for x in [.009,lw-.009]:m.box([.003,lh-.018,.0015],[x,lh/2,.021],line,'door')
    for y in [.009,lh-.009]:m.box([lw-.018,.003,.0015],[lw/2,y,.021],line,'door')
    for y in [.24,.925,1.60]:
        m.cylinder(.009,.075,[0,y,.019],metal,'door')
        m.box([.022,.055,.004],[.014,y,.023],metal,'door',bevel=.001)
    for s in [-1,1]:
        z=.029 if s==1 else -.026
        m.box([.035,.225,.009],[.644,.91,z],metal,'door',bevel=.008)
        m.cylinder(.010,.042,[.644,.947,z+s*.019],metal,'door',axis=2)
        m.box([.105,.016,.018],[.597,.947,z+s*.038],metal,'door',bevel=.007)
        m.cylinder(.005,.002,[.644,.855,z+s*.006],dark,'door',axis=2)
    for x in [-.655,.655]:
        for y in [.035,.095]:
            m.cylinder(.012,.0015,[x,y,.717],metal,axis=2)
            m.cylinder(.009,.004,[x,y,.718],metal,axis=2,segments=12)
            m.cylinder(.0035,.001,[x,y,.721],dark,axis=2,segments=6)
        for y in [height-.035,height-.095]:m.cylinder(.009,.004,[x,y,.718],roof,'roof',axis=2,segments=12)
    # WC form/material variants share the plan position.
    wx,wz=.20,-.31+offset
    # All three WC forms live in one GLB; only the selected one is visible.
    for wc_kind in ('classic','inox','turk'):
        shown=1 if wc_kind==wc_type else 0
        wm_=lambda part,c,metal=0,rough=.5:mat(f'opt:wc{wc_kind}:{part}',[*c,shown],metal,rough,True)
        w_metal=wm_('metal',[.64,.67,.70],.95,.18);w_water=wm_('water',[.28,.45,.48],.08,.13)
        if wc_kind=='turk':
            wc=wm_('body',[.93,.94,.95],0,.16);w_line=wm_('line',[.75,.78,.80]);w_frame=wm_('plate',[.90,.91,.92],.08,.27)
            m.lathe([(.166,.22,.30),(.19,.22,.30),(.196,.16,.24),(.176,.085,.13)],[wx,0,wz],wc)
            for x in [-.15,.15]:
                m.box([.09,.014,.26],[wx+x,.202,wz+.03],wc,bevel=.008)
                for z in np.linspace(-.07,.10,6):m.box([.075,.002,.006],[wx+x,.21,wz+z],w_line)
            m.cylinder(.04,.003,[wx,.172,wz],w_water)
            m.tube([wx,.21,wz-.25],[wx,1.02,back+.04],.012,w_metal)
            m.box([.12,.12,.035],[wx,1.06,back+.025],w_frame,bevel=.004)
        else:
            inox=wc_kind=='inox'
            wc=wm_('body',[.57,.60,.63] if inox else [.94,.95,.96],.94 if inox else 0,.22 if inox else .14)
            inner=wm_('bowl',[.48,.51,.54] if inox else [.84,.87,.88],.9 if inox else 0,.24 if inox else .21)
            seat=wm_('seat',[.08,.095,.11] if inox else [.94,.95,.96],0,.56 if inox else .2)
            w_conduit=wm_('conduit',[.87,.90,.92],0,.48)
            m.lathe([(.165,.105,.13),(.20,.108,.14),(.30,.09,.125),(.43,.14,.20),(.54,.192,.25),(.585,.20,.26)],[wx,0,wz],wc)
            m.lathe([(.584,.20,.26),(.596,.195,.255),(.596,.148,.20),(.55,.133,.184),(.45,.09,.125),(.40,.06,.08)],[wx,0,wz],inner)
            m.lathe([(.597,.195,.254),(.617,.197,.256),(.622,.155,.207),(.605,.151,.203)],[wx,0,wz],seat)
            m.cylinder(.052,.003,[wx,.405,wz],w_water,segments=40)
            m.box([.37,.40,.145],[wx,.695,-.548+offset],wc,bevel=.025)
            m.box([.385,.025,.158],[wx,.908,-.548+offset],wc,bevel=.008)
            m.cylinder(.018,.004,[wx+.08,.923,-.548+offset],w_metal)
            m.tube([wx,.18,back+.045],[wx,.48,back+.045],.05,w_conduit)
    # Scale figure (1.75 m) beside the cabin; only in the -fig files, so it never casts a hidden shadow.
    fig=mat('Olcek figuru',[.62,.66,.70],0,.7)
    fx,fz=-1.25,.35
    if figure:
      for dx in (-.09,.09):m.lathe([(0,.055,.07),(.08,.05,.06),(.45,.06,.065),(.50,.055,.06),(.86,.075,.075)],[fx+dx,0,fz],fig,segments=20)
      m.lathe([(.84,.17,.11),(1.0,.18,.11),(1.25,.2,.12),(1.42,.21,.12),(1.47,.12,.08),(1.50,.05,.05)],[fx,0,fz],fig,segments=24)
      for dx in (-.235,.235):m.lathe([(.80,.035,.035),(.84,.045,.045),(1.38,.05,.05),(1.43,.04,.04)],[fx+dx,0,fz],fig,segments=16)
      m.lathe([(1.50,.04,.04),(1.55,.05,.05),(1.58,.09,.10),(1.66,.105,.115),(1.73,.08,.09),(1.75,.02,.02)],[fx,0,fz],fig,segments=24)
    bx,bz=-.45+offset,.08
    m.lathe([(.80,.09,.12),(.84,.145,.185),(.92,.174,.215),(.95,.18,.22),(.957,.176,.216),(.95,.145,.184),(.895,.08,.105),(.88,.035,.045)],[bx,0,bz],ceramic)
    m.cylinder(.018,.003,[bx,.883,bz],metal)
    m.cylinder(.016,.14,[bx,.72,bz],metal)
    m.cylinder(.025,.15,[-.55+offset,.65,bz],conduit,axis=0)
    m.tube([left+.025,.65,bz],[left+.025,.18,bz],.025,conduit)
    m.cylinder(.017,.105,[-.60+offset,.99,bz],metal)
    m.cylinder(.014,.10,[-.56+offset,1.043,bz],metal,axis=0)
    m.cylinder(.013,.023,[-.515+offset,1.034,bz],metal)
    m.box([.05,.009,.019],[-.58+offset,1.063,bz],metal,bevel=.004)
    # Documented accessory set and optional under-basin storage.
    a=opt('opt:accessories:white',[.91,.93,.94],0,.35);am=opt('opt:accessories:metal',[.57,.62,.67],.94,.18)
    mirror=opt('opt:accessories:mirror',[.39,.55,.67],.98,.045);soap=opt('opt:accessories:soap',[.49,.67,.75],.02,.30)
    m.box([.018,.50,.44],[left+.012,1.43,bz],am,bevel=.006)
    m.box([.002,.472,.412],[left+.022,1.43,bz],mirror,bevel=.0004)
    m.box([.065,.16,.09],[left+.035,1.17,.39],a,bevel=.008)
    m.box([.004,.075,.07],[left+.069,1.155,.39],soap,bevel=.001)
    m.box([.036,.016,.034],[left+.075,1.08,.39],am,bevel=.004)
    m.box([.018,.13,.13],[right-.011,.72,-.27+offset],am,bevel=.003)
    m.cylinder(.053,.105,[right-.077,.72,-.27+offset],a,axis=0,segments=40)
    m.cylinder(.019,.109,[right-.077,.72,-.27+offset],am,axis=0)
    vanity=opt('opt:vanity:white',[.84,.86,.88],.03,.36);vh=opt('opt:vanity:metal',[.55,.59,.63],.91,.23)
    m.box([.33,.54,.42],[bx-.008,.55,bz],vanity,bevel=.005)
    for z in [-.105,.105]:
        m.box([.009,.48,.199],[bx+.162,.55,bz+z],vanity,bevel=.002)
        m.box([.013,.08,.010],[bx+.176,.57,bz+z*.15],vh,bevel=.004)
    for diameter in [100,150]:
        white=opt(f'opt:fan{diameter}:white',[.88,.91,.93],0,.36);grille=opt(f'opt:fan{diameter}:dark',[.025,.04,.05],0,.8)
        r=diameter/2000
        for z,s in [(back+.012,1),(-.695,-1)]:
            m.box([r*2+.055,r*2+.055,.018],[.20,height-.37,z],white,bevel=.008)
            m.cylinder(r+.008,.015,[.20,height-.37,z+s*.015],white,axis=2,segments=48)
            m.cylinder(r,.016,[.20,height-.37,z+s*.022],grille,axis=2,segments=48)
            for j in range(-2,3):
                length=2*np.sqrt(max(.0001,r*r-(j*r*.31)**2))
                m.box([length,.007,.006],[.20,height-.37+j*r*.31,z+s*.033],white,bevel=.0005)
    for litres,r,h in [(30,.145,.52),(50,.175,.65)]:
        white=opt(f'opt:boiler{litres}:white',[.91,.93,.94],.03,.26);bm=opt(f'opt:boiler{litres}:metal',[.56,.61,.65],.92,.2);bi=opt(f'opt:boiler{litres}:indicator',[.29,.40,.45],0,.38)
        x,z,y=right-r-.025,back+r+.025,1.73
        m.lathe([(-h/2,.015,.015),(-h/2+.022,r*.85,r*.85),(-h/2+.05,r,r),(h/2-.05,r,r),(h/2-.022,r*.85,r*.85),(h/2,.015,.015)],[x,y,z],white)
        m.cylinder(.021,.006,[x,y+.08,z+r],bi,axis=2)
        for dx in [-.045,.045]:m.tube([x+dx,y-h/2,z],[x+dx,y-h/2-.14,z],.010,bm)
        m.box([r*1.25,.08,.025],[x,y,back+.012],bm,bevel=.003)
    for watts,width in [(1000,.36),(2000,.48)]:
        white=opt(f'opt:convector{watts}:white',[.89,.91,.93],0,.37);vent=opt(f'opt:convector{watts}:dark',[.34,.38,.42],0,.65)
        x=right-.058;m.box([.10,.33,width],[x,.51,.25],white,bevel=.012)
        for j in range(7):m.box([.003,.007,width-.055],[x-.052,.565+j*.012,.25],vent)
    electric=mat('Elektrik PVC',[.87,.90,.92],0,.43);led=mat('LED difuzor',[.96,.98,1],0,.18)
    ceiling=opt('ceilinglight',[.93,.95,.97],0,.25)
    m.box([.56,.022,.075],[0,top-.019,-.35],ceiling,bevel=.005)
    m.box([.51,.006,.061],[0,top-.033,-.35],ceiling,bevel=.001)
    # Illustrated electrical assembly, visible through the open entrance.
    ez=-.29
    for y in [1.08,1.22]:
        m.box([.022,.078,.078],[left+.014,y,ez],electric,bevel=.006)
        if y<1.1:
            for z in [ez-.015,ez+.015]:m.cylinder(.004,.002,[left+.026,y,z],dark,axis=0,segments=12)
        else:m.box([.003,.045,.047],[left+.027,y,ez],frame,bevel=.001)
    m.box([.017,top-1.27,.017],[left+.012,(top+1.27)/2,ez],electric,bevel=.002)
    box=mat('Sigorta kutusu',[.89,.92,.94],0,.38)
    cover_mat=mat('Sigorta kutusu kapagi',[.18,.23,.27],.04,.28)
    breaker=mat('Sigorta dugmesi',[.16,.37,.43],0,.46)
    m.box([.052,.238,.166],[left+.028,1.78,ez],box,bevel=.008)
    m.box([.003,.148,.124],[left+.056,1.793,ez],cover_mat,bevel=.002)
    for z in np.linspace(ez-.043,ez+.043,4):
        m.box([.012,.082,.022],[left+.064,1.80,z],box,bevel=.001)
        m.box([.006,.024,.014],[left+.073,1.801,z],breaker,bevel=.001)
    ew=opt('opt:exteriorlight:white',[.88,.90,.92],0,.3);el=opt('opt:exteriorlight:diffuser',[.97,.98,1],0,.18)
    m.cylinder(.072,.025,[0,2.17,.701],ew,axis=2,segments=48)
    m.cylinder(.063,.012,[0,2.17,.72],el,axis=2,segments=48)
    # The entire door can be hidden in the interior cutaway without hiding
    # shared chrome or white sanitary equipment.
    door_buckets={}
    for original,bucket in m.groups['door'].items():
        source=m.materials[original];pbr=source['pbrMetallicRoughness']
        duplicate=m.material('cut:door:'+source['name'],pbr['baseColorFactor'],pbr['metallicFactor'],pbr['roughnessFactor'],mask=True)
        door_buckets[duplicate]=bucket
    m.groups['door']=door_buckets
    filename=f'sn24-w{wall_mm}{"-fig" if figure else ""}.glb';result=m.save(OUT/filename,height)
    return {**result,'file':filename,'wall_mm':wall_mm,'wc_type':wc_type,'height_provisional':m.height_status!='user_confirmed','height_status':m.height_status,'technical_scope':'Product-family reference; supplied SN-24 plan and owner-confirmed exterior height retain dimensional authority.'}

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--height',type=float,default=SN24_HEIGHT);parser.add_argument('--all-variants',action='store_true');parser.add_argument('--wall-mm',type=int,default=50);parser.add_argument('--wc',choices=['classic','inox','turk'],default='classic');args=parser.parse_args()
    OUT.mkdir(parents=True,exist_ok=True)
    results=[build(args.height,w,wc,fg) for w in ([40,50,60,100] if args.all_variants else [args.wall_mm]) for wc in ['classic'] for fg in (False,True)]
    (OUT/'sanitary-variants.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
    print(json.dumps([{k:v for k,v in r.items() if k not in ('configuration','technical_scope')} for r in results]))
