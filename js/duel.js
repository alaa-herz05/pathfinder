/* Arena, duel mode: two enemies hunt the same wandering Pac-Man. */
/* arena: two enemies hunt the same wandering Pac-Man */
const CS=28,CAP=400,ES=1+13*C,SEED0=Math.floor(Math.random()*90000)+1;
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const OPEN=[];for(let i=0;i<C*R;i++)if(!WALL[i])OPEN.push(i);
const nbr=i=>D.map(([dx,dy])=>i+dy*C+dx).filter(v=>!WALL[v]);
function traj(seed){const r=mulb(seed),far=OPEN.filter(i=>Math.abs(i%C-ES%C)+Math.abs((i/C|0)-(ES/C|0))>=12);let p=far[r()*far.length|0],prev=-1;const T=[p];
for(let t=0;t<CAP+2;t++){let o=nbr(p).filter(v=>v!==prev);if(!o.length)o=nbr(p);const n=o[r()*o.length|0];prev=p;p=n;T.push(p)}return T}
const mkP=(mode,id,col)=>{const cv=$(id);return{mode,cv,k:setup(cv,C*CS,R*CS),col,e:ES,pe:ES,caught:0,at:0,last:null}};
const P=[mkP('greedy','cg','#E5382B'),mkP('astar','ca','#F59CC8')];
const z=()=>({plans:0,ne:0,len:0,opt:0,us:0,longer:0});
let acc,board,T,m,t,vis,pdir,round,wait,runA=false,timerA;
function resetAll(){acc={greedy:z(),astar:z()};board={rounds:0,g:0,a:0,tie:0,steps:{greedy:0,astar:0}};round=0;newRound();stats()}
function newRound(){T=traj(SEED0+round);m=0;t=0;vis=new Set([T[0]]);pdir=0;wait=0;for(const p of P){p.e=ES;p.pe=ES;p.caught=0;p.at=0;p.last=null}drawAll();hud()}
function hud(){for(const p of P){const id=p.mode==='greedy'?'sg2':'sa2';$(id).textContent=p.caught?`Caught Pac-Man in ${p.at} steps`:`Hunting. Step ${t}`}$('rd').textContent=`Round ${round+1}`}
function endRound(){let a=P[0],b=P[1];for(const p of P)if(!p.caught)p.at=CAP;board.rounds++;board.steps.greedy+=a.at;board.steps.astar+=b.at;if(a.at<b.at)board.g++;else if(b.at<a.at)board.a++;else board.tie++;round++;wait=8;stats()}
function tick(){if(wait>0){wait--;if(!wait)newRound();return}
if(P.every(p=>p.caught)||t>=CAP){endRound();return}
let pac=T[m];
for(const p of P){if(p.caught)continue;if(p.e===pac){p.caught=1;p.at=t;continue}
const r=search(C,R,WALL,p.e,pac,p.mode);if(!r.path)continue;const o=p.mode==='astar'?r:search(C,R,WALL,p.e,pac,'astar'),a=acc[p.mode];
a.plans++;a.ne+=r.ex;a.len+=r.path.length-1;a.opt+=o.path.length-1;a.us+=r.us;if(r.path.length>o.path.length)a.longer++;
p.last=r;p.pe=p.e;p.e=r.path[1];if(p.e===pac){p.caught=1;p.at=t+1}}
if(t%4!==3){const pp=pac;m++;pac=T[m];vis.add(pac);const dx=pac%C-pp%C,dy=(pac/C|0)-(pp/C|0);pdir=dx>0?0:dx<0?2:dy>0?1:3;
for(const p of P)if(!p.caught&&(p.e===pac||(pac===p.pe&&p.e===pp))){p.caught=1;p.at=t+1}}
t++;drawAll();hud();stats()}
function drawPanel(p){const k=p.k,cs=CS,col=p.mode==='astar'?AS:GR;maze(k,cs,WALL);
if(p.last&&$('ex').checked&&!p.caught){k.globalAlpha=.3;k.fillStyle=col;for(const i of p.last.seen)k.fillRect((i%C)*cs+4,(i/C|0)*cs+4,cs-8,cs-8);k.globalAlpha=1}
k.fillStyle='#C9852B';k.strokeStyle=INK;k.lineWidth=1.5;for(const i of OPEN)if(i!==ES&&!vis.has(i)){k.beginPath();k.arc((i%C+.5)*cs,((i/C|0)+.5)*cs,3,0,7);k.fill();k.stroke()}
if(p.last&&!p.caught)route(k,cs,p.last.path,col,5);
const pc=T[m],px=(pc%C+.5)*cs,py=((pc/C|0)+.5)*cs;pacman(k,px,py,cs*.42,pdir,(t+m)%2?.12:.4);
let lx=pc%C-p.e%C,ly=(pc/C|0)-(p.e/C|0);const mm=Math.hypot(lx,ly)||1;ghost(k,(p.e%C+.5)*cs,((p.e/C|0)+.5)*cs,cs*.4,p.col,lx/mm,ly/mm);
if(p.caught){k.fillStyle=RED;k.strokeStyle=INK;k.lineWidth=3;k.beginPath();k.roundRect(C*cs/2-110,R*cs/2-24,220,48,12);k.fill();k.stroke();k.fillStyle='#fff';k.font="700 20px 'Josefin Sans',Arial";k.textAlign='center';k.textBaseline='middle';k.fillText(`Caught in ${p.at} steps`,C*cs/2,R*cs/2+1)}}
const RED='#D6382B';
function drawAll(){P.forEach(drawPanel)}
function bar2(l,g,a,d=1){const f=v=>+v.toFixed(d),G=f(g),A=f(a),mx=Math.max(G,A,1e-9);return`<div class="m"><div class="ml">${l}</div><div class="br"><span style="width:${G/mx*100}%;background:var(--gr)"></span><em>${G}</em></div><div class="br"><span style="width:${A/mx*100}%;background:var(--as)"></span><em>${A}</em></div></div>`}
function stats(){const g=acc.greedy,a=acc.astar,av=(x,k)=>x.plans?x[k]/x.plans:0,n=board.rounds||1;
$('lt2').innerHTML=bar2('Steps to catch Pac-Man (average per round)',board.steps.greedy/n,board.steps.astar/n)+bar2('Nodes expanded per plan',av(g,'ne'),av(a,'ne'))+bar2('Route length per plan (moves)',av(g,'len'),av(a,'len'))+bar2('Planning time per plan (microseconds)',av(g,'us'),av(a,'us'));
$('bd').innerHTML=`<span>Rounds finished: ${board.rounds}</span><span>Blinky (Greedy) caught first: ${board.g}</span><span>Pinky (A*) caught first: ${board.a}</span><span>Ties: ${board.tie}</span><span>Routes longer than the shortest: Greedy ${g.plans?Math.round(100*g.longer/g.plans):0}%, A* ${a.plans?Math.round(100*a.longer/a.plans):0}%</span>`}
function go(){runA=true;$('play').textContent='Pause';timerA=setInterval(tick,110)}
function stopA(){runA=false;$('play').textContent='Play';clearInterval(timerA)}
$('play').onclick=()=>runA?stopA():go();
$('restart').onclick=()=>{stopA();resetAll()};
$('ex').onchange=drawAll;
