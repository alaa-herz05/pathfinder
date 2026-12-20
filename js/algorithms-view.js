/* Algorithms view: both searches side by side, step by step. */
/* lab */
const LC=26;let lw=WALL.slice(),lsx=4*1+13*C,lgx=11+5*C,step=0,tool='start',lres={},painting=null,lt=null;
const lG=setup($('lg'),C*LC,R*LC),lA=setup($('la'),C*LC,R*LC);
function recompute(){lres={g:search(C,R,lw,lsx,lgx,'greedy'),a:search(C,R,lw,lsx,lgx,'astar')};const tot=Math.max(lres.g.ex,lres.a.ex);$('ls').max=tot;step=0;$('ls').value=0;stopL();labDraw();report()}
function panel(k,res,col,id,gc){const cs=LC,tot=res.ex,st=Math.min(step,tot);maze(k,cs,lw);let fr=0;
for(let j=0;j<st;j++){const i=res.seen[j];k.globalAlpha=.2+.45*j/Math.max(tot,1);k.fillStyle=col;k.fillRect((i%C)*cs+2,(i/C|0)*cs+2,cs-4,cs-4)}k.globalAlpha=1;
k.fillStyle='#fff';k.lineWidth=2;k.strokeStyle=INK;for(let i=0;i<R*C;i++)if(res.disc[i]>=0&&res.disc[i]<=st&&!(res.ord[i]>=0&&res.ord[i]<st)){fr++;k.beginPath();k.arc((i%C+.5)*cs,((i/C|0)+.5)*cs,cs*.2,0,7);k.fill();k.stroke()}
let p=null;if(st>=tot&&res.path)p=res.path;else if(st>0){p=[];let u=res.seen[st-1];while(u>=0){p.unshift(u);u=res.pc[u]}}
if(p)route(k,cs,p,col,5);
if(st>0&&st<tot){const i=res.seen[st-1];k.fillStyle='#F6BE2C';k.beginPath();k.arc((i%C+.5)*cs,((i/C|0)+.5)*cs,cs*.3,0,7);k.fill();k.stroke()}
ghost(k,(lsx%C+.5)*cs,((lsx/C|0)+.5)*cs,cs*.4,gc,1,0);pacman(k,(lgx%C+.5)*cs,((lgx/C|0)+.5)*cs,cs*.4,0,.35);
const done=st>=tot;$(id).textContent=`Explored ${st} of ${tot}. Frontier ${fr}. `+(done?(res.path?`Route found: ${res.path.length-1} moves.`:'No route exists.'):'Searching.');}
function labDraw(){panel(lG,lres.g,GR,'sg','#E5382B');panel(lA,lres.a,AS,'sa','#F59CC8');$('lt').textContent=`Step ${Math.min(step,+$('ls').max)} / ${$('ls').max}`}
function bar(l,g,a){const m=Math.max(g,a,1);return`<div class="m"><div class="ml">${l}</div><div class="br"><span style="width:${g/m*100}%;background:var(--gr)"></span><em>${g}</em></div><div class="br"><span style="width:${a/m*100}%;background:var(--as)"></span><em>${a}</em></div></div>`}
function report(){const g=lres.g,a=lres.a;if(!g.path||!a.path){$('lbars').innerHTML='';$('verdict').textContent='No route exists between the enemy and Pac-Man. Remove a wall to open one.';return}
const lg=g.path.length-1,la=a.path.length-1;$('lbars').innerHTML=bar('Nodes expanded',g.ex,a.ex)+bar('Route length (moves)',lg,la);
const dn=g.ex-a.ex,dl=lg-la;
$('verdict').textContent=`Greedy expanded ${g.ex} tiles and A* expanded ${a.ex}, so ${dn<0?`Greedy did ${-dn} fewer expansions and reached Pac-Man sooner`:dn>0?`A* did ${dn} fewer expansions here, which can happen when a wall misleads Greedy`:'both did the same work'}. The route was ${dl>0?`${dl} moves longer with Greedy: it is complete but not optimal`:'equally short for both in this case'}, while A* always returns a shortest route.`}
function cellAt(e,cv){const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*C),y=Math.floor((e.clientY-r.top)/r.height*R);return x<0||y<0||x>=C||y>=R?-1:y*C+x}
function apply(i){if(i<0||lw[i]&&tool!=='wall')return;
if(tool==='start'&&i!==lgx)lsx=i;else if(tool==='goal'&&i!==lsx)lgx=i;else if(tool==='wall'&&i!==lsx&&i!==lgx){if(painting===null)painting=lw[i]?0:1;if(lw[i]===painting)return;lw[i]=painting}else return;recompute()}
function info(i){if(i<0||lw[i]){$('hv').textContent='Hover over an open tile to read its h, g and f values.';return}
const h=Math.abs(i%C-lgx%C)+Math.abs((i/C|0)-(lgx/C|0)),t=r=>r.ord[i]>=0?`explored #${r.ord[i]+1}`:r.disc[i]>=0?'in the frontier':'never reached';
$('hv').textContent=`Tile (${i%C}, ${i/C|0}): h = ${h}. Greedy f = ${h}, ${t(lres.g)}. A* g = ${lres.a.gs[i]<1e9?lres.a.gs[i]:'-'}, f = ${lres.a.gs[i]<1e9?lres.a.gs[i]+h:'-'}, ${t(lres.a)}.`}
for(const cv of[$('lg'),$('la')]){cv.addEventListener('pointerdown',e=>{painting=null;cv.setPointerCapture(e.pointerId);cv.dn=1;apply(cellAt(e,cv))});cv.addEventListener('pointermove',e=>{const i=cellAt(e,cv);if(cv.dn)apply(i);info(i)});cv.addEventListener('pointerup',()=>{cv.dn=0;painting=null})}
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{tool=b.dataset.tool;document.querySelectorAll('[data-tool]').forEach(x=>{x.setAttribute('aria-pressed',x===b);x.classList.toggle('y',x===b)})});
function stopL(){clearInterval(lt);lt=null;$('lp').textContent='Play'}
$('lp').onclick=()=>{if(lt)return stopL();const tot=+$('ls').max;if(step>=tot)step=0;$('lp').textContent='Pause';lt=setInterval(()=>{if(step>=tot){stopL();return}step++;$('ls').value=step;labDraw()},70)};
$('lb').onclick=()=>{stopL();step=Math.max(0,step-1);$('ls').value=step;labDraw()};
$('lf').onclick=()=>{stopL();step=Math.min(+$('ls').max,step+1);$('ls').value=step;labDraw()};
$('ls').oninput=e=>{stopL();step=+e.target.value;labDraw()};
$('lreset').onclick=()=>{lw=WALL.slice();lsx=4+13*C;lgx=11+5*C;recompute()};
$('tricky').onclick=()=>{const o=[];for(let i=0;i<R*C;i++)if(!lw[i])o.push(i);let best=null;for(let t=0;t<300;t++){const s=o[Math.random()*o.length|0],g=o[Math.random()*o.length|0];if(s===g)continue;const a=search(C,R,lw,s,g,'astar');if(!a.path||a.path.length<12)continue;const b=search(C,R,lw,s,g,'greedy');if(b.path&&b.path.length>a.path.length){best=[s,g];break}}
if(best){lsx=best[0];lgx=best[1];recompute()}};
