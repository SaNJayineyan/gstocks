const $=(s,c=document)=>[...c.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pg=$('.progress')[0],hd=$('body>header')[0];
addEventListener('scroll',()=>{pg.style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%';hd.classList.toggle('sc',scrollY>30)},{passive:true});
$('h2,.card,.col,.step,.team,.band,.commit,.tw,.split>*,form,details,.stat').forEach((e,i)=>{e.classList.add('rv');e.style.setProperty('--d',(i%4)*.08+'s')});
const count=e=>{const to=+e.dataset.to,pre=e.dataset.pre||'',suf=e.dataset.suf||'';if(rm){e.textContent=pre+to+suf;return}const t0=performance.now();
const f=t=>{const p=Math.min((t-t0)/1600,1);e.textContent=pre+Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('in');$('[data-to]',x.target).forEach(count);if(x.target.dataset.to)count(x.target);io.unobserve(x.target)}),{threshold:.2});
$('.rv,.steps').forEach(e=>io.observe(e));
