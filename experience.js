(()=>{
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const idx=['line','olio','bereg','cut'].indexOf(mode)
const chapters=[
['DROP 01 / LOOKBOOK','В движении',['Бомбер • графит','Брюки карго','Футболка oversize'],['Матовая ткань, свободное плечо и плотная резинка по низу.','Объёмные карманы и регулируемая ширина штанины.','Плотный хлопок, широкий рукав и удлинённый силуэт.']],
['La nostra casa','Вечер в Olio',['У окна','Своя паста','У бара'],['Тихий столик на двоих в свете свечей.','Раскатываем тесто вручную и лепим равиоли перед подачей.','Высокие стулья и открытая стойка для одного или двух гостей.']],
['01 / Архитектура','Дом у воды',['Закрытый сад','Террасы','Лобби'],['Двор без машин с тенистыми дорожками и местами для отдыха.','Открытые гостиные с видом на закат над рекой.','Камень, тёплое дерево и высокие окна в два этажа.']],
['01 / STYLE BOOK','Выбери образ',['Фейд','Борода','Текстура'],['Плавный переход от коротких висков к объёму сверху.','Оформление контура, длины и горячий компресс.','Стрижка ножницами с естественным движением прядей.']]
][idx]
const [tag,title,names,copy]=chapters
const image=i=>'<span class="scene" style="background-position:'+i*50+'% '+idx*100/3+'%"></span>'
$('#story').innerHTML='<small>'+tag+'</small><h2>'+title+'</h2><div class="stories">'+names.map((n,i)=>'<button data-story="'+i+'">'+image(i)+'<b>'+n+' ↗</b><span>'+copy[i]+'</span></button>').join('')+'</div>'
const faq=[
[['Как выбрать размер?','S — обхват груди 88–94 см, M — 94–100 см, L — 100–106 см. Для брюк ориентируйтесь на талию 72–78, 78–84 и 84–90 см соответственно.'],['Как ухаживать за вещами?','Стирайте наизнанку при 30 °C с похожими цветами. Сушите на воздухе.']],
[['Когда открыта кухня?','В этом демо доступны вечерние сеансы в 18:00, 19:30 и 21:00.'],['Куда посадят большую компанию?','Для трёх и более гостей предусмотрены столы в основном зале.']],
[['Как сравнить варианты?','Отметьте две или три квартиры. В сравнении появятся площадь, этаж, общая цена и стоимость метра.'],['Что показано на фото?','Это визуализации концепта. Точные планировки и отделка зависят от выбранной квартиры.']],
[['Сколько длится визит?','Стрижка занимает 45 минут, уход за бородой — 30 минут. На комплекс отводим 75 минут.'],['Можно выбрать мастера?','Да. В форме записи выберите Алекса, Тимура или Марка и удобное время.']]
][idx]
$('#faq').innerHTML='<h2>Частые вопросы</h2>'+faq.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'<a href="#top">Наверх ↑</a>'
const dlg=document.createElement('dialog');document.body.append(dlg)
function show(content){dlg.innerHTML='<button class="close" aria-label="Закрыть">×</button>'+content;dlg.querySelector('.close').onclick=()=>dlg.close();dlg.showModal()}
const jump=el=>el.scrollIntoView({block:'center'})
if(idx===0){
const cart=$('#result')
cart.insertAdjacentHTML('afterend','<button id="checkout" class="cta" hidden>Оформить заказ →</button>')
new MutationObserver(()=>$('#checkout').hidden=!cart.querySelector('.row')).observe(cart,{childList:true})
$('#checkout').onclick=()=>{
 show('<h2>Ваш заказ</h2><p></p><label>Получение <select><option>Самовывоз</option><option>Курьер</option></select></label><p>Демо · Доставка и оплата не выполняются</p><button class="cta">Подтвердить выбор</button>')
 dlg.querySelector('p').textContent=cart.innerText.replaceAll('Убрать одну','')
 dlg.querySelector('.cta').onclick=()=>{const way=dlg.querySelector('select').value;dlg.querySelector('label').textContent=way+' · Демо завершено';dlg.querySelector('.cta').remove()}
}
all('#list .tiles .row').forEach((r,i)=>{
const b=document.createElement('button');b.textContent='Подробнее ↗';r.append(b);b.onclick=()=>openStory(i)
})
}
if(idx===1||idx===3){
 const food=idx===1
 const first=list.querySelector('select')
 if(food){
 $('#list h2').id='book'
 all('.tiles .row').forEach((r,i)=>r.insertAdjacentHTML('beforeend','<p>'+['Томаты, сливочная буррата, базилик и оливковое масло · 240 г','Домашняя паста, рикотта, шалфей и сливочное масло · 260 г','Савоярди, эспрессо, маскарпоне и какао · 150 г'][i]+'</p>'))
 first.parentElement.insertAdjacentHTML('afterend','<div class="row"><strong>Место</strong><select id="seat" aria-label="Место"><option>Основной зал</option><option>У окна</option><option>У бара</option></select></div>')
 const seat=$('#seat');first.addEventListener('change',()=>{for(const o of seat.options)if(o.index)o.disabled=first.selectedIndex>1;if(first.selectedIndex>1)seat.selectedIndex=0})
 }else{
 list.insertAdjacentHTML('beforebegin','<div class="rates">'+Array.from(first.options,(o,i)=>'<button>'+o.value+'<span>'+[45,30,75][i]+' мин ↘</span></button>').join('')+'</div>')
 all('.rates button').forEach((b,i)=>b.onclick=()=>{first.selectedIndex=i;first.dispatchEvent(new Event('input',{bubbles:true}));jump(list)})
 }
}
function openStory(i){
 if(idx===3){const s=list.querySelector('select');s.selectedIndex=i===1?1:0;s.dispatchEvent(new Event('input',{bubbles:true}));jump($('#pick'));return}
 show(image(i)+'<h2>'+names[i]+'</h2><p>'+copy[i]+'</p><button class="cta">'+['Выбрать размер','К бронированию','Смотреть квартиры'][idx]+' ↓</button>')
 dlg.querySelector('.cta').onclick=()=>{
 dlg.close()
 if(idx===1){const seat=$('#seat');seat.selectedIndex=seat.options[1].disabled?0:[1,0,2][i];out.textContent=''}
 jump(idx===0?all('#list .tiles .row')[i]:idx===1?$('#book'):list)
 }
}
all('[data-story]').forEach((b,i)=>b.onclick=()=>openStory(i))
if(idx===2){
 const picks=new Map()
 out.insertAdjacentHTML('afterend','<div id="compare"></div>')
 const box=$('#compare')
 function drawPicks(){
 box.innerHTML=picks.size?'<h3>Сравнение · '+picks.size+' / 3</h3>'+Array.from(picks,([k,v])=>'<div class="row"><b>'+k+'</b><span>'+v.text+'</span><span>'+money(v.meter)+' / м²</span><button>Убрать</button></div>').join(''):''
 all('#compare button').forEach((b,i)=>b.onclick=()=>{picks.delete([...picks.keys()][i]);drawPicks()})
 all('#result button').forEach(b=>{const on=picks.has(b.parentNode.querySelector('strong').textContent);b.textContent=on?'В сравнении ✓':'+ Сравнить';b.disabled=!on&&picks.size>=3})
 }
 function setup(){
 all('#result .row').forEach(r=>{
 const key=r.querySelector('strong').textContent,txt=r.lastChild.textContent
 const meter=Math.round(+txt.split('этаж')[1].replace(/\D/g,'')/parseInt(key.split('·')[1]))
 const b=document.createElement('button');r.append(b)
 b.onclick=()=>{if(picks.has(key))picks.delete(key);else picks.set(key,{text:txt,meter});drawPicks()}
 })
 drawPicks()
 }
 list.addEventListener('input',setup);setup()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('lite')
if(!reduced){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
 io.unobserve(e.target)
 e.target.animate([{opacity:.25,transform:['translateY(45px)','rotate(-3deg) translateY(28px)','translateY(20px) scale(.96)','skewX(-6deg) translateX(-16px)'][idx]},{opacity:1,transform:'none'}],{duration:680,delay:70*(+e.target.dataset.story||0),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})
 }}))
 all('.stories button,.rates button,#faq details').forEach(el=>io.observe(el))
}
})()
