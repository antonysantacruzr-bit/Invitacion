const $ = id => document.getElementById(id);
// Hora de Perú (UTC-05:00). Cambiar 18:30 a 06:30 si es por la mañana.
const fechaFiesta = new Date('2026-12-26T18:30:00-05:00');
const musica = $('musica');
let avisoTimer;
function aviso(texto){$('aviso').textContent=texto;clearTimeout(avisoTimer);avisoTimer=setTimeout(()=>$('aviso').textContent='',4500);}
function actualizarSonido(){const activo=!musica.paused;$('sonido').textContent=activo?'♫':'♪';$('sonido').setAttribute('aria-pressed',String(activo));$('sonido').setAttribute('aria-label',activo?'Pausar música':'Activar música');}
async function reproducir(){try{await musica.play();}catch{aviso('La música no está disponible. Puedes continuar con la invitación.');}actualizarSonido();}
$('sonido').addEventListener('click',()=>{if(musica.paused)reproducir();else{musica.pause();actualizarSonido();}});
function confeti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const colores=['#4b9ddd','#f6a35c','#ffe077','#a8d36e','#244c79'];for(let i=0;i<80;i++){const p=document.createElement('i');p.className='papel';p.style.left=Math.random()*100+'%';p.style.background=colores[i%colores.length];p.style.animationDelay=Math.random()*.8+'s';p.style.setProperty('--desvio',(Math.random()*200-100)+'px');$('confeti').appendChild(p);setTimeout(()=>p.remove(),4000);}}
$('abrir').addEventListener('click',()=>{$('abrir').disabled=true;$('abrir').classList.add('abriendo');reproducir();setTimeout(()=>{$('portada').hidden=true;$('invitacion').hidden=false;window.scrollTo(0,0);confeti();},550);});
function fotoAlternativa(){$('foto').hidden=true;$('fotoAlternativa').hidden=false;}
$('foto').addEventListener('error',fotoAlternativa);if($('foto').complete&&!$('foto').naturalWidth)fotoAlternativa();
function contador(){const diferencia=Math.max(0,Math.floor((fechaFiesta-Date.now())/1000));const valores={dias:Math.floor(diferencia/86400),horas:Math.floor(diferencia/3600)%24,minutos:Math.floor(diferencia/60)%60,segundos:diferencia%60};for(const [id,valor] of Object.entries(valores))$(id).textContent=String(valor).padStart(2,'0');if(diferencia===0)$('mensajeFecha').textContent='¡Llegó el gran día!';}
contador();setInterval(contador,1000);actualizarSonido();
