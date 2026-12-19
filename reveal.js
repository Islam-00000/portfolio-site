;(()=>{
const one=s=>document.querySelector(s), demo=one('#pick'),result=one('#result')
let light=false;try{light=localStorage.getItem('light-mode')==='true'}catch{}
const motion=()=>!light&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!one('.lite')
if(demo){
 if(light)document.documentElement.classList.add('lite')
 const kind=document.body.className
 function decorate(){
 const host=kind==='bereg'?result:one('#list')
 if(kind==='cut')return
 const grid=document.createElement('div')
 grid.className='tiles'
 const rows=Array.from(host.querySelectorAll(':scope > .row')).slice(0,kind==='bereg'?6:3)
 if(!rows.length)return
 host.prepend(grid)
 rows.forEach((r,i)=>{
 const tile=document.createElement('span')
 tile.className='tile'
 tile.style.backgroundPosition=(i%3*50)+'% '+({line:0,olio:50,bereg:100}[kind])+'%'
 r.prepend(tile);grid.append(r)
 })
 }
 decorate()
 if(kind==='bereg')one('#list').addEventListener('input',decorate)
 const time=one('[aria-label="Время"]')
 if(time){
 const slots=document.createElement('div')
 slots.className='slots'
 time.hidden=true;time.after(slots)
 for(const opt of time.options){
 const b=document.createElement('button')
 b.textContent=opt.value;b.setAttribute('aria-pressed',opt.selected)
 b.onclick=()=>{time.value=opt.value;time.dispatchEvent(new Event('input',{bubbles:true}));for(const el of slots.children)el.setAttribute('aria-pressed',el===b)}
 slots.append(b)
 }
 }
 const link=one('footer a')
 link.className='cta'
 link.textContent='Обсудить похожий сайт ↗'
 new MutationObserver(()=>{if(motion()&&result.textContent)result.animate([{opacity:.55,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:260})}).observe(result,{childList:true})
 document.addEventListener('click',e=>{if(e.target.matches('[data-add]')){
 const b=e.target;b.textContent='Добавлено ✓';clearTimeout(b.timer);b.timer=setTimeout(()=>b.textContent='Добавить +',1200)
 }})
}
const observer=new IntersectionObserver(entries=>{
 let delay=0
 for(const e of entries)if(e.isIntersecting){
 observer.unobserve(e.target)
 if(motion())e.target.animate([{opacity:.32,translate:'0 17px'},{opacity:1,translate:'0 0'}],{duration:450,delay:delay++*48,easing:'cubic-bezier(.2,.8,.25,1)',fill:'backwards'})
 }
},{rootMargin:'0px 0px 25px'})
document.querySelectorAll(demo?'main>*,.tiles .row,#pick h2,footer a':'.steps li,.guide,#examples .caption,.caseAsk,#contact h2').forEach(el=>observer.observe(el))
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open&&motion())for(const el of d.children)if(el.tagName!=='SUMMARY')el.animate([{opacity:.2,translate:'0 -5px'},{opacity:1,translate:'0 0'}],{duration:230})}))
})()
