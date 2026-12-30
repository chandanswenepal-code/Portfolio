document.documentElement.classList.add('js');
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
$('#y').textContent=new Date().getFullYear();
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)all('nav a[href^="#"]').forEach(l=>l.getAttribute('href')==='#'+e.target.id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'))}),{rootMargin:'-40% 0px -55% 0px'});
all('#home,main section[id]').forEach(s=>io.observe(s));
