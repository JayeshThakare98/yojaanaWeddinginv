const langButton=document.getElementById('language');let language='en';
function setLanguage(next){language=next;document.body.classList.toggle('marathi',next==='mr');document.documentElement.lang=next;document.querySelectorAll('[data-en][data-mr]').forEach(el=>{const value=el.dataset[next];if(el.tagName==='ADDRESS')el.innerHTML=value;else el.textContent=value});langButton.textContent=next==='en'?'मराठी':'English';langButton.setAttribute('aria-label',next==='en'?'Switch to Marathi':'Switch to English')}
langButton.addEventListener('click',()=>setLanguage(language==='en'?'mr':'en'));
