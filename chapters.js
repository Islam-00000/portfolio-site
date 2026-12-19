(()=>{
 const clamp=n=>Math.max(0,Math.min(1,n))
 const smooth=n=>{n=clamp(n);return n*n*(3-2*n)}
 const root=document.documentElement
 function makeWeb(host,id){
  const pt=(i,r)=>{
   const a=1.28+.195*i+.014*Math.sin(5*i)
   return [797+r*Math.cos(a),8+r*Math.sin(a)].map(x=>x.toFixed(1)).join(' ')
  }
  let spokes='',arcs=''
  for(let i=0;i<12;i++){
   spokes+='M797 8L'+pt(i,1080)
   if(i<11)for(let r of [45,88,149,226,327,460,639,859]){
    let start=r*(1+Math.sin(i*3)*.035),end=r*(1+Math.sin((i+1)*3)*.035)
    arcs+='M'+pt(i,start)+'Q'+pt(i+.5,r*.88)+' '+pt(i+1,end)
   }
  }
  host.innerHTML='<svg viewBox="0 0 820 800" aria-hidden="true"><defs><radialGradient id="'+id+'" cx=".92" cy=".03" r=".82"><stop stop-color="#ffe4ea" stop-opacity=".85"/><stop offset=".46" stop-color="#ff94a0" stop-opacity=".5"/><stop offset="1" stop-color="#ed2548" stop-opacity="0"/></radialGradient></defs><g stroke="url(#'+id+')"><path d="'+spokes+'"/><path d="'+arcs+'"/></g></svg>'
  return host.querySelector('svg')
 }
 const web=makeWeb($('.city-web'),'threadA'),web2=makeWeb($('.contact-web'),'threadB')
 const hero=$('#home'),intro=$('.intro'),ribbon=$('.sash'),band=$('.sash div'),contact=$('#contact')
 const panels=all('.slot').map((slot,i)=>({slot,card:slot.querySelector('button'),img:slot.querySelector('img'),num:slot.querySelector('.inkNumber'),i}))
 const simpleCards=matchMedia('(max-width:1024px),(any-pointer:coarse),(max-height:610px)')
 simpleCards.addEventListener('change',()=>{
  for(const {card,img,num} of panels){
   card.style.removeProperty('transform')
   card.style.removeProperty('opacity')
   img.style.removeProperty('transform')
   num.style.removeProperty('translate')
  }
  request()
 })
 const entries=['.bio > div:first-child','.portrait','.bio > div:last-child','.showroom','.lab > div:last-child','#work h2','#contact h2','#contact .actions'].map((s,i)=>({el:$(s),i}))
 const lengths=Array.from(web2.querySelectorAll('path')).map(el=>[el,el.getTotalLength()])
 lengths.forEach(([el,d])=>{el.style.strokeDasharray=d})
 const sizes=()=>({w:innerWidth,h:innerHeight})
 let queued=false
 function paint(){
  queued=false
  const {w,h}=sizes()
  const top=scrollY
  const maxY=Math.max(1,root.scrollHeight-h)
  document.body.style.setProperty('--progress',clamp(top/maxY))
  if(reduce)return
  let amount=clamp(top/hero.offsetHeight)
  if(amount<1){
   web.style.transformOrigin='96% 0'
   web.style.transform='rotate('+(-11*amount)+'deg) scale('+(1+amount*.53)+')'
   web.style.opacity=.66+amount*.33
   intro.style.translate='0 '+Math.round(top*.16)+'px'
   intro.style.opacity=1-smooth((amount-.43)/.48)
   hero.style.setProperty('--offset',top*.23+'px')
  }
  let r=ribbon.getBoundingClientRect()
  if(r.bottom>0&&r.top<h)band.style.transform='translate3d('+(-23-clamp(1-r.top/h)*19)+'%,0,0)'
  if(!simpleCards.matches){
  const metrics=panels.map(({slot})=>slot.getBoundingClientRect())
  panels.forEach(({card,img,num,i},j)=>{
   const rect=metrics[j]
   if(rect.bottom<0||rect.top>h+120)return
   const p=smooth((h-rect.top)/(h*.49))
   card.style.setProperty('--sweep',(-125+245*p)+'%')
   const next=metrics[j+1]
   const depth=next&&h>610?smooth((rect.bottom-next.top+80)/(rect.height+60)):0
   const direction=i%2?-1:1
   const glide=clamp((h-rect.top)/(h-.12*h))
   card.style.transform='translate3d(0,'+((1-p)*55)+'px,0) rotateX('+((1-p)*9)+'deg) rotateZ('+direction*((1-p)*2.8)+'deg) scale('+(1-(1-p)*.08-depth*.052)+')'
   card.style.opacity=1-depth*.17
   img.style.transform='translateY('+((1-glide)*21)+'%) rotate('+(direction*(1-glide)*-20)+'deg)'
   num.style.translate=direction*(1-glide)*-17+'% 0'
  })
  }
  let end=contact.getBoundingClientRect()
  const fill=clamp((h-end.top)/Math.min(end.height,h*.8))
  for(let [el,d] of lengths)el.style.strokeDashoffset=d*(1-fill)
 }
 function request(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request)
 addEventListener('pageshow',request)
 document.fonts.ready.then(request)
 new ResizeObserver(request).observe(document.body)
 paint()
})()
