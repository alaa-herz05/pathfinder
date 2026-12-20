/* Arena, play mode: you steer Pac-Man and both enemies hunt you. Also the mode switch. */
/* play mode: you steer Pac-Man, two enemies hunt you */
const DIRS=[[1,0],[0,1],[-1,0],[0,-1]],cp=$('cp'),kp=setup(cp,C*CS,R*CS);
const GH=[{mode:'greedy',name:'Blinky',col:'#E5382B',sp:[17,1]},{mode:'astar',name:'Pinky',col:'#F59CC8',sp:[1,13]}];
let PL=null,tmrP=null,runP=false,pacc,pboard;
function pSpawn(s){s.x=9;s.y=7;s.d=0;s.nd=0;s.grace=10;s.gh=GH.map(g=>({...g,x:g.sp[0],y:g.sp[1],last:null}))}
function pReset(){pacc={greedy:z(),astar:z()};pboard={greedy:0,astar:0,both:0};PL={score:0,lives:3,t:0,over:0,msg:'Press an arrow key or Play to start.',pellets:new Set(OPEN.filter(i=>i!==9+7*C))};pSpawn(PL);pDraw();pHud();pStats()}
function pHud(){$('psc').textContent=PL.score;$('plv').innerHTML='<i></i>'.repeat(Math.max(PL.lives,0))||'No lives';$('pmsg').textContent=PL.msg}
function pStats(){const g=pacc.greedy,a=pacc.astar,av=(x,k)=>x.plans?x[k]/x.plans:0;
$('lt3').innerHTML=bar2('Nodes expanded per plan',av(g,'ne'),av(a,'ne'))+bar2('Route length per plan (moves)',av(g,'len'),av(a,'len'))+bar2('Planning time per plan (microseconds)',av(g,'us'),av(a,'us'));
$('bd2').innerHTML=`<span>Caught you: Blinky (Greedy) ${pboard.greedy}, Pinky (A*) ${pboard.astar}, both together ${pboard.both}</span><span>Routes longer than the shortest: Greedy ${g.plans?Math.round(100*g.longer/g.plans):0}%, A* ${a.plans?Math.round(100*a.longer/a.plans):0}%</span>`}
function pCatch(hit){const s=PL;if(hit.length===2)pboard.both++;else pboard[hit[0].mode]++;s.lives--;const who=hit.map(g=>`${g.name} (${g.mode==='greedy'?'Greedy':'A*'})`).join(' and ');
if(s.lives<=0){s.over=1;s.msg=`Caught by ${who}. Game over. Press Restart.`;pStop()}else{s.msg=`Caught by ${who}. Keep going.`;pSpawn(s)}}
function pTick(){const s=PL;if(s.over)return;s.t++;
const can=d=>!WALL[(s.y+DIRS[d][1])*C+s.x+DIRS[d][0]];if(can(s.nd))s.d=s.nd;if(can(s.d)){s.x+=DIRS[s.d][0];s.y+=DIRS[s.d][1]}
const pi=s.y*C+s.x;if(s.pellets.delete(pi))s.score+=10;
let hit=s.gh.filter(g=>g.x===s.x&&g.y===s.y);
if(!hit.length){if(s.grace>0)s.grace--;else if(s.t%7!==6){for(const g of s.gh){const gi=g.y*C+g.x,r=search(C,R,WALL,gi,pi,g.mode);if(!r.path)continue;const o=g.mode==='astar'?r:search(C,R,WALL,gi,pi,'astar'),a=pacc[g.mode];
a.plans++;a.ne+=r.ex;a.len+=r.path.length-1;a.opt+=o.path.length-1;a.us+=r.us;if(r.path.length>o.path.length)a.longer++;g.last=r;if(r.path.length>1){g.x=r.path[1]%C;g.y=r.path[1]/C|0}}
hit=s.gh.filter(g=>g.x===s.x&&g.y===s.y)}}
if(hit.length)pCatch(hit);
else if(!s.pellets.size){s.over=1;s.msg='You cleared the maze!';pStop()}
else if(s.t===1)s.msg='';
pDraw();pHud();pStats()}
function pDraw(){const k=kp,cs=CS,s=PL;maze(k,cs,WALL);
if($('pex').checked)for(const g of s.gh)if(g.last){k.globalAlpha=.2;k.fillStyle=g.mode==='astar'?AS:GR;for(const i of g.last.seen)k.fillRect((i%C)*cs+4,(i/C|0)*cs+4,cs-8,cs-8);k.globalAlpha=1}
k.fillStyle='#C9852B';k.strokeStyle=INK;k.lineWidth=1.5;for(const i of s.pellets){k.beginPath();k.arc((i%C+.5)*cs,((i/C|0)+.5)*cs,3,0,7);k.fill();k.stroke()}
if($('prt').checked)for(const g of s.gh)if(g.last&&s.grace<=0)route(k,cs,g.last.path,g.mode==='astar'?AS:GR,g.mode==='astar'?4:3);
pacman(k,(s.x+.5)*cs,(s.y+.5)*cs,cs*.42,s.d,s.t%2?.12:.4);
s.gh.forEach((g,i)=>{const same=s.gh.every(h=>h.x===g.x&&h.y===g.y),off=same?(i?7:-7):0,lx=s.x-g.x,ly=s.y-g.y,mm=Math.hypot(lx,ly)||1;ghost(k,(g.x+.5)*cs+off,(g.y+.5)*cs,cs*.4,g.col,lx/mm,ly/mm)});
if(!runP&&!s.over){k.fillStyle='rgba(28,20,17,.72)';k.beginPath();k.roundRect(C*cs/2-150,R*cs/2-26,300,52,12);k.fill();k.fillStyle='#fff';k.font="700 19px 'Josefin Sans',Arial";k.textAlign='center';k.textBaseline='middle';k.fillText(s.t?'Paused. Press an arrow key':'Press an arrow key to start',C*cs/2,R*cs/2+1)}}
function pGo(){if(runP||PL.over)return;runP=true;$('pplay').textContent='Pause';tmrP=setInterval(pTick,140)}
function pStop(){runP=false;$('pplay').textContent='Play';clearInterval(tmrP);if(PL)pDraw()}
function steer(d){if(!PL||PL.over)return;PL.nd=d;pGo()}
$('pplay').onclick=()=>{runP?pStop():pGo();cp.focus({preventScroll:true})};
$('prestart').onclick=()=>{pStop();pReset();cp.focus({preventScroll:true})};
$('prt').onchange=$('pex').onchange=()=>pDraw();
document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>steer(+b.dataset.dir));
addEventListener('keydown',e=>{if($('playWrap').hidden)return;const d={ArrowRight:0,d:0,D:0,ArrowDown:1,s:1,S:1,ArrowLeft:2,a:2,A:2,ArrowUp:3,w:3,W:3}[e.key];if(d===undefined)return;if(!runP&&document.activeElement!==cp)return;e.preventDefault();steer(d)});
{let sx=0,sy=0;cp.addEventListener('touchstart',e=>{const t=e.changedTouches[0];sx=t.clientX;sy=t.clientY},{passive:true});cp.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;steer(Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3))},{passive:true})}
function setMode(m){stopA();pStop();const pl=m==='play';$('duelWrap').hidden=pl;$('playWrap').hidden=!pl;$('mDuel').setAttribute('aria-pressed',!pl);$('mPlay').setAttribute('aria-pressed',pl);if(pl){pReset();cp.focus({preventScroll:true})}else drawAll()}
$('mDuel').onclick=()=>setMode('duel');$('mPlay').onclick=()=>setMode('play');
