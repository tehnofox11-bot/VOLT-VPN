const connect=document.querySelector('#connect');
const status=document.querySelector('#status');
const substatus=document.querySelector('#substatus');
const servers=document.querySelector('#servers');
const profile=document.querySelector('#profile');

connect.addEventListener('click',()=>{
  const active=connect.classList.toggle('on');
  document.querySelector('#power').textContent=active?'✓':'⏻';
  status.textContent=active?'Демо включено':'Не подключено';
  substatus.textContent=active?'Анимация интерфейса активна':'Нажми для демонстрации интерфейса';
  // This is intentionally a visual demo only. It does not create a VPN tunnel.
});
document.querySelector('#choose').addEventListener('click',()=>servers.showModal());
document.querySelector('#serversTab').addEventListener('click',()=>servers.showModal());
document.querySelector('#close').addEventListener('click',()=>servers.close());
document.querySelector('#profileTab').addEventListener('click',()=>profile.showModal());
document.querySelector('#profileClose').addEventListener('click',()=>profile.close());
document.querySelectorAll('.country').forEach(button=>button.addEventListener('click',()=>{
  document.querySelector('#flag').textContent=button.dataset.flag;
  document.querySelector('#country').textContent=button.dataset.country;
  document.querySelector('#location').textContent=button.dataset.city+' · тестовый профиль';
  servers.close();
}));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
