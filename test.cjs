const assert=require('node:assert/strict')
const noop=()=>{}, context=new Proxy({},{get:()=>noop})
const elements={}
const document={createElement:()=>({getContext:()=>context}),documentElement:{style:{setProperty:noop}},querySelectorAll:()=>[],getElementById:id=>elements[id]??={setAttribute:noop,classList:{toggle:noop},getContext:()=>context}}
const localStorage={getItem:()=>null,setItem:noop}
const innerWidth=1280, innerHeight=720, location={hash:'#seed=1'}, addEventListener=noop, requestAnimationFrame=noop
const source=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script type="module">')[1].split('</script>')[0]
eval(source+`
for(let vehicle=0;vehicle<3;vehicle++){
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
`)
