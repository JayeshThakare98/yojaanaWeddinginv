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

// Decorative flower shower: lightweight canvas, no impact on page interaction.
(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches)return;
  const canvas=document.createElement('canvas');
  canvas.className='petal-canvas';
  canvas.setAttribute('aria-hidden','true');
  document.body.appendChild(canvas);
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return;
  let width=0,height=0,last=0,frame=0;
  const colors=['#d98f91','#e9c7ad','#c47b82','#d7b777','#f3dadd'];
  const flowers=[];
  const total=()=>window.matchMedia('(max-width: 680px)').matches?13:25;
  const resize=()=>{
    const dpr=Math.min(window.devicePixelRatio||1,1.5);
    width=window.innerWidth;height=window.innerHeight;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    while(flowers.length<total())flowers.push(makeFlower(Math.random()*height,true));
    while(flowers.length>total())flowers.pop();
  };
  function makeFlower(y= -20,initial=false){
    const size=4+Math.random()*5;
    return{x:Math.random()*Math.max(width,1),y,size,color:colors[Math.floor(Math.random()*colors.length)],
      speed:24+Math.random()*42,drift:10+Math.random()*24,phase:Math.random()*Math.PI*2,
      spin:(Math.random()-.5)*1.4,angle:Math.random()*Math.PI*2,initial};
  }
  function drawFlower(f){
    ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.angle);ctx.fillStyle=f.color;
    for(let i=0;i<5;i++){
      ctx.save();ctx.rotate(i*Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-f.size*.72,f.size*.38,f.size*.72,0,0,Math.PI*2);ctx.fill();ctx.restore();
    }
    ctx.beginPath();ctx.arc(0,0,f.size*.19,0,Math.PI*2);ctx.fillStyle='#d7b777';ctx.fill();ctx.restore();
  }
  function animate(now){
    frame=requestAnimationFrame(animate);
    if(document.hidden)return;
    const dt=Math.min((now-last)/1000,.05);last=now;
    ctx.clearRect(0,0,width,height);
    for(let i=0;i<flowers.length;i++){
      const f=flowers[i];f.y+=f.speed*dt;f.x+=Math.sin(now/1700+f.phase)*f.drift*dt;f.angle+=f.spin*dt;
      drawFlower(f);
      if(f.y>height+22)flowers[i]=makeFlower(-18,false);
    }
  }
  resize();window.addEventListener('resize',resize,{passive:true});
  reduced.addEventListener?.('change',e=>{if(e.matches){cancelAnimationFrame(frame);canvas.remove()}});
  document.addEventListener('visibilitychange',()=>{last=performance.now()});
  frame=requestAnimationFrame(animate);
})();

// Countdown to the published wedding muhurta (India Standard Time).
(()=>{
  const target=new Date('2026-12-14T13:45:00+05:30').getTime();
  const parts={days:document.getElementById('count-days'),hours:document.getElementById('count-hours'),minutes:document.getElementById('count-minutes'),seconds:document.getElementById('count-seconds')};
  function tick(){
    let remaining=Math.max(0,target-Date.now());
    const days=Math.floor(remaining/86400000);remaining%=86400000;
    const hours=Math.floor(remaining/3600000);remaining%=3600000;
    const minutes=Math.floor(remaining/60000);remaining%=60000;
    const seconds=Math.floor(remaining/1000);
    parts.days.textContent=String(days).padStart(2,'0');
    parts.hours.textContent=String(hours).padStart(2,'0');
    parts.minutes.textContent=String(minutes).padStart(2,'0');
    parts.seconds.textContent=String(seconds).padStart(2,'0');
  }
  tick();window.setInterval(tick,1000);
})();
