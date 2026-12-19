(()=>{
const card=$('#pass'), stage=$('.stage'), cloth=$('#ribbon'),pin=$('.linkPin')
const {sin,cos,hypot,atan2,PI,min,max,abs}=Math
const limit=(n,a,b)=>max(a,min(n,b))
let W,H,D,em,bh,bw,len,arm,bob,end,chain,base,rest,active=null,last=0,acc=0,view=true,tilt=0,turn=0,spin=0,bend=0,clock=0,mouse=0
const rotor=card.querySelector('.rotor')
let targetFace=0, angle=0, speed=0
function flip(direction){
 targetFace+=direction*180
 const back=!!(targetFace%360)
 card.setAttribute('aria-pressed',String(back))
 card.setAttribute('aria-label',back?'Вернуть фото Ислама':'Перевернуть бейдж и показать QR-код Telegram')
 card.querySelector('.front').setAttribute('aria-hidden',String(back))
 card.querySelector('.back').setAttribute('aria-hidden',String(!back))
 $('.hint b').textContent=back?'Обратно ↔':'Листай ↔'
 if(reduce){angle=targetFace;speed=0}wake()
}
const N=5,step=1/120
const point=(x,y,m)=>({x,y,px:x,py:y,m})
function init(){
 if(W===stage.clientWidth&&H===stage.clientHeight&&bh===card.offsetHeight&&bw===card.offsetWidth&&base===stage.offsetTop)return
 W=stage.clientWidth;H=stage.clientHeight;em=card.offsetWidth/18;bh=card.offsetHeight;bw=card.offsetWidth
 base=stage.offsetTop;let R=stage.getBoundingClientRect()
 rest=parseFloat(getComputedStyle(card).top)
 cloth.style.top=(-base-24)+'px'
 cloth.style.fontSize=pin.style.fontSize=em+'px'
 arm=bh*.5+em*1.48
 len=max(35,rest-arm+base+24)
 cloth.style.height=len+'px'
 let a=reduce?0:innerWidth<=800?-.08:innerWidth<1120?.084:.17
 chain=Array.from({length:N+1},(_,i)=>point(len*i/N*sin(a),-base-24+len*i/N*cos(a),i===0?0:i===N?.95:5))
 end=chain[N];bob=point(end.x+arm*sin(a),end.y+arm*cos(a),.38)
 active=null;acc=0;turn=spin=bend=0
 draw()
}
function constraint(a,b,d,k=1){
 const x=b.x-a.x,y=b.y-a.y,L=hypot(x,y)||.001
 const f=(1-d/L)*k/(a.m+b.m)
 a.x+=x*f*a.m;a.y+=y*f*a.m;b.x-=x*f*b.m;b.y-=y*f*b.m
}
function simulate(dt){
 clock+=dt
 const flipping=active?.mode==='flip'
 const goal=targetFace+(flipping?limit(active.dx/bw*210,-165,165):0)
 speed=(speed+(goal-angle)*(flipping?.095:.028))*(flipping?.53:.76)
 angle+=speed
 if(abs(angle-goal)+abs(speed)<.015){angle=goal;speed=0}
 const gravity=(len+arm)*21
 const wind=reduce||targetFace%360?0:sin(clock*2.05)*(W<450?.045:.062)+sin(clock*3.1)*.008
 for(let i=1;i<=N+1;i++){let q=i>N?bob:chain[i]
 let vx=(q.x-q.px)*(q===bob?.995:.989),vy=(q.y-q.py)*.986
 q.px=q.x;q.py=q.y;q.x+=vx+wind*gravity*dt*dt;q.y+=vy+gravity*dt*dt
 }
 const a=atan2(bob.x-end.x,bob.y-end.y)
 let fx=0,fy=0
 if(active&&!flipping){
 const gripX=bob.x+active.gx*cos(a)+active.gy*sin(a),gripY=bob.y-active.gx*sin(a)+active.gy*cos(a)
 fx=limit(active.x-gripX,-bw*.5,bw*.5)
 fy=limit(active.y-gripY,-bh*.5,bh*.5)
 bob.px+=.18*(bob.x-bob.px);bob.py+=.18*(bob.y-bob.py)
 end.px+=.14*(end.x-end.px);end.py+=.14*(end.y-end.py)
 }
 for(let j=0;j<10;j++){
 if(active&&!flipping){
 let share=limit(-active.gy/arm,0,.92)
 bob.x+=fx*.0084*(1-share);bob.y+=fy*.0084*(1-share)
 end.x+=fx*.0084*share;end.y+=fy*.0084*share
 }
 for(let i=1;i<=N;i++)constraint(chain[i-1],chain[i],len/N,active&&!flipping?.28:.94)
 constraint(end,bob,arm)
 let bound=active?W*.65:W*.56
 if(abs(bob.x)>bound)bob.x=limit(bob.x,-bound,bound)
 }
 let target=targetFace%360&&!active?0:limit((bob.x-bob.px)*35/em+fx*.16+mouse,-37,37)
 spin+=(target-turn)*.035;spin*=.89;turn+=spin
 bend+=((active?limit(-fy*.19,-18,18):0)-bend)*.12
 tilt=-atan2(bob.x-end.x,bob.y-end.y)
}
function draw(){
 const a=-atan2(bob.x-end.x,bob.y-end.y)
 const x=end.x-em*1.48*sin(a),y=end.y+em*1.48*cos(a)-rest
 card.style.transform='translate3d('+x+'px,'+y+'px,0) perspective(1000px) rotateZ('+a+'rad) rotateY('+turn+'deg) rotateX('+bend+'deg)'
 rotor.style.transform='rotateY('+angle+'deg)'

 // A single swivel joins the ribbon to the slot, independent of the printed faces.
 const fall=end.y+base+24
 const slope=-atan2(end.x,fall)
 pin.style.transform='translate3d('+end.x+'px,'+end.y+'px,0) rotate('+a+'rad)'
 pin.firstChild.style.transform='rotate('+(slope-a)+'rad)'
 cloth.style.transform='translateX(-50%) rotate('+(-atan2(end.x,fall))+'rad) scaleY('+(hypot(end.x,fall)+em*.47)/len+')'
}
function pos(e){
 let r=stage.getBoundingClientRect()
 return [e.clientX-r.left-W/2,e.clientY-r.top]
}
card.addEventListener('pointerdown',e=>{
 if(active||e.button!==0)return
 let [x,y]=pos(e),dx=x-bob.x,dy=y-bob.y
 active={id:e.pointerId,x,y,t:e.timeStamp,startTime:e.timeStamp,speed:0,dx:0,dy:0,mode:null,gx:dx*cos(tilt)+dy*sin(tilt),gy:-dx*sin(tilt)+dy*cos(tilt),x0:x,y0:y}
 card.setPointerCapture(e.pointerId);$('.hint').style.opacity=0
})
card.onpointermove=e=>{
 if(active?.id!==e.pointerId)return
 let [x,y]=pos(e)
 active.dx=x-active.x0;active.dy=y-active.y0
 if(!active.mode&&hypot(active.dx,active.dy)>9)
  active.mode=abs(active.dx)>abs(active.dy)*1.6&&e.timeStamp-active.startTime<290?'flip':'drag'
 active.speed=limit((x-active.x)/max(5,e.timeStamp-active.t),-1.6,1.6);active.t=e.timeStamp;active.x=limit(x,-W*.62,W*.62);active.y=limit(y,bh*.25,H+bh*.22)
}
function release(e){
 if(active?.id!==e.pointerId)return
 const {dx,dy,mode,speed:v,t}=active
 if(e.type==='pointerup'){
  if(mode==='flip'){
   if(abs(dx)>bw*.22||(abs(dx)>17&&abs(v)>.42&&e.timeStamp-t<90))flip(Math.sign(dx))
  }else if(!mode&&hypot(dx,dy)<10)flip(1)
  else if(e.timeStamp-t<60)bob.px-=v*bw*.022
 }
 active=null;$('.hint').style.opacity=1
}
for(let event of ['pointerup','pointercancel','lostpointercapture'])card.addEventListener(event,release)
card.onkeydown=e=>{if([' ','Enter','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();if(!e.repeat)flip(e.key==='ArrowLeft'?-1:1)}}
card.onclick=e=>{if(!e.detail&&!e.pointerType)flip(1)}
addEventListener('pointermove',e=>{if(!reduce&&e.pointerType==='mouse')mouse=(e.clientX/innerWidth-.5)*16})
let frame=0
function wake(){
 if(!frame&&view&&!document.hidden)frame=requestAnimationFrame(animate)
}
function animate(t){
 frame=0
 if(!view||document.hidden){last=0;return}
 const elapsed=last?Math.min(.05,Math.max(0,(t-last)/1000)):1/60
 last=t
 acc+=elapsed
 let changed=false
 while(acc+1e-8>=step){simulate(step);acc-=step;changed=true}
 if(changed)draw()
 const steady=abs(bob.x-bob.px)+abs(bob.y-bob.py)+abs(end.x-end.px)+abs(end.y-end.py)<.008
 if(!active&&(reduce||targetFace%360)&&steady&&angle===targetFace&&abs(turn)+abs(bend)<.1){last=0;return}
 wake()
}
card.addEventListener('pointerdown',wake)
card.addEventListener('keydown',wake)
card.addEventListener('click',wake)
document.addEventListener('visibilitychange',()=>{last=0;wake()})
new IntersectionObserver(es=>{view=es[0].isIntersecting;last=0;wake()}).observe(stage)
init();new ResizeObserver(()=>{init();wake()}).observe(stage);document.fonts.ready.then(()=>{init();wake()});wake()
})()
