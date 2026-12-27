const assert=require('node:assert/strict')
const noop=()=>{}, context=new Proxy({},{get:()=>noop})
const elements={}
const document={createElement:()=>({getContext:()=>context}),documentElement:{style:{setProperty:noop}},querySelectorAll:()=>[],getElementById:id=>elements[id]??={setAttribute:noop,classList:{toggle:noop},getContext:()=>context}}
const storage=new Map()
const localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}
const innerWidth=1280, innerHeight=720, location={hash:'#seed=1'}, addEventListener=noop, requestAnimationFrame=noop
const source=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script type="module">')[1].split('</script>')[0]
eval(source+`
for(let vehicle=0;vehicle<3;vehicle++){
career=freshCareer()
show('title')
_pressed.add('Space');frame()
assert.equal(state,'garage')
choose(0)
for(let i=0;i<vehicle;i++){_pressed.add('ArrowRight');frame()}
assert.equal(selected,vehicle)
_pressed.add('Enter');frame()
assert.equal(state,'playing')
_held.clear()
_held.set('w','w')
function step(){update(STEP)}
for(let i=0;i<540;i++)step()
assert(v>200)
_held.set('d','d');_held.set('Space','Space')
for(let i=0;i<45;i++)step()
assert(combo>0)
_held.clear()
for(let i=0;i<70;i++)step()
assert(score>0)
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
console.log('Economy, upgrades, repairs and title eligibility passed')
career=freshCareer()
const courses=new Set()
for(let round=1;round<=10;round++){
 show('garage');buy(3)
 for(let path=0;path<2;path++)buy(path)
 startRound()
 assert.equal(track,round)
 courses.add(N)
 _held.clear();_held.set('w','w')
 for(let i=0;i<18000&&state==='playing';i++){
  const p=at(progress+30),delta=atan2(p.y-y,p.x-x)-a
  _held.delete('turn')
  if(Math.abs(sin(delta))>.04)_held.set('turn',sin(delta)>0?'d':'a')
  update(STEP)
 }
 console.log(track,N,place,damage,career.cash,current().levels)
 assert(progress>=3*N)
 assert.equal(career.champion,round===10)
}
assert.equal(courses.size,10)
assert.equal($('over-title').textContent,'DRIFT KING')
career=freshCareer()
show('title')
$('openGarage').onclick()
assert.equal(state,'garage')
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
$('pit').onclick()
$('repair').onclick()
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
show('garage')
$('race').onclick()
assert(!$('touch').hidden)
const finger=pointerId=>({pointerId,preventDefault:noop})
for(const key of Object.keys(controls)){
 $(key).setPointerCapture=noop
 $(key).hasPointerCapture=()=>true
}
$('gas').onpointerdown(finger(1))
$('left').onpointerdown(finger(2))
assert(isHeld('up')&&isHeld('left'))
document.elementFromPoint=()=>({id:'drift'})
$('gas').onpointermove(finger(1))
assert(isHeld('action')&&isHeld('up')&&isHeld('left'))
document.elementFromPoint=()=>({id:'right'})
$('left').onpointermove(finger(2))
assert(!isHeld('left')&&isHeld('right'))
$('gas').onpointercancel(finger(1))
assert(!isHeld('up')&&!isHeld('action')&&isHeld('right'))
$('left').onlostpointercapture(finger(2))
assert.equal(_held.size,0)
$('brake').onpointerdown(finger(3))
assert(isHeld('down'))
$('brake').onpointerup(finger(3))
assert(!isHeld('down'))
$('recover').onclick()
assert(_stepPressed.has('r'))
$('gas').onpointerdown(finger(4))
$('pause').onclick()
assert.equal(state,'paused')
assert($('touch').hidden&&!isHeld('up'))
$('resume').onclick()
assert.equal(state,'playing')
for(const [width,height] of [[390,844],[844,390],[320,568]]){
 canvas.width=width;canvas.height=height;draw()
}
suspend()
assert.equal(state,'paused')
console.log('Multitouch, cancellation, recovery and pause checks passed')
`)
