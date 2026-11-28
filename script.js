(function(){
const S=[...document.querySelectorAll('.slide')],N=S.length,fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
let i=0;const notes=document.getElementById('notes');
S.forEach(s=>{s.querySelectorAll('.st').forEach((e,k)=>e.style.setProperty('--i',k));s.querySelectorAll('tbody tr').forEach((r,k)=>r.style.setProperty('--i',k))});
function go(n){i=Math.max(0,Math.min(N-1,n));S.forEach((s,k)=>{if(s.classList.contains('on')){s.classList.add('out');setTimeout(()=>s.classList.remove('out'),1000)}s.classList.remove('on')});void document.body.offsetWidth;S[i].classList.add('on');S[i].scrollTop=0;
 document.getElementById('num').textContent=fa(i+1)+' / '+fa(N);document.querySelector('#bar i').style.width=((i+1)/N*100)+'%';
 history.replaceState(null,'','#'+(i+1))}
const nx=()=>go(i+1),pv=()=>go(i-1);
function fs(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()}

document.getElementById('next').onclick=nx;document.getElementById('prev').onclick=pv;
document.getElementById('first').onclick=()=>go(0);document.getElementById('last').onclick=()=>go(N-1);
document.getElementById('fs').onclick=fs;
addEventListener('keydown',e=>{const k=e.key;
 if(k==='ArrowLeft'||k==='PageDown'||k===' ')nx();else if(k==='ArrowRight'||k==='PageUp')pv();
 else if(k==='Home')go(0);else if(k==='End')go(N-1);else if(k==='f'||k==='F')fs();});
let x0=null,y0=0;addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0,v=e.changedTouches[0].clientY-y0;if(Math.abs(d)>70&&Math.abs(d)>Math.abs(v)*2.2)d<0?nx():pv();x0=null});
// network (slide 4)
const net=document.getElementById('net'),P=[[60,60],[180,30],[320,70],[120,150],[250,140],[60,220],[200,220],[340,200]],L=[[0,1],[1,2],[0,3],[1,4],[2,4],[3,4],[3,5],[4,6],[4,7],[5,6],[6,7],[2,7]];
net.innerHTML=L.map(([a,b])=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join('')+P.map((p,k)=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" style="animation-delay:${k*.3}s"/>`).join('');
// golden particles
const c=document.getElementById('fx'),x=c.getContext('2d');let W,H;const pts=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
for(let k=0;k<45;k++)pts.push({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.4,v:Math.random()*.0004+.0001,a:Math.random()*.5+.2});
(function f(){x.clearRect(0,0,W,H);pts.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=1;x.fillStyle=`rgba(242,217,154,${p.a})`;x.beginPath();x.arc(p.x*W,p.y*H,p.r,0,7);x.fill()});requestAnimationFrame(f)})();
document.querySelectorAll('h1,h2,.final').forEach(e=>{let k=0;e.innerHTML=e.textContent.split(' ').map(w=>`<span class="w" style="--d:${k++}">${w}</span>`).join(' ')});
S.forEach(s=>s.querySelectorAll('li').forEach((l,k)=>l.style.setProperty('--k',k)));
const c2=document.createElement('canvas');c2.id='fx2';document.body.appendChild(c2);const y=c2.getContext('2d'),sp=[];
function r2(){c2.width=innerWidth;c2.height=innerHeight}r2();addEventListener('resize',r2);
function burst(){for(let k=0;k<0;k++){const a=Math.random()*6.28,v=Math.random()*6+1;sp.push({x:innerWidth/2,y:innerHeight/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1})}}
let last=-1;(function g(){y.clearRect(0,0,c2.width,c2.height);if(i!==last){last=i;document.body.classList.toggle('inner',i>0);burst();if(i===6)setTimeout(()=>{if(i===6){burst();burst();burst()}},3800)}
for(let a=0;a<pts.length;a++)for(let b=a+1;b<pts.length;b++){const dx=(pts[a].x-pts[b].x)*W,dy=(pts[a].y-pts[b].y)*H,d=Math.hypot(dx,dy);if(d<140){y.strokeStyle='rgba(214,181,109,'+(.2*(1-d/140))+')';y.beginPath();y.moveTo(pts[a].x*W,pts[a].y*H);y.lineTo(pts[b].x*W,pts[b].y*H);y.stroke()}}
sp.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vx*=.95;p.vy*=.95;p.l-=.013;y.fillStyle='rgba(242,217,154,'+Math.max(p.l,0)+')';y.fillRect(p.x,p.y,2.2,2.2)});
for(let k=sp.length-1;k>=0;k--)if(sp[k].l<=0)sp.splice(k,1);requestAnimationFrame(g)})();
document.body.insertAdjacentHTML('beforeend','<div class="cur"></div><div class="vg"></div><div class="grain"></div>');
document.querySelectorAll('tbody tr').forEach((r,k)=>r.querySelectorAll('td').forEach(t=>t.style.setProperty('--r',k)));
net.insertAdjacentHTML('beforeend',L.map(([a,b],k)=>`<circle r="3" style="animation:none;fill:#fff;filter:drop-shadow(0 0 5px #F2D99A)"><animateMotion dur="${2+k%4}s" begin="${k*.4}s" repeatCount="indefinite" path="M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}"/></circle>`).join(''));
net.querySelectorAll('circle').forEach((q,k)=>{if(k<8&&k%2)q.style.fill='#F4EDDF'});
net.insertAdjacentHTML('afterbegin','<line x1="200" y1="0" x2="200" y2="260" style="stroke:#F2D99A;opacity:.4"/>');
document.querySelector('.desert svg').insertAdjacentHTML('beforeend',Array.from({length:70},()=>`<circle cx="${Math.random()*1600}" cy="${Math.random()*300}" r="${Math.random()*1.6+.4}" fill="#F4EDDF" style="animation:tw ${2+Math.random()*3}s ${Math.random()*3}s infinite alternate"/>`).join(''));
const g1=document.querySelector('.s1 .geo'),g2=g1.cloneNode(true);g2.style.cssText='left:auto;right:-14vmin;top:-14vmin;bottom:auto;width:64vmin;animation-direction:reverse;animation-duration:90s';g1.after(g2);
document.body.insertAdjacentHTML('beforeend','<div class="tip">← → حرکت · F تمام‌صفحه · کلیک = بعدی</div>');
let t0=null;const tmEl=document.getElementById('tm'),st=()=>{if(t0===null)t0=Date.now()};
setInterval(()=>{if(t0===null)return;const s=Math.floor((Date.now()-t0)/1000);tmEl.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},500);
tmEl.onclick=e=>{e.stopPropagation();t0=Date.now()};
addEventListener('keydown',st);addEventListener('touchstart',st);
document.addEventListener('click',e=>{if(matchMedia('(hover:none)').matches||e.target.closest('a,button,#ui,#notes'))return;st();nx()});
const li=document.querySelector('.logo img');if(li){const mk=document.createElement('img');mk.className='mark';mk.src=li.src;mk.alt='';document.body.appendChild(mk)}
const dot=document.createElement('div');dot.className='laser';document.body.appendChild(dot);
let mt;const wake=()=>{document.body.classList.remove('idle');clearTimeout(mt);mt=setTimeout(()=>document.body.classList.add('idle'),2500)};
addEventListener('mousemove',e=>{dot.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';wake()});wake();
addEventListener('keydown',e=>{if(e.key==='l'||e.key==='L')document.body.classList.toggle('arrow')});
document.addEventListener('contextmenu',e=>{if(matchMedia('(hover:none)').matches)return;e.preventDefault();pv()});
let wl=0;addEventListener('wheel',e=>{const s=S[i];if(s.scrollHeight>s.clientHeight+4){if(e.deltaY>0&&s.scrollTop+s.clientHeight<s.scrollHeight-4)return;if(e.deltaY<0&&s.scrollTop>4)return}const n=Date.now();if(n-wl<700||Math.abs(e.deltaY)<20)return;wl=n;e.deltaY>0?nx():pv()},{passive:true});
go(0);
})();
