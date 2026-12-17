"""Run sh models-src/blender/people/render.sh. Blender metres, front -Y."""
from math import sin, cos, pi, acos, sqrt, atan2
try:
    from mathutils import Vector, Quaternion
except ImportError:
    from portable import Vector, Quaternion

tau = 2*pi
X = lambda a: Quaternion((1,0,0),a)
Y = lambda a: Quaternion((0,1,0),a)
Z = lambda a: Quaternion((0,0,1),a)
mats = {}
bones = {}
meshes = {}
tools = {}
for name, rgb in dict(skin='995539', hair='241f21', shirt='34617b', vest='f28328',
                      trousers='293e50', shoes='392f2e', helmet='ffbd35',
                      tape='e4e4cf', rubber='191d23', paper='b48a57', screen='77a2a4').items():
    mats[name]=tuple((c/255)**2.2 for c in bytes.fromhex(rgb))+(1,)
def bone(name,p,parent=None):
    bones[name]=(p,parent)
hip=.915
bone('pelvis',(0,0,hip))
bone('chest',(0,0,1.0),'pelvis')
bone('head',(0,0,1.435),'chest')
for s in [-1,1]:
    a='L' if s<0 else 'R'
    bone('thigh'+a,(s*.092,0,hip),'pelvis')
    bone('shin'+a,(s*.092,0,.5),'thigh'+a)
    bone('boot'+a,(s*.092,0,.085),'shin'+a)
    bone('arm'+a,(s*.197,0,1.348),'chest')
    bone('elbow'+a,(s*.197,0,1.045),'arm'+a)
    bone('hand'+a,(s*.197,0,.786),'elbow'+a)
verts,faces,weights,colors=[],[],[],[]
def finish(name):
    meshes[name]=(verts.copy(),faces.copy(),weights.copy(),colors.copy())
    verts.clear();faces.clear();weights.clear();colors.clear()

def loft(color,weight,rows,x=0,y=0,n=12,box=1,angle=0):
    # Section: height, half-width, half-depth, optional offsets and per-ring weights.
    for j,(z,w,d,*etc) in enumerate(rows):
        dx,dy,wt=(etc+[0,0,None][len(etc):])
        wt=wt or weight
        k=len(verts)
        def power(c): return abs(c)**box*(1 if c>=0 else -1)
        for i in range(n):
            t=tau*(i+.5)/n
            v=Vector((dx+w*power(cos(t)),dy+d*power(sin(t)),z))
            verts.append(X(angle)@v+Vector((x,y,0)))
            weights.append({wt:1} if isinstance(wt,str) else wt)
        if j==0:
            faces.append(tuple(reversed(range(k,k+n)))); colors.append(color)
        else:
            for i in range(n):
                p=k+i;q=k+(i+1)%n
                faces.append((p-n,q-n,q,p));colors.append(color)
    faces.append(tuple(range(k,k+n)));colors.append(color)

def oval(c,b,x,y,z,w,d,h,n=8):
    loft(c,b,[(z+h*sin(t),w*cos(t),d*cos(t)) for t in (-1.35,-.63,0,.63,1.35)],x,y,n)
def block(c,b,x,y,z,w,d,h):
    loft(c,b,[(z+i*h/2,w/2,d/2) for i in (-1,1)],x,y,4,0)
def mix(a,b,t):return {a:1-t,b:t}

P,C,H='pelvis','chest','head'
loft('trousers',P,[(.804,.117,.087),(.854,.172,.116,0,.016),(.91,.18,.125),(.995,.15,.112)],box=.8)
loft('rubber',P,[(.949,.166,.122),(.995,.16,.12)],box=.72)
loft('skin',C,[(1.36,.078,.075),(1.46,.06,.066),(1.5,.064,.064)],0,-.014)
loft('shirt',C,[(1.23,.19,.12),(1.344,.211,.109),(1.39,.165,.085),(1.416,.079,.074)])
loft('vest',C,[(.965,.185,.136,0,0,P),(.986,.19,.14,0,0,mix(P,C,.35)),
 (1.105,.176,.132),(1.25,.201,.141,0,-.009),(1.329,.208,.124),(1.38,.169,.09),(1.403,.092,.076)],box=.81)
for z,w,d,y in [(1.024,.192,.144,0),(1.135,.19,.141,-.003)]:
    loft('tape',C,[(z,w,d),(z+.034,w,d)],0,y,box=.81)
# Front zip, breast pocket and bias strips
for z,y,h in [(1.057,-.14,.18),(1.215,-.15,.14),(1.31,-.139,.055)]:
    block('rubber',C,0,y,z,.012,.009,h)
for s in [-1,1]:
    for side in [-1,1]:
        loft('tape',C,[(1.16,.023,.009,0,side*.118-.005),(1.255,.023,.009,0,side*.127-.009),
         (1.33,.023,.009,0,side*.115),(1.382,.023,.009,0,side*.073),(1.399,.023,.009,0,0)],s*.112,0,4,0)
block('shirt',C,.068,-.148,1.225,.066,.013,.059)
block('tape',C,.068,-.157,1.248,.065,.006,.011)

# Jaw, cheekbones, ears, brows and short hair below the shell.
loft('skin',H,[(1.437,.039,.047,0,-.065),(1.455,.064,.076,0,-.044),
 (1.507,.083,.099,0,-.026),(1.561,.089,.103,0,-.021),(1.627,.085,.096,0,-.015),
 (1.66,.059,.073)],n=16,box=.84)
loft('hair',H,[(1.472,.061,.036),(1.515,.093,.062),(1.576,.098,.084),(1.635,.089,.084)],0,.019)
loft('skin',H,[(1.504,.017,.013),(1.515,.014,.023),(1.55,.009,.007)],0,-.122,8)
oval('hair',H,0,-.123,1.496,.034,.006,.007)
oval('hair',H,0,-.114,1.461,.027,.005,.007)
for s in [-1,1]:
    oval('skin',H,s*.085,-.006,1.523,.015,.021,.031)
    oval('hair',H,s*.035,-.118,1.537,.012,.006,.006)
    oval('hair',H,s*.035,-.117,1.552,.022,.005,.005)
    block('hair',H,s*.084,-.038,1.552,.011,.025,.052)
loft('helmet',H,[(1.58,.111,.128),(1.598,.112,.129),(1.647,.101,.116),(1.686,.069,.074),(1.696,.04,.053)],0,-.013,16)
loft('helmet',H,[(1.579,.119,.149),(1.59,.12,.15),(1.595,.11,.132)],0,-.032,16)
loft('helmet',H,[(1.616,.022,.118),(1.676,.021,.09),(1.703,.018,.048)],0,-.012,8,.5)
for s in [-1,1]:
    a='L' if s<0 else 'R'
    t,k,f='thigh'+a,'shin'+a,'boot'+a
    u,e,h='arm'+a,'elbow'+a,'hand'+a
    x=s*.092
    loft('trousers',t,[(.105,.065,.069,0,0,k),(.152,.072,.078,0,0,k),(.183,.065,.064,0,0,k),
     (.338,.076,.084,0,.012,k),(.438,.066,.073,0,0,k),
     (.48,.073,.081,0,0,mix(k,t,.22)),(.504,.077,.085,0,0,mix(k,t,.52)),
     (.544,.074,.081,0,0,mix(k,t,.86)),(.676,.086,.1),(.787,.094,.107),
     (.863,.098,.12,0,0,mix(t,P,.18)),(.937,.083,.101,0,0,mix(t,P,.78))],x,0,10,.83)
    block('trousers',t,x+s*.085,-.005,.701,.03,.141,.145)
    block('shirt',t,x+s*.102,-.005,.752,.008,.144,.024)
    loft('rubber',f,[(0,.06,.136),(.012,.067,.144),(.038,.067,.144)],x,-.05,12,.57)
    loft('shoes',f,[(.034,.066,.142),(.063,.066,.14),(.081,.063,.124,0,.011),
      (.114,.06,.084,0,.044),(.151,.059,.069,0,.048)],x,-.05,12,.59)
    for j in range(3):block('rubber',f,x,-.112+j*.014,.087+j*.008,.081,.012,.009)
    x=s*.197
    loft('shirt',u,[(1.115,.063,.068),(1.189,.069,.073),(1.309,.078,.081),
      (1.355,.073,.073,0,0,mix(u,C,.23)),(1.392,.052,.054,0,0,mix(u,C,.48)),(1.403,.021,.029,-s*.018,0,C)],x,0,10)
    loft('tape',u,[(1.124,.067,.071),(1.144,.068,.073)],x,0,10)
    loft('skin',e,[(.76,.029,.03,0,0,h),(.797,.03,.032,0,0,mix(e,h,.22)),
      (.915,.045,.048),(.978,.05,.052),(1.017,.043,.042,0,0,mix(u,e,.83)),
      (1.046,.045,.047,0,.004,mix(u,e,.47)),(1.076,.046,.047,0,0,mix(u,e,.14)),(1.163,.055,.056,0,0,u)],x,0,10)
    loft('skin',h,[(.649,.014,.026,-s*.009),(.661,.024,.036,-s*.006),(.697,.029,.044),
        (.746,.027,.046),(.781,.026,.031)],x,0,8,.76)
    oval('skin',h,x-s*.02,-.035,.718,.019,.02,.038)
body=finish('uniform')
# Coordinates relative to wrist in its neutral world orientation.
def tool(name,offset):
    finish(name)
    tools[name]=offset
block('paper',None,0,0,0,.383,.30,.265)
block('tape',None,0,0,0,.044,.303,.269)
for x in (-.11,.11):block('rubber',None,x,-.15,.009,.044,.004,.018)
carton=tool('tool-box',(-.21,0,-.072))
block('rubber',None,0,0,0,.236,.018,.16)
block('screen',None,0,-.01,0,.218,.005,.143)
tablet=tool('tool-tablet',(-.133,0,-.068))

clips=dict(idle=72,walk=24,carry=24,push=24,inspect=60,wave=48,run=16)
def pose(name,frame,count):
    t=frame/count
    w=t*tau
    moving=name in ('walk','carry','run','push')
    run=name=='run'
    breath=sin(w)
    sway=sin(w-.08) if moving else sin(w)*.38
    lead=cos(w) if moving else 0
    lean={'inspect':.09,'push':.11,'run':.21,'carry':.045}.get(name,.026)
    twist=.12*lead
    center=Vector((.026*sway,0,(.874-.031*cos(2*w-.5) if not run else .838-.013*cos(2*w)+.085*max(0,cos(2*w+.92))**3) if moving else .907))
    pelvis=Z(-twist)@Y(.034*sway)
    chest=Z(twist*(.22 if name in ('push','carry') else 1))@X(lean+.013*breath)@Y(-.033*sway)
    upper=center+pelvis@Vector((0,0,1-hip))
    rot={}
    def orient(b,q,parent=Quaternion()):
        rot[b]=parent.inverted()@q
    orient(P,pelvis)
    orient(C,chest,pelvis)
    nod=.44 if name=='inspect' else .085 if name in ('push','carry','run') else 0
    orient(H,Z(.082*breath+(.32 if name=='wave' else 0))@X(nod+.031*cos(2*w)),chest)
    for s in [-1,1]:
        a='L' if s<0 else 'R'
        origin=center+pelvis@Vector((s*.092,0,0))
        phase=(t+(0 if s>0 else .5))%1
        stance=.36 if run else .54
        stride=(2.6 if run else 1.3)*count/24
        q=(phase-stance)/(1-stance)
        lift=0
        if q<=0: forward=stride*(stance/2-phase)
        else:
            # Hermite recovery with matching velocity through heel strike.
            forward=stride*(-stance/2+q*q*(3-2*q)-q*(1-stance))
            lift=(.31 if run else .114)*sin(pi*q)**2*(1+.35*cos(pi*q))
        toe=(.83 if run else .44)
        angle=toe*max(0,1-abs(phase-stance-.046)/.16)**2-.145*max(0,1-min(phase,1-phase)/.125)**2
        if not moving: forward=s*.047; lift=angle=0
        target=Vector((s*(.089 if moving else .122),-forward,.085+lift))
        foot=X(angle)@Z(s*.065)
        pivot=Vector((0,-.186 if angle>0 else .088,-.085))
        target+=pivot-X(angle)@pivot
        v=target-origin
        half=acos(min(.99999,v.length/.83))
        plane=Y(-atan2(v.x,-v.z))
        pitch=atan2(v.y,sqrt(v.z**2+v.x**2))
        upperleg=plane@X(pitch-half)
        lower=plane@X(pitch+half)
        orient('thigh'+a,upperleg,pelvis)
        orient('shin'+a,lower,upperleg)
        orient('boot'+a,foot,lower)

        shoulder=upper+chest@Vector((s*.197,0,.348))
        if name in ('push','carry','inspect'):
            x,y,z={'push':(.185,-.427,1.2),'carry':(.21,-.335,1.12+.014*sin(2*w)),
                 'inspect':(.133,-.343,1.257+.012*breath)}[name]
            v=Vector((s*x,y,z))-shoulder
            line=v.normalized()
            pole=Vector((s*.18,.23,-1))
            bend=(pole-line*line.dot(pole)).normalized()
            along=(v.length_squared+.303**2-.259**2)/(2*v.length)
            delta=line*along+bend*sqrt(max(0,.303**2-along**2))
            down=Vector((0,0,-1))
            arm=down.rotation_difference(delta)
            fore=down.rotation_difference(v-delta)
            palm=X(-1.57 if name!='inspect' else -2.39)
        elif name=='wave' and s<0:
            arm=Y(.98+.1*cos(2*w))@X(-.56)
            fore=Y(2.85+.43*sin(w*3))@X(-.13)
            palm=fore@Y(.13*sin(w*3))
        else:
            swing=(.79 if run else .42)*s*cos(w-.22) if moving else .05*breath
            arm=Y(-s*.165)@X(swing+(.62 if run else .14))
            fore=Y(-s*.034)@X(swing-(.97 if run else .235))
            palm=fore@X(-.073)
        orient('arm'+a,arm,chest)
        orient('elbow'+a,fore,arm)
        orient('hand'+a,palm,fore)


    return center-Vector((0,0,hip)),rot
