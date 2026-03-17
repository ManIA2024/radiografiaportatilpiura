/* Navbar scroll */
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>20));

/* Mobile menu */
const navToggle=document.getElementById('navToggle');
const navMobile=document.getElementById('navMobile');
navToggle.addEventListener('click',()=>{
  const o=navMobile.classList.toggle('open');
  navToggle.classList.toggle('active',o);
});
function closeMenu(){navMobile.classList.remove('open');navToggle.classList.remove('active')}

/* Reveal on scroll */
const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const siblings=[...e.target.parentElement.querySelectorAll('.reveal')];
      const idx=siblings.indexOf(e.target);
      e.target.style.transitionDelay=(idx*0.1)+'s';
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

/* Counter animation */
function animateCounter(el){
  const target=parseInt(el.dataset.target);
  const step=16;
  const inc=target/(1800/step);
  let cur=0;
  const t=setInterval(()=>{
    cur+=inc;
    if(cur>=target){el.textContent=target;clearInterval(t)}
    else{el.textContent=Math.floor(cur)}
  },step);
}
const cntObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){animateCounter(e.target);cntObs.unobserve(e.target)}});
},{threshold:0.5});
document.querySelectorAll('.counter').forEach(el=>cntObs.observe(el));

/* Active nav link on scroll */
const sections=document.querySelectorAll('section[id]');
const navAs=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';
  sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id});
  navAs.forEach(a=>{
    const active=a.getAttribute('href')==='#'+cur;
    a.style.color=active?'var(--blue-600)':'';
    a.style.background=active?'var(--blue-50)':'';
  });
});

/* Form → WhatsApp */
function handleSubmit(){
  const nombre=document.getElementById('nombre').value.trim();
  const telefono=document.getElementById('telefono').value.trim();
  const servicio=document.getElementById('servicio').value;
  const mensaje=document.getElementById('mensaje').value.trim();
  if(!nombre||!telefono||!mensaje){
    ['nombre','telefono','mensaje'].forEach(id=>{
      const el=document.getElementById(id);
      if(!el.value.trim()){
        el.style.borderColor='#ef4444';
        el.style.boxShadow='0 0 0 4px rgba(239,68,68,.1)';
        setTimeout(()=>{el.style.borderColor='';el.style.boxShadow=''},2200);
      }
    });
    return;
  }
  const lines=[
    `Hola, mi nombre es *${nombre}*.`,
    servicio?`Estoy interesado en: *${servicio}*.`:'',
    `Mensaje: ${mensaje}`,
    `Mi teléfono: ${telefono}`
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/51935248862?text=${encodeURIComponent(lines)}`,'_blank');
  document.getElementById('formContent').style.display='none';
  document.getElementById('formSuccess').classList.add('show');
  setTimeout(()=>{
    document.getElementById('formContent').style.display='block';
    document.getElementById('formSuccess').classList.remove('show');
    ['nombre','telefono','mensaje'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('servicio').value='';
  },5000);
}
