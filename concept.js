const list=document.querySelector('#list'),out=document.querySelector('#result'),mode=document.body.className
const money=x=>x.toLocaleString('ru-RU')+' ₽'
const row=(title,body)=>'<div class="row"><strong>'+title+'</strong>'+body+'</div>'
if(mode==='line'){
 const cart={},goods=[['Бомбер • графит',14900],['Брюки карго',6900],['Футболка oversize',2900]]
 list.innerHTML=goods.map(([n,v],i)=>row(n,money(v)+'<select aria-label="Размер '+n+'"><option>S</option><option>M</option><option>L</option></select><button data-add="'+i+'">Добавить +</button>')).join('')
 function draw(){
 let total=0;out.innerHTML='<b>Корзина</b>'+Object.keys(cart).map(key=>{const [i,size]=key.split('-');total+=goods[i][1]*cart[key];return row(goods[i][0]+' / '+size,cart[key]+' шт. <button data-remove="'+key+'">Убрать одну</button>')}).join('')+'<br>Итого '+money(total)}
 list.onclick=e=>{let i=e.target.dataset.add;if(i==null)return;let k=i+'-'+e.target.previousElementSibling.value;cart[k]=(cart[k]||0)+1;draw()}
 out.onclick=e=>{let k=e.target.dataset.remove;if(k){if(!--cart[k])delete cart[k];draw()}};draw()
}else if(mode==='bereg'){
 let homes=[['Студия',32,6,10400000],['Студия',38,11,11800000],['1 комната',49,5,14200000],['1 комната',57,9,17500000],['2 комнаты',78,7,22900000],['3 комнаты',104,12,31700000]]
 list.innerHTML=row('Планировка','<select aria-label="Комнаты"><option>Все</option>'+[...new Set(homes.map(x=>x[0]))].map(x=>'<option>'+x+'</option>').join('')+'</select>')+row('До <output></output> млн ₽','<input aria-label="Бюджет" type="range" min="10" max="35" value="35">')
 list.oninput=()=>{let s=list.querySelector('select'),n=list.querySelector('input').value;list.querySelector('output').value=n;out.innerHTML=homes.filter(x=>(!s.selectedIndex||s.value===x[0])&&x[3]<=n*1e6).map(([type,m,f,v])=>row(type+' · '+m+' м²',f+' этаж　'+money(v))).join('')||'Ничего не найдено. Увеличьте бюджет.'};list.oninput()
}else{
 const food=mode==='olio',select=(label,items)=>row(label,'<select aria-label="'+label+'">'+items.map(n=>'<option>'+n+'</option>').join('')+'</select>')
 const t=new Date();t.setDate(t.getDate()+1);const date=[t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')
 list.innerHTML=(food?[['Буррата с томатами',770],['Равиоли с рикоттой',950],['Тирамису',480]].map(([n,v])=>row(n,money(v))).join('')+'<h2>Бронь столика</h2>'+select('Гости',['1 гость','2 гостя','3 гостя','4 гостя','5 гостей','6 гостей']):select('Услуга',['Стрижка · 1 800 ₽','Борода · 1 100 ₽','Комплекс · 2 500 ₽'])+select('Мастер',['Алекс','Тимур','Марк']))+row('Дата','<input aria-label="Дата" required type="date" min="'+date+'" value="'+date+'">')+select('Время',food?['18:00','19:30','21:00']:['10:00','12:00','16:00','18:00'])+'<button class="cta">Подтвердить выбор</button>'
 list.oninput=()=>out.textContent='';list.querySelector('button').onclick=()=>{if(!list.querySelector('input').reportValidity())return;out.textContent='Демо · '+Array.from(list.querySelectorAll('select,input')).map(el=>el.type==='date'?el.value.split('-').reverse().join('.'):el.value).join(' / ')+'. Реальная бронь не создана.';out.scrollIntoView({block:'nearest'})}
}
