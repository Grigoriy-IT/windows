
(()=>{const d=document.querySelector('#portfolio-demo'), f=d.querySelector('form'), out=f.querySelector('output'); let last=null;
document.addEventListener('click',e=>{const a=e.target.closest('[data-portfolio-open]');if(!a)return;e.preventDefault();last=a;out.hidden=true;if(!d.open)d.showModal();});
d.querySelector('[data-demo-close]').addEventListener('click',()=>d.close());d.addEventListener('close',()=>last?.focus());
d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
f.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(f),cost=Number(data.get('service'))*(Number(data.get('number'))||1),s=cost.toLocaleString('ru-RU');out.textContent=data.has('time')?'Пример: '+data.get('time')+' • от '+s+' ₽. Реальная запись не создана.':'Расчёт: от '+s+' ₽. Это демонстрационная оценка, а не предложение услуг.';out.hidden=false;});
const book=document.querySelector('[data-book]'); if(book)book.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(book);book.querySelector('.book__note').textContent='Вы выбрали: '+data.get('time')+'. Реальная запись не создана.';});
})();
