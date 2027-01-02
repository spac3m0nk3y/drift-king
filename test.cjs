const assert=require('node:assert/strict')
const noop=()=>{}, context=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(obj,key)=>obj[key]??noop})
const elements={}
const document={createElement:()=>({getContext:()=>context}),documentElement:{style:{setProperty:noop}},querySelectorAll:()=>[],getElementById:id=>elements[id]??={style:{},setAttribute:noop,classList:{toggle:noop},getContext:()=>context}}
const storage=new Map()
const localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}
const innerWidth=1280, innerHeight=720, location={hash:'#seed=1'}, addEventListener=noop, requestAnimationFrame=noop
const source=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script type="module">')[1].split('</script>')[0]
eval(source+`
assert.equal(formatSpeed(500),'160 km/h')
$('speedUnits').onclick()
assert.equal(saved.get('speedUnit'),'mph')
assert.equal(formatSpeed(-500),'99 mph')
assert.equal($('engineBenefit').textContent,'+40 power and +5 mph per level')
$('speedUnits').onclick()
assert.equal(saved.get('speedUnit'),'km/h')
assert.equal(formatSpeed(0),'0 km/h')
const drawFrame=draw
draw=function(...args){
 drawFrame(...args)
 if(state==='playing')assert.equal($('speed').textContent,formatSpeed(v))
}
// Every model has two rear-facing mirror panes, with housings facing forward.
for(let id=0;id<3;id++)for(const angle of [.65,PI-.65,-.65,PI+.65]){
 const panes=[]
 let start
 const drawing=new Proxy({
  beginPath(){start=null},
  lineTo(x){if(start===null)start=x},
  fill(){if(this.fillStyle==='#9cc9e3')panes.push(start)}
 },{get:(o,k)=>o[k]??noop})
 car(drawing,angle,id,fleet[id].paint,fleet[id].shade,.38,3)
 assert.equal(panes.length,sin(angle)<0?2:0)
 if(panes.length)assert(Math.abs(panes[0]-panes[1])>10)
}
// The GT wing blade must sit between two distinct striped endplates.
for(const angle of [.65,PI-.65,-.65,PI+.65]){
 const layers=[]
 let xs=[]
 const wing=new Proxy({
  beginPath(){xs=[]},
  lineTo(x){xs.push(x)},
  fill(){
   if(this.fillStyle==='#4f586d')layers.push('blade')
   if(this.fillStyle===lime&&Math.abs(Math.max(...xs)-Math.min(...xs)-9*Math.abs(cos(angle)))<1e-6)
    layers.push(Math.round((xs[0]+35*cos(angle))/-sin(angle)))
  }
 },{get:(o,k)=>o[k]??noop})
 car(wing,angle,0,fleet[0].paint,fleet[0].shade,.38,3)
 const near=17*Math.sign(cos(angle))
 assert.deepEqual(layers,[-near,'blade',near])
}
// Both windshields remain visible across either side-on view.
function glassCount(angle,id,vertical=tilt){
 let panes=0
 const drawing=new Proxy({fill(){if(this.fillStyle==='#53819e')panes++}},{get:(o,k)=>o[k]??noop})
 car(drawing,angle,id,fleet[id].paint,fleet[id].shade,vertical)
 return panes
}
for(let id=0;id<3;id++){
 for(const angle of [0,PI]){
  assert.equal(glassCount(angle-.001,id),2)
  assert.equal(glassCount(angle+.001,id),2)
 }
 assert.equal(glassCount(PI/2,id,.24),1)
 assert.equal(glassCount(-PI/2,id,.24),1)
}
// Sweep the title animation. The underbody pass must never put a tire
// vertex above the projected sill at the far edge of the front axle.
for(let id=0;id<3;id++)for(const kit of [0,1,2,3])for(let frame=0;frame<=26;frame++){
 const angle=.56+frame*.01,vertical=.38
 const axle=id===1?20:18,span=(id===2?13:12)+[0,0,1.8,3.2][kit]
 const upper=((axle-tireRadius)*sin(angle)-span*cos(angle))*vertical-(kit?1:2)*Math.sqrt(1-vertical**2)
 let highest=Infinity,pathTop=Infinity,body=false
 const drawing=new Proxy({
  beginPath(){pathTop=Infinity},
  lineTo(u,z){pathTop=Math.min(pathTop,z)},
  fill(){if(this.fillStyle===fleet[id].shade)body=true; if(!body)highest=Math.min(highest,pathTop)}
 },{get:(o,k)=>o[k]??noop})
 car(drawing,angle,id,fleet[id].paint,fleet[id].shade,vertical,kit)
 assert(Number.isFinite(highest)&&highest>=upper-1e-8)
}
// Around both steering reversals in the music intro, no tire face should
// be repainted outside the arch between the last clip and the hood.
function introOverhang(t,id){
 let restored=0,overhang=0,wheelClip=false
 const drawing=new Proxy({
  clip(){wheelClip=true},restore(){if(wheelClip)restored++;wheelClip=false},
  fill(){
   if(restored!==2)return
   if(this.fillStyle===fleet[id].paint)restored++
   else overhang++
  }
 },{get:(o,k)=>o[k]??noop})
 const pose=driftPose(t)
 car(drawing,pose.angle,id,fleet[id].paint,fleet[id].shade,.36,3,pose,5)
 return overhang
}
for(let id=0;id<3;id++)for(const phase of [PI,2*PI]){
 for(let frame=-3;frame<=3;frame++)
  assert.equal(introOverhang((phase-.85)/1.55+frame/60,id),0)
 assert(introOverhang((phase+PI/2-.85)/1.55,id)>0)
}
// Both visible wheels must be clipped to the body openings at full lock.
for(const kit of [0,1,2,3])for(const steer of [-.54,.54]){
 let clips=0,depth=0
 const drawing=new Proxy({save(){depth++},restore(){depth--},clip(){assert(depth>0);clips++}},
  {get:(o,k)=>o[k]??noop})
 car(drawing,steer>0?.8:2.4,0,fleet[0].paint,fleet[0].shade,tilt,kit,{...newWheels(),steer},5)
 assert.equal(clips,2)
 assert.equal(depth,0)
}
// The two visible bumper corners must meet the end panel on both sides.
for(const id of [1,2])for(const kit of [0,1,2,3])for(const dir of [-1,1])for(const offset of [-.25,0,.25]){
 const angle=dir*PI/2+offset,vertical=.38
 const corners=new Set()
 let path
 const drawing=new Proxy({
  beginPath(){path=[]},lineTo(x,y){path.push([x,y])},
  fill(){
   if(this.fillStyle!==fleet[id].shade||path.length!==4)return
   for(const sign of [-1,1]){
    const edge=dir>0?(id===1?28:25):-26,span=(id===1?12:13)+[0,0,1.8,3.2][kit]
    const expected=[[edge,sign*span,11],[dir>0?(id===1?32:29):-29,sign*9,dir>0?(id===1?9.5:8):11]]
    if(expected.every(([x,y,z])=>path.some(([u,v])=>
     Math.abs(u-(x*cos(angle)-y*sin(angle)))<1e-6&&
     Math.abs(v-((x*sin(angle)+y*cos(angle))*vertical-z*Math.sqrt(1-vertical**2)))<1e-6)))
     corners.add(sign)
   }
  }
 },{get:(o,k)=>o[k]??noop})
 car(drawing,angle,id,fleet[id].paint,fleet[id].shade,vertical,kit)
 assert.equal(corners.size,2)
}
// Each finish stays on the door, hood and roof across all aero levels.
for(const id of [0,1,2])for(let kit=0;kit<4;kit++)for(let wrap=0;wrap<4;wrap++)for(const angle of [.6,2.4,-.6,-2.4]){
 const stack=[],panels=[]
 let color,vertices
 const drawing=new Proxy({
  save(){stack.push(null)},restore(){assert(stack.length);stack.pop()},
  beginPath(){vertices=[]},lineTo(x,y){assert(Number.isFinite(x+y));vertices.push([x,y])},
  clip(){if(vertices.length===4){stack[stack.length-1]=new Set();panels.push(stack.at(-1))}},
  fill(){stack.at(-1)?.add(this.fillStyle);if(this.fillStyle===(id===0?'#ffcd22':id===1?'#46505a':'#d4e6ef'))color=true}
 },{get:(o,k)=>o[k]??noop})
 car(drawing,angle,id,fleet[id].paint,fleet[id].shade,.38,kit,null,0,wrap)
 assert.equal(stack.length,0)
 assert.equal(panels.length,wrap?3:0)
 for(const colors of panels)assert(colors.has([null,'#00ebdd','#ffbd28','#ff36a7'][wrap]))
 if(angle>0)assert(color)
}
assert.equal(NAME,'marathon-drift')
storage.set(legacyPrefix+'compat','42')
assert.equal(saved.get('compat'),42)
saved.set('compat',73)
assert.equal(saved.get('compat'),73)
assert.equal(state,'intro')
for(const t of [0,.5,1,2,3,4]){
 const p=driftPose(t),next=driftPose(t+.01)
 assert(Math.abs(next.rear-p.rear)>Math.abs(next.front-p.front))
 for(const side of [-1,1])assert(tirePoint(t,1,side)[0]<tirePoint(t,0,side)[0])
 driftIntro(context,t)
}
$('ignite').onclick()
assert.equal(state,'title')
assert.equal(nightChance(1),.1)
assert.equal(nightChance(10),.9)
for(let round=2;round<=10;round++)assert(nightChance(round)>nightChance(round-1))
show("circuit")
const schedule=structuredClone(career.conditions)
assert.equal(schedule.length,10)
for(let i=0;i<10;i++){
 career.round=i+1
 assert.deepEqual(stageConditions(),schedule[i])
 assert(weatherOptions.includes(schedule[i].weather))
}
career=saved.get('championship')
assert.deepEqual(career.conditions,schedule)
console.log('Championship forecast, increasing night odds and save restoration passed')
for(let vehicle=0;vehicle<3;vehicle++){
career=freshCareer()
show('title')
_pressed.add('Space');frame()
assert.equal(state,'circuit')
choose(0)
for(let i=0;i<vehicle;i++){_pressed.add('ArrowRight');frame()}
assert.equal(selected,vehicle)
_pressed.add('Enter');frame()
assert.equal(state,'playing')
assert.deepEqual({weather,night},stageConditions())
assert.equal($('forecast').textContent,'3 LAPS · '+forecast())
_held.clear()
_held.set('w','w')
function step(){update(STEP)}
assert.equal(playerWheels.front,0)
assert.equal(playerWheels.steer,0)
for(let i=0;i<540;i++)step()
assert(playerWheels.front<0&&playerWheels.front===playerWheels.rear)
assert(bots.every(b=>b.wheels.front<0))
const beforeSlide=playerWheels.rear
assert(v>200)
_held.set('d','d');_held.set('Space','Space')
for(let i=0;i<45;i++)step()
assert(playerWheels.steer>.5)
assert.equal(playerWheels.rear,beforeSlide)
assert(playerWheels.front<beforeSlide)
assert(combo>0)
assert(slide>0)
_held.clear()
for(let i=0;i<70;i++)step()
assert(score>0)
assert.equal(slide,0)
assert(Math.abs(playerWheels.steer)<.001)
draw()
startRound()
_held.set('w','w')
for(let i=0;i<18000&&state==='playing';i++){
 const p=at(progress+30),delta=atan2(p.y-y,p.x-x)-a
 _held.delete('turn')
 if(Math.abs(sin(delta))>.04)_held.set('turn',sin(delta)>0?'d':'a')
 step()
}
console.log(state,progress,N,clock,place)
assert(progress>=3*N)
assert(['won','over'].includes(state))
draw();startRound();assert.equal(score,0);assert.equal(count,3)
}
career=freshCareer();startRound()
_held.clear()
count=0
step()
assert.equal(playerWheels.front,0)
_held.set('s','s')
step()
assert(playerWheels.front>0&&playerWheels.rear===playerWheels.front)
_held.clear()
startRound()
const box={x:0,y:0,a:0,id:0}
assert(contact(box,{...box,x:56}))
assert.equal(contact(box,{...box,y:25}),null)
assert(contact(box,{...box,a:PI/2,y:39}))
assert.equal(contact(box,{...box,a:PI/2,y:43}),null)
impact(20,1,0)
assert.equal(damage,0)
function headOn(){
 const b=bots[0]
 b.touching=false;b.cooldown=0
 const p=at(b.p,b.lane)
 progress=b.p+12
 x=p.x+50*cos(p.a);y=p.y+50*sin(p.a)
 a=heading=p.a+PI;v=480;count=0
 update(STEP)
}
headOn()
assert.equal(damage,42)
assert(sparks.length>0)
draw()
update(STEP)
assert.equal(damage,42)
recover()
assert.equal(damage,42)
headOn()
assert.equal(damage,84)
draw()
const oldBest=best
score=999999
headOn()
assert.equal(damage,100)
assert.equal(state,'over')
assert.equal(v,0)
assert.equal(best,oldBest)
assert.equal($('over-title').textContent,'BREAKDOWN')
assert.match($('over-detail').textContent,/forfeited/)
startRound();assert.equal(state,"over")
show("garage");buy(3)
startRound()
assert.equal(damage,0)
assert.equal(sparks.length,0)
const center=at(progress)
a=heading=center.a+PI/2
x=center.x+148*cos(a);y=center.y+148*sin(a)
v=330
collisions(STEP)
assert(damage>0)
console.log('Contact, damage, breakdown, restart and wall checks passed')
career=freshCareer();choose(0)
for(let round=1;round<=9;round++){
 show('garage')
 startRound()
 damage=30;place=2
 endRound(false,{})
 show('garage');buy(3)
 assert.equal(current().damage,0)
 for(let path=0;path<2;path++)buy(path)
}
assert.equal(career.round,10)
assert.deepEqual(current().levels,[3,3,0])
assert.equal(career.cash,120)
assert.deepEqual(saved.get("championship",null),career)
buy(0);buy(2)
assert.equal(career.cash,120)
assert.deepEqual(saved.get("championship",null),career)
assert(tuning().speed>fleet[0].speed)
choose(1);assert.deepEqual(current().levels,[0,0,0])
choose(0);career.cash=4800
const before=tuning()
for(let i=0;i<3;i++)buy(2)
assert.deepEqual(tuning(),{...before,drift:1.75})
startRound();place=2;endRound(false,{})
assert(!career.champion);assert.equal(career.round,10)
for(const rank of [3,4]){
 startRound();place=rank;endRound(false)
 assert(!career.champion)
 assert.equal($('nextRace').textContent,'Retry race')
}
career=freshCareer()
career.round=9
startRound()
const stageForecast=forecast()
place=4;endRound(false)
assert.equal(saved.get('championship',null).round,9)
assert.equal($('nextRace').textContent,'Retry race')
assert.match($('payout').textContent,/Top 3 required/)
$('nextRace').onclick()
assert.equal(track,9)
assert.equal(forecast(),stageForecast)
place=3;endRound(false)
assert.equal(career.round,10)
assert.equal($('nextRace').textContent,'Next race')
$('nextRace').onclick()
place=1;endRound(true)
assert(career.champion)
assert.equal(state,'finale')
console.log('Economy, upgrades, repairs and title eligibility passed')
career=freshCareer()
for(const model of fleet)for(let engine=0;engine<=3;engine++){
 const speed=model.speed+25*engine
 for(let driver=0;driver<3;driver++){
  for(let stage=2;stage<=10;stage++){
   assert(cpuTopSpeed(stage,driver,speed)>cpuTopSpeed(stage-1,driver,speed))
  }
  assert(Math.abs(cpuTopSpeed(10,driver,speed)-speed*1.1)<1e-8)
 }
}
const courses=new Set()
for(let round=1;round<=10;round++){
 show('garage');buy(3)
 for(let path=0;path<2;path++)buy(path)
 startRound()
 assert.equal(track,round)
 courses.add(N)
 const peaks=[0,0,0]
 const driftSteps=[0,0,0],gripSteps=[0,0,0]
 assert(bots.every(b=>b.kit>=1&&b.kit<=3))
 assert(bots[0].kit>=bots[1].kit&&bots[1].kit>=bots[2].kit)
 if(round===10)assert(bots.every(b=>b.kit===3))
 assert(route.some(p=>p.line>40)&&route.some(p=>p.line< -40))
 assert.equal(mini.path.length,N)
 for(let i=0;i<N;i++){
  const p=route[i],m=mini.path[i]
  assert(Math.abs(m.sx-(p.x-p.y)/Math.sqrt(2))<1e-8)
  assert(Math.abs(m.sy-(p.x+p.y)/Math.sqrt(6))<1e-8)
 }
 const markers=[]
 const capture=new Proxy({arc:(x,y)=>markers.push([x,y])},{get:(o,k)=>o[k]??noop})
 const bot=at(80,48),ghostCar=at(173,-34)
 drawMinimap(capture,390,844,true,[{...bot,paint:'red'},{...ghostCar,ghost:true}])
 for(const [i,p] of [bot,ghostCar,{x,y}].entries()){
  const m=markers[i]
  assert(Math.abs(m[0]-(p.x-p.y)/Math.sqrt(2))<1e-8)
  assert(Math.abs(m[1]-(p.x+p.y)/Math.sqrt(6))<1e-8)
 }
 _held.clear();_held.set('w','w')
 for(let i=0;i<18000&&state==='playing';i++){
  const p=at(progress+30),delta=atan2(p.y-y,p.x-x)-a
  _held.delete('turn')
  if(Math.abs(sin(delta))>.04)_held.set('turn',sin(delta)>0?'d':'a')
  update(STEP)
  for(const [id,b] of bots.entries()){
   peaks[id]=Math.max(peaks[id],b.speed)
   assert(b.speed<=b.topSpeed+1e-8)
   if(Math.abs(b.slip)>.19)driftSteps[id]++
   if(Math.abs(b.slip)<.02)gripSteps[id]++
   assert(Math.abs(b.lane)<=85)
  }
 }
 assert(driftSteps.every(n=>n>0)&&gripSteps.every(n=>n>0))
 console.log(track,place,damage,tune.speed,peaks)
 if(round===10)assert(peaks.every(peak=>Math.abs(peak-tune.speed*1.1)<1e-8))
 assert(progress>=3*N)
 assert.equal(career.champion,round===10)
}
assert.equal(courses.size,10)
assert.equal(state,'finale')
draw();$('podium').onclick()
assert.equal(state,'won')
assert.equal($('over-title').textContent,'MARATHON DRIFT')
career=freshCareer()
show('title')
$('openGarage').onclick()
assert.equal(state,'garage')
_pressed.add('Space');frame()
assert.equal(state,'garage')
$('back').onclick()
assert.equal(state,'title')
$('openCircuit').onclick()
assert.equal(state,'circuit')
assert.equal($('locationName').textContent,circuits[0])
const briefingWeather=$('forecast').textContent
$('circuitGarage').onclick()
assert.equal(state,'garage')
$('back').onclick()
assert.equal(state,'circuit')
assert.equal($('forecast').textContent,briefingWeather)
$('race').onclick()
damage=25;place=1
endRound(true,{})
assert.equal($('nextRace').textContent,'Next race')
$('pit').onclick()
$('repair').onclick()
assert.equal(current().damage,0)
$('upgrade0').onclick()
assert.equal(current().levels[0],1)
assert.equal(career.cash,200)
assert.match($('receipt').textContent,/Paid/)
$('back').onclick()
assert.equal(state,'won')
assert.match($('balance').textContent,/200 available/)
$('nextRace').onclick()
assert.equal(track,2)
assert.equal(state,'playing')
damage=100;endRound(false,{})
assert($('nextRace').disabled)
career.cash=5000 // Every package is affordable even after paying for repairs.
$('pit').onclick()
const brokenCar=selected, beforeRepair=JSON.stringify(career)
assert(!$('repair').disabled)
for(let i=0;i<3;i++){
 assert($('upgrade'+i).disabled)
 $('upgrade'+i).onclick()
 _pressed.add('Digit'+(i+1));frame()
 assert.equal(JSON.stringify(career),beforeRepair)
}
choose((brokenCar+1)%3)
assert(!$('upgrade0').disabled)
choose(brokenCar)
assert($('upgrade0').disabled)
$('repair').onclick()
assert.equal(career.cash,4600)
for(let i=0;i<3;i++)assert(!$('upgrade'+i).disabled)
_pressed.add('Digit2');frame()
assert.equal(current().levels[1],1)
assert.equal(career.cash,3750)
$('back').onclick()
assert.equal(state,'over')
assert.equal($('nextRace').textContent,'Retry race')
$('mainMenu').onclick()
assert.equal(state,'title')
show('garage');const original=JSON.stringify(career)
for(let i=0;i<3;i++){
 choose(i)
 for(const level of [1,2,3,null]){
  $("preview").onclick();assert.equal(preview,level);draw()
 }
}
assert.equal(JSON.stringify(career),original)
console.log('Between-race menu and purchases passed')
touchMode.matches=true
_held.clear()
show('circuit')
$('race').onclick()
assert(!$('touch').hidden)
function zoomBlocked(type,touches=1,tool=false){
 let blocked=false
 preventRaceZoom({type,cancelable:true,touches:{length:touches},target:{closest:()=>tool},preventDefault(){blocked=true}})
 return blocked
}
assert(zoomBlocked('gesturestart')&&zoomBlocked('gesturechange'))
assert(zoomBlocked('touchstart')&&zoomBlocked('touchmove',2))
assert(!zoomBlocked('touchstart',1,true)&&!zoomBlocked('touchmove'))
const finger=(pointerId,clientX=0,clientY=0)=>({pointerId,clientX,clientY,preventDefault:noop})
for(const key of ['steer','drift','gas','brake']){
 $(key).setPointerCapture=noop
 $(key).hasPointerCapture=()=>true
}
$('steer').getBoundingClientRect=()=>({left:0,top:0,width:150,height:150})
assert($('gas').hidden)
for(const mode of [false,true]){
 assert.equal(digital,mode)
 for(const gas of [false,true])for(const brake of [false,true]){
  if($('gas').hidden===gas)$('gasButton').onclick()
  if($('brake').hidden===brake)$('brakeButton').onclick()
  moveStick(40,-50,50)
  assert(isHeld('right')&&isHeld('up')===!gas)
  moveStick(-40,50,50)
  assert(isHeld('left')&&isHeld('down')===!brake)
  assert.equal(brakeLightsOn(80),!brake)
 }
 moveStick(0,0,50)
 $('gasButton').onclick()
 $('brakeButton').onclick()
 $('steering').onclick()
}
$('gasButton').onclick()
assert(!$('gas').hidden)
$('gas').onpointerdown(finger(8))
$('steer').onpointerdown(finger(9,100,20))
assert.equal(strength('up'),1)
assert(strength('right')>0&&strength('right')<1)
$('gas').onpointercancel(finger(8))
assert(!isHeld('up')&&isHeld('right'))
$('steer').onpointerup(finger(9))
$('steering').onclick()
$('brakeButton').onclick()
assert(!$('brake').hidden&&!$('gas').hidden&&saved.get('dpad'))
$('steer').onpointerdown(finger(10,110,40))
assert.equal(strength('right'),1)
assert.equal(strength('up'),0)
$('steer').onpointermove(finger(10,20,125))
assert.equal(strength('down'),0)
$('brake').onpointerdown(finger(11))
assert(brakeLightsOn(80)&&!brakeLightsOn(0)&&!brakeLightsOn(-30))
for(const braking of [false,true]){
 let lights=0
 const view=Object.create(context)
 view.fill=function(){if(this.fillStyle==='#fff1cc')lights++}
 car(view,-PI/2,0,'white','gray',.5,0,null,0,0,braking)
 assert.equal(lights,braking?2:0)
}
$('drift').onpointerdown(finger(12))
assert(isHeld('left')&&!isHeld('up')&&isHeld('down')&&isHeld('action'))
releaseTouches()
assert(!isHeld('left')&&!isHeld('down')&&!isHeld('action'))
assert(!brakeLightsOn(80))
$('gasButton').onclick()
assert($('gas').hidden&&!$('brake').hidden)
$('brakeButton').onclick()
$('steering').onclick()
$('drift').onpointerdown(finger(2))
assert(isHeld('action')&&!isHeld('up'))
$('steer').onpointerdown(finger(1,75,22))
assert(isHeld('up')&&!isHeld('left'))
assert.equal(strength('up'),1)
$('steer').onpointermove(finger(1,78,73))
assert(!isHeld('up')&&!isHeld('right'))
$('steer').onpointermove(finger(1,100,50))
assert(strength('right')>.4&&strength('right')<.5)
assert.equal(strength('up'),strength('right'))
$('steer').onpointerdown(finger(3,0,75))
$('steer').onpointerup(finger(3))
assert(isHeld('right')&&isHeld('action'))
$('steer').onpointermove(finger(1,24,22))
assert(isHeld('up')&&isHeld('left')&&isHeld('action'))
update(STEP);assert(playerWheels.steer<0)
$('steer').onpointermove(finger(1,130,75))
assert(isHeld('right')&&!isHeld('up')&&!isHeld('left'))
$('steer').onpointermove(finger(1,75,130))
assert(isHeld('down')&&!isHeld('right'))
$('steer').onpointercancel(finger(1))
assert(!isHeld('down')&&isHeld('action'))
assert.equal($('stick').style.transform,'translate(0px,0px)')
$('drift').onlostpointercapture(finger(2))
assert.equal(_held.size,0)
$('recover').onclick()
assert(_stepPressed.has('r'))
$('steer').onpointerdown(finger(4,75,25))
$('pause').onclick()
assert.equal(state,'paused')
assert($('touch').hidden&&!isHeld('up'))
assert(!zoomBlocked('gesturestart')&&!zoomBlocked('touchstart')&&!zoomBlocked('touchmove',2))
$('resume').onclick()
assert.equal(state,'playing')
for(const percent of [100,120,150]){
 assert.equal($('zoomValue').textContent,percent===100?'Default':percent+'%')
 assert.equal(saved.get('cameraZoom',100),percent)
 for(const [width,height] of [[390,844],[844,390],[320,568],[568,320],[430,932],[932,430]]){
  const desktop=raceCamera(width,height,false,640)
  const camera=raceCamera(width,height,true,640)
  assert.equal(desktop.zoom,Math.max(.52,Math.min(width/760,height/540))*(percent/100))
  assert(camera.zoom>=desktop.zoom*1.39)
  assert.equal(raceCamera(width,height,true,0).lead,0)
  assert(raceCamera(width,height,true,-148).lead<0)
  const pad=3*Math.max(43,Math.min(width*.16,height*.19,80))
  const reach=camera.lead*camera.zoom
  assert(width/2-reach>40*camera.zoom)
  if(width>height)assert(width/2-reach>=pad+10+39*camera.zoom)
  else assert(camera.centerY+reach*tilt+40*camera.zoom<height-pad-12)
  canvas.width=width;canvas.height=height;draw()
 }
 $('cameraZoom').onclick()
}
assert.equal(saved.get('cameraZoom'),100)
suspend()
assert.equal(state,'paused')
console.log('Multitouch, cancellation, recovery and pause checks passed')
show('title')
// Only a fresh press in the last quarter second qualifies.
function launchTest(remaining,input,release=false){
 _held.clear()
 startRound()
 while(count>remaining+1e-9)update(STEP)
 if(input==='touch')$('steer').onpointerdown(finger(7,75,22))
 else _held.set('gas',input)
 update(STEP)
 if(release)_held.clear()
 while(count>0)update(STEP)
 for(let i=0;i<30;i++)update(STEP)
 return v
}
const savedSchedule=structuredClone(career.conditions)
$('timeMode').onclick()
$('nightToggle').onclick()
assert(trialConditions.night&&saved.get('night',false))
$('weather').blur=noop
for(const condition of ['rain','snow','clear']){
 $('weather').value=condition
 $('weather').onchange()
 assert.equal(saved.get('weather'),condition)
 launchTest(3,'w')
 assert.equal(mapWeather,condition)
 assert(night)
 draw()
}
const ordinary=launchTest(3,'w')
assert(!perfectLaunch&&!smoke.length)
draw()
const beamEdges=[]
const lightProbe={globalAlpha:.25,createLinearGradient:context.createLinearGradient,
 beginPath:noop,moveTo:noop,lineTo:(x,y)=>beamEdges.push([x,y]),closePath:noop,fill:noop}
projectBeam(lightProbe)
assert(beamEdges.some(([x,y])=>x===480&&y>100))
assert(beamEdges.some(([x,y])=>x===480&&y< -100))
assert.equal(lightProbe.globalAlpha,.25)
assert.equal(darkness.width,canvas.width)
$('nightToggle').onclick()
assert(!trialConditions.night&&!saved.get('night',true))
show('title')
assert.deepEqual(career.conditions,savedSchedule)
assert.equal(launchTest(.25+STEP,'ArrowUp'),ordinary)
assert(!perfectLaunch)
launchTest(.15,'w',true)
assert(!perfectLaunch)
assert(launchTest(.25,'w')>ordinary*1.5)
assert(perfectLaunch&&smoke.length)
const labels=[]
context.fillText=label=>labels.push(label)
draw()
assert(labels.includes('Perfect Launch!'))
context.fillText=noop
for(let i=0;i<130;i++)update(STEP)
const priorSpeed=v
update(STEP)
assert(Math.abs(v-(priorSpeed+tune.power*STEP)*Math.exp(-STEP*.46))<1e-6)
assert(launchTest(.1,'touch')>ordinary*1.5)
assert(perfectLaunch&&smoke.length)
show('title')
console.log('Perfect launch timing, smoke, message, touch and boost expiry passed')
career.rims=[5]
current().rim=5
current().levels=[3,3,3]
const campaign=JSON.stringify(career)
$('timeMode').onclick()
assert.equal(state,'trials')
assert.equal($('trialStyle').textContent,'GT Attack aero · Crown wheels')
assert.equal(ghost,null)
$('runTrial').onclick()
assert.equal(bots.length,0)
assert.equal(tune.speed,fleet[selected].speed)
assert.equal(tune.grip,fleet[selected].grip)
assert.equal(tune.drift,1)
const renderCar=car
let appearance
car=(...args)=>{appearance=[args[6],args[8]]}
draw()
car=renderCar
assert.deepEqual(appearance,[3,5])
_held.set('w','w')
for(let i=0;i<8000&&state==='playing';i++){
 if(i===600){
  // A restored map starts blank in the middle of a timed lap.
  assert(ticks>0)
  const snapshot=()=>JSON.stringify([x,y,v,progress,ticks,replay,_seed])
  const before=snapshot(),stroke=context.stroke
  let road=false
  context.stroke=()=>{if(context.lineWidth===232&&context.strokeStyle==='#292e42')road=true}
  try{map.oncontextrestored()}finally{context.stroke=stroke}
  assert(road)
  assert.equal(snapshot(),before)
 }
 const p=at(progress+30),delta=atan2(p.y-y,p.x-x)-a
 _held.delete('turn')
 if(Math.abs(sin(delta))>.04)_held.set('turn',sin(delta)>0?'d':'a')
 update(STEP)
}
assert.equal(state,'timed')
assert(progress>=N)
assert(ghost)
const pb=ghost.ticks
setupTrial(1);assert.equal(ghost,null)
setupTrial(-1);assert.equal(ghost.ticks,pb)
assert(Number.isFinite(ghostAt(57).x))
assert.equal(ghostAt(57).kit,3)
assert.equal(ghostAt(57).rim,5)
delete ghost.kit
delete ghost.rim
assert.equal(ghostAt(57).kit,0)
assert.equal(ghostAt(57).rim,0)
setupTrial()
assert.equal(ghostAt(pb+1),null)
startRound();draw()
count=0
for(let i=0;i<60;i++)update(STEP)
assert(ghostWheels.front<0)
draw()
ticks=pb+50;finishTrial()
assert.equal(ghost.ticks,pb)
startRound()
ticks=pb-30;replay=ghost.samples.slice(0,3*(1+Math.floor(ticks/6)))
finishTrial()
assert.equal(ghost.ticks,pb-30)
setupTrial();assert.equal(ghost.ticks,pb-30)
$('exitTrial').onclick()
assert.equal(JSON.stringify(career),campaign)
assert(!trial)
console.log('Time trial, track records, ghost playback and career isolation passed')
const music=renderIntro(24000)
assert.equal(music.length,16*24000)
assert(music.every(sample=>Number.isFinite(sample)&&Math.abs(sample)<1))
for(let second=0;second<16;second++){
 assert(music.subarray(second*24000,(second+1)*24000).some(s=>Math.abs(s)>.1))
}
assert.equal(Math.abs(music[0]),0)
assert.equal(Math.abs(music.at(-1)),0)
assert(ignitionPCM.every(n=>Number.isFinite(n)&&Math.abs(n)<1))
assert(ignitionPCM.slice(0,1200).some(n=>Math.abs(n)>.1))
const stops=[],starts=[]
_audio={state:'running',currentTime:1,destination:{},createBuffer:(_,len)=>({getChannelData:()=>new Float32Array(len)}),
 createBufferSource:()=>({connect:level=>level,disconnect:noop,start(){starts.push(this)},stop:t=>stops.push(t)}),
 createGain:()=>({gain:{setTargetAtTime:noop},connect:noop,disconnect:noop})}
show('intro')
assert(themeWanted&&!theme)
themeBuffer=music
playTheme()
assert(theme.source.loop)
toggleSound()
assert(!theme&&_muted&&stops.length===1)
toggleSound()
assert(theme&&!_muted)
ignite()
assert.equal(state,'title')
assert(!theme&&!themeWanted)
assert.equal(stops.at(-1),1.8)
assert.equal(starts.at(-1),roar)
assert(!roar.loop)
const total=starts.length
ignite();syncIntro()
assert.equal(starts.length,total)
show('playing')
assert.equal(stops.length,3)
_audio.state='suspended'
show('intro')
assert.equal($('introAudio').textContent,'Enable sound')
assert(!theme)
_audio.state='running'
syncIntro()
assert(theme.source.loop)
suspend()
assert(!theme)
themeBuffer=null
syncIntro();ignite()
themeBuffer=music
playTheme()
assert(!theme&&!themeWanted)
console.log('Intro loop, ignition crossfade, mute, blocked autoplay and early start passed')
const engines=[0,1,2,3].map(id=>roadLoop(id,24000))
for(const data of engines){
 assert(data.every(sample=>Number.isFinite(sample)&&Math.abs(sample)<1.5))
 // The seam should continue the waveform slope across consecutive samples.
 assert(Math.abs((data[0]-data.at(-1))-(data[1]-data[0]))<.02)
}
assert.notDeepEqual(engines[0],engines[1])
assert.notDeepEqual(engines[0],engines[2])
gear=0
const idle=driveMix(0,520,false,0,0)
const high=driveMix(124,520,true,0,0)
assert(high.pitch>idle.pitch)
assert(driveMix(128,520,true,0,0).pitch<high.pitch)
assert.equal(gear,1)
assert.equal(high.intensity,0)
assert(driveMix(240,520,true,.9,0).intensity>driveMix(240,520,true,.3,0).intensity)
const bufferSource=_audio.createBufferSource
_audio.createBufferSource=()=>({...bufferSource(),playbackRate:{setTargetAtTime:noop}})
show('playing');roadAudio()
assert(motor.source.loop&&tires.source.loop)
const active=starts.length
roadAudio();assert.equal(starts.length,active)
show('paused');assert(!motor&&!tires)
show('playing');roadAudio()
toggleSound();roadAudio();assert(!motor&&!tires)
toggleSound();roadAudio();assert(motor&&tires)
show('timed');assert(!motor&&!tires)
show('title')
career=freshCareer()
career.round=10
career.champion=true
_muted=true
const previous={...stats}
startRound()
damage=0;place=1
endRound(true,{})
assert.equal(state,'finale')
assert(!theme)
$('finaleAudio').onclick()
assert(theme.source.loop)
draw()
$('podium').onclick()
assert(!theme&&!themeWanted)
show('finale')
assert(theme.source.loop)
$('podium').onclick()
_muted=true
assert.equal(stats.titles,previous.titles+1)
assert.equal(stats.races,previous.races+1)
assert.equal(stats.finishes,previous.finishes+1)
assert.deepEqual(saved.get('stats-v1'),stats)
$('openStats').onclick()
assert.equal(state,'stats')
assert.equal($('laps').innerHTML.split('<tr>').length,11)
$('closeStats').onclick()
assert.equal(state,'title')
console.log('Player engine, shifting, tire slip and audio cleanup passed')
career=freshCareer()
choose(0)
show('garage')
$('openWheels').onclick()
assert.equal(state,'wheels')
const originalTune=tuning()
$('rim5').onclick()
draw()
$('fitWheel').onclick()
assert.equal(equipped(0),0)
assert.equal(career.cash,0)
career.cash=7000
for(let i=1;i<=5;i++){
 assert(rims[i].price>rims[i-1].price)
 const balance=career.cash
 $('rim'+i).onclick()
 assert.equal(equipped(0),i-1)
 $('fitWheel').onclick()
 $('fitWheel').onclick()
 assert.equal(career.cash,balance-rims[i].price)
 assert.equal(equipped(0),i)
 assert.deepEqual(tuning(),originalTune)
}
career=saved.get('championship')
assert.equal(equipped(0),5)
const remaining=career.cash
$('wheelBack').onclick()
choose(1)
$('openWheels').onclick()
assert.equal(equipped(1),0)
$('rim3').onclick()
$('fitWheel').onclick()
assert.equal(equipped(1),3)
assert.equal(equipped(0),5)
$('rim0').onclick()
$('fitWheel').onclick()
assert.equal(equipped(1),0)
assert.equal(career.cash,remaining)
console.log('Wheel previews, prices, ownership, persistence and cosmetic tuning checks passed')
$('wheelBack').onclick()
choose(0)
const paintTune=tuning()
career.cash=0
$('openPaint').onclick()
assert.equal(paints.length,12)
for(let i=0;i<paints.length;i++){
 $('chip'+i).onclick()
 $('applyFinish').onclick()
 assert.equal(bodywork().paint,paints[i][1])
}
$('chip2').onclick()
$('wrap3').onclick()
$('applyFinish').onclick()
assert.deepEqual(fittedFinish(),{color:11,wrap:0})
$('paintBack').onclick()
career.cash=5000
$('openPaint').onclick()
for(let i=1;i<liveries.length;i++){
 const balance=career.cash
 $('wrap'+i).onclick()
 draw()
 $('applyFinish').onclick()
 $('applyFinish').onclick()
 assert.equal(career.cash,balance-liveries[i][1])
 assert.equal(fittedFinish().wrap,i)
 assert.deepEqual(tuning(),paintTune)
}
career=saved.get('championship')
assert.deepEqual(fittedFinish(),{color:11,wrap:3})
$('paintBack').onclick()
choose(1)
assert.deepEqual(fittedFinish(),{color:4,wrap:0})
$('openPaint').onclick()
const paintBalance=career.cash
$('wrap2').onclick()
$('applyFinish').onclick()
assert.equal(career.cash,paintBalance)
assert.equal(fittedFinish().wrap,2)
console.log('Free paint, livery purchases, persistence and shared unlocks passed')
show('title')
const beforeGym=JSON.stringify(career),beforeGymStats=JSON.stringify(stats)
$('gymMode').onclick()
assert.equal(state,'gymMenu')
$('gymStart').onclick()
assert.equal(gates.length,20)
draw()
assert.equal($('speed').textContent,formatSpeed(v))
// Simulate losing the cached pavement during the first purple bend.
{
 const cone=cones[0]
 gateIndex=1;heldDrift=.35;cone.down=true;cone.x+=12
 const before=JSON.stringify([cones,gates,gateIndex,heldDrift,x,y])
 const seed=_seed,stroke=context.stroke
 let bands=0
 context.stroke=()=>{if(context.strokeStyle==='#9f54f459')bands++}
 map.oncontextrestored()
 context.stroke=stroke
 assert.equal(bands,driftZones.length)
 assert.equal(_seed,seed)
 assert.equal(JSON.stringify([cones,gates,gateIndex,heldDrift,x,y]),before)
 resetGym()
}
assert(gates[0].pos*4>1800)
assert(eightRadius<turnRadius)
for(const i of [9,13]){
 assert.equal(gates[i].x,gates[5].x)
 assert.equal(gates[i].y,gates[5].y)
}
assert.equal($('gymHeading').textContent,'GYMKHANA')
for(const [i,p] of route.entries()){
 const loop=driftZones.find(z=>z.direction&&i>=gates[z.entry-1].pos&&i<=gates[z.exit-1].pos)
 const opposite=route[loop?gates[loop.entry-1].pos+gates[loop.exit-1].pos-i:N-1-i]
 assert(Math.abs(p.x+opposite.x-2*gridAxis)<1e-6)
 assert(Math.abs(p.y-opposite.y)<1e-6)
}
for(const cone of cones){
 assert(cones.some(other=>Math.abs(cone.x+other.x-2*gridAxis)<1e-6&&Math.abs(cone.y-other.y)<1e-6))
}
for(let i=0;i<19;i++)assert.equal(gates[i].drift,gates[18-i].drift)
assert.equal(bots.length,0)
assert(!trial&&gym)
draw()
retryGate()
assert.equal(progress,0)
const targetCone=cones[0]
progress=gates[0].pos
x=targetCone.x-12*cos(targetCone.a);y=targetCone.y-12*sin(targetCone.a)
a=heading=targetCone.a;v=360
const impactPose=[x,y,a,v,progress]
gymStep(x-cos(a)*v*STEP,y-sin(a)*v*STEP,STEP)
assert.deepEqual([x,y,a,v,progress],impactPose)
gymStep(x,y,STEP)
assert(targetCone.z>0&&targetCone.pitch>0)
assert(hypot(targetCone.x-targetCone.homeX,targetCone.y-targetCone.homeY)>0)
draw()
for(let i=0;i<480;i++)tumble(targetCone,STEP)
assert(targetCone.rest&&targetCone.z===0)
assert(Math.abs(cos(targetCone.pitch))<.02)
assert.equal(coneHits,1)
assert.equal(adjustedTime(),clock+2)
assert.equal(gateIndex,0)
function crossGymGate(i,drifting){
 const g=gates[i]
 x=g.x+cos(g.a);y=g.y+sin(g.a)
 slide=drifting?1:0
 gymStep(g.x-cos(g.a),g.y-sin(g.a),STEP)
}
crossGymGate(0,false)
assert.equal(gateIndex,1)
const atEntryScore=score
crossGymGate(1,true)
assert.equal(gateIndex,2)
crossGymGate(2,true)
assert.equal(gateIndex,0)
assert.equal(notice,'RETRY FROM GATE 1')
assert.equal(score,atEntryScore)
assert.equal(x,gates[2].x+cos(gates[2].a))
assert.equal(v,360)
x=2700;y=2200
gymStep(x,y,STEP)
assert.equal(x,2700)
assert.equal(y,2200)
assert.equal(gateIndex,0)
progress=0
crossGymGate(0,false)
const zone=activeZone()
function traceArc(start,rate,frames){
 for(let i=0;i<frames;i++){
  const angle=start+i*rate,px=zone.x+turnRadius*cos(angle),py=turnY-turnRadius*sin(angle)
  x=zone.x+turnRadius*cos(angle+rate);y=turnY-turnRadius*sin(angle+rate)
  updateHold(zone,px,py,STEP)
 }
}
slide=1
traceArc(2,-.01,140)
assert.equal(holdProgress(),0)
traceArc(0,.001,140)
assert(holdProgress()<1)
slide=0;traceArc(.2,.01,72)
assert.equal(holdProgress(),0)
slide=1;traceArc(0,.01,40)
const partialHold=holdProgress()
assert(partialHold>0&&partialHold<1)
slide=0;traceArc(.4,.01,48)
assert.equal(holdProgress(),partialHold)
slide=1;traceArc(.88,.01,40)
assert.equal(holdProgress(),1)
crossGymGate(1,true)
crossGymGate(2,false)
assert.equal(gateIndex,3)
for(const loop of driftZones.filter(z=>z.direction)){
 repeatZone(loop)
 for(let i=gateIndex;i<loop.exit;i++)crossGymGate(i,false)
 assert.equal(gateIndex,loop.entry-1)
 crossGymGate(loop.entry-1,false)
 assert.equal(activeZone(),loop)
 assert.equal(holdProgress(),0)
}
assert(gymRating(400,16)>gymRating(200,16))
assert(gymRating(400,16)>gymRating(400,18))
for(const gateCount of [20,13,11,9,12]){
 if(gateCount!==20){
  $('gymNext').onclick()
  assert.equal(gymBest(),null)
 }
 assert.equal(gates.length,gateCount)
 assert([...route,...cones].every(p=>p.x>=32&&p.x<=3168&&p.y>=32&&p.y<=2468))
 for(let id=0;id<3;id++){
  selected=id;startRound();_held.clear()
  assert(cones.every(c=>!c.down&&c.x===c.homeX&&c.y===c.homeY)&&coneHits===0&&gateIndex===0)
  _held.set('w','w')
  for(let i=0;i<4800&&state==='playing';i++){
   const p=at(progress+62),delta=atan2(p.y-y,p.x-x)-a
   _held.delete('turn')
   if(Math.abs(sin(delta))>.04)_held.set('turn',sin(delta)>0?'d':'a')
   if(driftZones.some(z=>progress>=gates[z.entry-1].pos-20&&progress<gates[z.exit-1].pos-8))_held.set('brake','Space')
   else _held.delete('brake')
   update(STEP)
  }
  assert.equal(state,'gymMenu')
  assert.equal(gateIndex,gateCount)
  assert.equal(coneHits,0)
  assert(clock<30&&score>0)
  assert(gymBest().points>=gymRating(score,clock))
  console.log(fleet[id].name,gymCourses[gymIndex].name,'clean time',clock.toFixed(3),'drift',score)
 }
}
$('gymNext').onclick()
assert.equal(gymIndex,0)
const originalBest=gymBest()
assert(originalBest)
$('gymPrev').onclick()
assert.equal($('gymName').textContent,'Twin Peaks')
assert.equal(gates.length,12)
$('gymNext').onclick()
assert.deepEqual(gymBest(),originalBest)
$('gymExit').onclick()
assert(!gym&&!trial)
assert.equal(JSON.stringify(career),beforeGym)
assert.equal(JSON.stringify(stats),beforeGymStats)
`)
