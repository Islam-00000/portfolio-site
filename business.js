(()=>{
const demos=[['line','Line 04','Магазин одежды'],['olio','Olio','Ресторан'],['bereg','Берег','Подбор квартиры'],['cut','Форма','Барбершоп']]
$('#examples').innerHTML=demos.map(([slug,name,desc])=>`<a href="${slug}.html"><img loading="lazy" src="${slug}.webp?v=9" alt=""><span class="caption"><b>${name}</b><span>${desc}</span><i aria-hidden="true">↗</i></span></a>`).join('')
const items=[
 ['Сайт-визитка',5000,'2–3 дня','Контакты, услуги и примеры работ'],
 ['Лендинг',10000,'3–5 дней','Презентация продукта и сбор заявок'],
 ['Корпоративный сайт',20000,'7–14 дней','Разделы о компании и услугах'],
 ['Интернет-магазин',30000,'от 14 дней','Каталог, корзина и оформление заказа'],
 ['Android-приложение',20000,'от 10 дней','Интерфейс и основные функции'],
 ['Telegram-бот',7000,'от 3 дней','Меню, ответы и приём заявок'],
 ['Доработка сайта',2000,'индивидуально','Правки дизайна и функциональности']]
const goals=['Представить себя','Получать заявки','Рассказать о компании','Продавать товары','Запустить приложение','Автоматизировать чат','Улучшить сайт']
const scopes=['Страница с описанием услуг, примерами работ и контактами.','Страница под одну услугу с предложением, аргументами и формой заявки.','Структура компании и разделы для услуг и контактов. Число страниц можно изменить.','Каталог, корзина и оформление заказа. Подключение оплаты считается отдельно.','Интерфейс и базовая логика под Android. Сложные интеграции оценим после обсуждения.','Меню, ответы на вопросы и приём заявок в Telegram.','Изменения в существующем проекте. Окончательная оценка после просмотра сайта.']
const extras=[['Регистрация',5000],['Онлайн-оплата',8000],['Панель управления',10000]]
const rub=n=>n.toLocaleString('ru-RU')+' ₽', form=$('#estimate'),type=$('#service'), pages=$('#pages'),rush=$('#rush'),total=$('#total')
items.forEach(([name,price,days,desc],i)=>{
 type.add(new Option(name,i))
 let b=document.createElement('button')
 b.innerHTML=`<b>${name}</b><span>${desc}</span><strong>от ${rub(price)}</strong><span>${days}　 /　 Рассчитать ↗</span>`
 b.onclick=()=>{type.value=i;reset();form.scrollIntoView({block:'start'})}
 $('#offers').append(b)
})
$('#options').innerHTML=extras.map(([name,price],i)=>`<label><input type="checkbox" value="${i}">${name} (+${rub(price)})</label>`).join('')
let message='',amount=0,raf
const fmt=(name,price)=>'<div><span>'+name+'</span><b>'+rub(price)+'</b></div>'
function update(){
 const i=+type.value,[name,price,days]=items[i],count=pages.disabled?1:Math.max(1,Math.min(100,Math.floor(+pages.value)))
 const opts=all('#options input:checked').map(el=>extras[+el.value])
 const sum=Math.round((price+(count-1)*(i===4?3000:2000)+opts.reduce((a,e)=>a+e[1],0))*+rush.value)
 const additional=(count-1)*(i===4?3000:2000)
 const base=price+additional+opts.reduce((a,e)=>a+e[1],0)
 total.dataset.final='от '+rub(sum)
 const bad=!pages.disabled&&!pages.validity.valid
 $('#receipt').innerHTML=bad?'Укажите целое число от 1 до 100.':fmt(name,price)+(additional?fmt((i===4?'Доп. экраны':'Доп. страницы')+' × '+(count-1),additional):'')+opts.map(o=>fmt(...o)).join('')+(sum>base?fmt('Срочность +25%',sum-base):'')
 $('#scope').textContent=scopes[i]
 cancelAnimationFrame(raf)
 if(bad){total.textContent='—';return}
 let start=performance.now(),from=amount
 function draw(t){let p=reduce?1:Math.min(1,Math.max(0,(t-start)/260));amount=Math.round(from+(sum-from)*(1-(1-p)**3));total.textContent='от '+rub(amount);if(p<1)raf=requestAnimationFrame(draw)}
 if(from!==sum)draw(start);else total.textContent="от "+rub(sum)
 const duration=+rush.value>1?'Срочный, по согласованию':days
 $('#time').textContent='Базовый срок — '+duration+'. Уточним с учётом объёма.'
 message=['Ислам, привет! Интересует проект — '+name+'.',pages.disabled?'':'Страниц / экранов — '+count,opts.map(e=>e[0]).join(', '),'Срок — '+duration,'Оценка — от '+rub(sum),$('#brief').value.trim()].filter(Boolean).join('\n')
 $('#copy').textContent='Скопировать заявку'
}
function reset(){
 if(type.dataset.ref && type.value!==type.dataset.ref){$('#refNote').hidden=true;if($('#brief').value===$('#brief').defaultValue)$('#brief').value='';delete type.dataset.ref}
 pages.value=1;pages.disabled=+type.value>=5;$('#pagesWrap').hidden=pages.disabled
 $('#unit').textContent='В базе 1 '+(+type.value===4?'экран, каждый следующий +3 000 ₽':'страница, каждая следующая +2 000 ₽')
 all('#options input').forEach(el=>el.checked=false);rush.value='1';update()
}
$('#pagesWrap').insertAdjacentHTML('beforeend','<small id="unit"></small>')
type.onchange=reset;form.oninput=update;reset()
function choose(i){
 all('#goals button').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)))
 const [title,price,term]=items[i]
 $('#match').innerHTML='<b>'+title+'</b><p>'+scopes[i]+'</p><strong>от '+rub(price)+' · '+term+'</strong><button>Настроить расчёт ↓</button>'
 $('#match button').onclick=()=>{type.value=i;reset();form.scrollIntoView({block:'start'})}
 if(!reduce)$('#match').animate([{opacity:.4,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:270})
}
goals.forEach((g,i)=>{const b=document.createElement('button');b.textContent=g;b.onclick=()=>choose(i);$('#goals').append(b)})
choose(1)
const ref=new URLSearchParams(location.search).get('demo')
const index=demos.findIndex(d=>d[0]===ref)
if(index>=0){
 const demo=demos[index]
 const k=[3,1,2,1][index]
 choose(k);type.value=k
 $('#brief').value='Мне понравился концепт «'+demo[1]+'». Хочу обсудить похожий сайт для своего бизнеса.'
 type.dataset.ref=String(k);$('#brief').defaultValue=$('#brief').value;$('#refNote').hidden=false;$('#refNote').textContent='По мотивам «'+demo[1]+'». Функции и интеграции уточним отдельно.'
 reset()
}
$('#saveQuote').onclick=()=>{
 if(!form.reportValidity())return
 update()
 const text=['Ислам Галлямов • Предварительная смета',new Date().toLocaleDateString('ru-RU'),$('#receipt').innerText,total.dataset.final,'Срок — '+$('#time').innerText.replace('Базовый срок — ',''),$('#scope').textContent,$('#brief').value,'Условия уточняются до начала работ. Домен, хостинг и платные сервисы оцениваются отдельно.','https://t.me/gallislam22'].join('\r\n\r\n')
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));link.download='Смета — '+items[type.value][0]+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
form.onsubmit=e=>{e.preventDefault();update();location.href='https://t.me/gallislam22?text='+encodeURIComponent(message)}
$('#copy').onclick=async()=>{if(!form.reportValidity())return;try{await navigator.clipboard.writeText(message);$('#copy').textContent='Скопировано ✓'}catch{prompt('Скопируйте текст заявки',message)}}
const lite=$('#lite')
lite.textContent=reduce?'Включить анимации':'Лёгкий режим'
lite.onclick=()=>{try{localStorage.setItem('light-mode',String(!reduce));location.reload()}catch{document.documentElement.classList.toggle('lite');reduce=!reduce}}
function float(){ $('#float').hidden=innerWidth<1100||scrollY<innerHeight*.6||$('#contact').getBoundingClientRect().top<innerHeight}
addEventListener("resize",float);addEventListener('scroll',float,{passive:true});float()
})()
