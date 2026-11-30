const langButton=document.getElementById('language');
const musicButton=document.getElementById('music-toggle');
const music=document.getElementById('bg-music');
let language='en';
function updateMusicLabel(){
  const playing=!music.paused;
  musicButton.textContent=language==='en'?(playing?'♫ MUSIC ON':'♫ MUSIC OFF'):(playing?'♫ संगीत सुरू':'♫ संगीत बंद');
  musicButton.setAttribute('aria-pressed',String(playing));
  musicButton.setAttribute('aria-label',language==='en'?(playing?'Pause music':'Play temporary music'):(playing?'संगीत थांबवा':'तात्पुरते संगीत सुरू करा'));
}
function setLanguage(next){
  language=next;
  document.body.classList.toggle('marathi',next==='mr');
  document.documentElement.lang=next;
  document.querySelectorAll('[data-en][data-mr]').forEach(el=>{
    const value=el.dataset[next];
    if(el.tagName==='ADDRESS')el.innerHTML=value;else el.textContent=value;
  });
  langButton.textContent=next==='en'?'मराठी':'English';
  langButton.setAttribute('aria-label',next==='en'?'Switch to Marathi':'Switch to English');
  updateMusicLabel();
}
langButton.addEventListener('click',()=>setLanguage(language==='en'?'mr':'en'));
music.volume=0.28;
musicButton.addEventListener('click',async()=>{
  if(music.paused){try{await music.play()}catch(error){musicButton.title='Audio could not start. Try again.';}}
  else music.pause();
  updateMusicLabel();
});
music.addEventListener('play',updateMusicLabel);
music.addEventListener('pause',updateMusicLabel);
