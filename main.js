
const v=document.getElementById('viewer'),vi=v.querySelector('img');
document.querySelectorAll('.cert').forEach(c=>c.onclick=()=>{vi.src=c.querySelector("img").src;vi.alt=c.dataset.title+' certificate';v.showModal()});
v.onclick=e=>{if(e.target===v)v.close()};
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
document.documentElement.classList.add('js');
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');o.unobserve(e.target)}}),{threshold:.02});
document.querySelectorAll('section').forEach(x=>o.observe(x));}



addEventListener('scroll',()=>{const d=document.documentElement;document.getElementById('bar').style.transform=`scaleX(${scrollY/(d.scrollHeight-innerHeight)||0})`;
let id='';document.querySelectorAll('section[id]').forEach(x=>{if(x.getBoundingClientRect().top<innerHeight/2)id=x.id});
document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id))},{passive:true});



if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
const g=document.getElementById('glow');
addEventListener('pointermove',e=>{g.style.opacity=1;g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
document.querySelectorAll('.card,.photo').forEach(c=>{
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*12}deg) rotateX(${-y*12}deg)`});
c.addEventListener('pointerleave',()=>c.style.transform='')});}
