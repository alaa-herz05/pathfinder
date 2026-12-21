/* Arena: one enemy chases Pac-Man, slowly, from node to node. Press Run (Pac-Man wanders) or Play (you steer). */
const TICK=320,CA=30,ARENAS=[];
class Arena{
  constructor(card,mode){
    this.card=card;this.mode=mode;this.col=mode==='greedy'?GR:AS;
    const q=r=>card.querySelector(`[data-role="${r}"]`);this.q=q;
    this.cv=q('cv');this.k=setup(this.cv,C*CA,R*CA);
    this.running=false;this.kind=null;this.timer=null;this.tickStart=0;this.dirty=true;
    this.resetAll();this.bind();ARENAS.push(this);
  }
  resetAll(){
    this.pause();this.pellets=new Set(OPEN.filter(i=>i!==9+7*C));
    this.st={plans:0,nodes:0,lastNodes:0,lastLen:0,lastOpt:0,steps:0,score:0};
    this.spawn();this.msg='Press Run to watch the enemy hunt a wandering Pac-Man, or Play to steer Pac-Man yourself.';this.update();
  }
  spawn(){
    this.pac={x:9,y:7,px:9,py:7,d:0,nd:0,prev:-1};this.en={x:1,y:13,px:1,py:13};
    this.grace=6;this.t=0;this.over=false;this.last=null;this.dirty=true;
  }
  bind(){
    const q=this.q;
    q('run').onclick=()=>this.running&&this.kind==='run'?this.pause():this.start('run');
    q('play').onclick=()=>{this.running&&this.kind==='play'?this.pause():this.start('play');this.cv.focus({preventScroll:true})};
    q('reset').onclick=()=>this.resetAll();
    q('route').onchange=q('explored').onchange=()=>{this.dirty=true};
    this.card.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>this.steer(+b.dataset.dir));
    let sx=0,sy=0;
    this.cv.addEventListener('touchstart',e=>{const t=e.changedTouches[0];sx=t.clientX;sy=t.clientY},{passive:true});
    this.cv.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;this.steer(Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3))},{passive:true});
  }
  start(kind){
    if(this.over){this.spawn()}
    if(kind==='play')for(const a of ARENAS)if(a!==this&&a.running&&a.kind==='play')a.pause();
    clearInterval(this.timer);this.kind=kind;this.running=true;this.tickStart=performance.now();
    this.timer=setInterval(()=>this.tick(),TICK);this.msg=kind==='run'?'Running: Pac-Man wanders and the enemy plans a new route every step.':'Playing: steer Pac-Man with the arrow keys, W A S D, a swipe or the buttons.';
    this.labels();this.update();
  }
  pause(){clearInterval(this.timer);this.timer=null;this.running=false;this.labels&&this.labels();this.dirty=true}
  labels(){this.q('run').textContent=this.running&&this.kind==='run'?'Pause':'Run';this.q('play').textContent=this.running&&this.kind==='play'?'Pause':'Play'}
  steer(d){if(this.over)this.spawn();this.pac.nd=d;if(!this.running||this.kind!=='play')this.start('play')}
  tick(){
    const s=this,p=s.pac,e=s.en;s.t++;s.tickStart=performance.now();
    p.px=p.x;p.py=p.y;e.px=e.x;e.py=e.y;
    const pi0=p.y*C+p.x;
    if(s.kind==='run'){
      if(s.t%4!==3){let o=nbr(pi0).filter(v=>v!==p.prev);if(!o.length)o=nbr(pi0);const n=o[Math.random()*o.length|0];p.prev=pi0;p.d=n%C>p.x?0:n%C<p.x?2:(n/C|0)>p.y?1:3;p.x=n%C;p.y=n/C|0;s.st.steps++}
    }else{
      const can=d=>!WALL[(p.y+D4[d][1])*C+p.x+D4[d][0]];
      if(can(p.nd))p.d=p.nd;
      if(can(p.d)){p.x+=D4[p.d][0];p.y+=D4[p.d][1];s.st.steps++}
    }
    const pi=p.y*C+p.x;
    if(s.pellets.delete(pi))s.st.score+=10;
    if(e.x===p.x&&e.y===p.y)return s.finish(true);
    const moves=s.kind==='run'||s.t%7!==6;
    if(s.grace>0)s.grace--;
    else if(moves){
      const ei=e.y*C+e.x,r=search(C,R,WALL,ei,pi,s.mode),o=s.mode==='astar'?r:search(C,R,WALL,ei,pi,'astar');
      s.last=r;s.st.plans++;s.st.nodes+=r.ex;s.st.lastNodes=r.ex;s.st.lastLen=r.path.length-1;s.st.lastOpt=o.path.length-1;
      if(r.path.length>1){e.x=r.path[1]%C;e.y=r.path[1]/C|0}
      if(e.x===p.x&&e.y===p.y)return s.finish(true);
    }
    if(!s.pellets.size)return s.finish(false);
    s.update();
  }
  finish(caught){
    this.over=true;this.pause();
    this.msg=caught?`Caught after ${this.st.steps} steps. The ${this.name()} visited ${this.st.nodes} nodes in total. Press Run or Play to chase again.`:'You cleared the maze! Press Run or Play to start again.';
    this.update();
  }
  name(){return this.mode==='greedy'?'Greedy enemy':'A* enemy'}
  update(){
    const s=this.st,q=this.q;
    q('status').textContent=this.msg;
    q('nodesNow').textContent=s.plans?s.lastNodes:'-';
    q('nodesTotal').textContent=s.nodes;
    q('plans').textContent=s.plans;
    q('avg').textContent=s.plans?(s.nodes/s.plans).toFixed(1):'-';
    q('costNow').textContent=s.plans?s.lastLen:'-';
    q('best').textContent=s.plans?s.lastOpt:'-';
    q('steps').textContent=s.steps;q('score').textContent=s.score;
    this.dirty=true;
  }
  render(alpha){
    const k=this.k,cs=CA,p=this.pac,e=this.en,mix=(a,b)=>a+(b-a)*alpha;
    maze(k,cs,WALL);
    if(this.last&&this.q('explored').checked&&!this.over){k.globalAlpha=.28;k.fillStyle=this.col;for(const i of this.last.seen)k.fillRect((i%C)*cs+4,(i/C|0)*cs+4,cs-8,cs-8);k.globalAlpha=1}
    k.fillStyle='#C9852B';k.strokeStyle=INK;k.lineWidth=1.5;
    for(const i of this.pellets){k.beginPath();k.arc((i%C+.5)*cs,((i/C|0)+.5)*cs,3,0,7);k.fill();k.stroke()}
    if(this.last&&this.q('route').checked&&!this.over)route(k,cs,this.last.path,this.col,5);
    const ex=(mix(e.px,e.x)+.5)*cs,ey=(mix(e.py,e.y)+.5)*cs,px=(mix(p.px,p.x)+.5)*cs,py=(mix(p.py,p.y)+.5)*cs;
    pacman(k,px,py,cs*.42,p.d,Math.floor((this.t+alpha)*2)%2?.12:.4);
    const lx=px-ex,ly=py-ey,m=Math.hypot(lx,ly)||1;
    ghost(k,ex,ey,cs*.4,this.col,lx/m,ly/m);
    if(!this.running||this.over){
      k.fillStyle='rgba(28,20,17,.74)';k.beginPath();k.roundRect(C*cs/2-170,R*cs/2-28,340,56,12);k.fill();
      k.fillStyle='#fff';k.font="700 19px 'Josefin Sans',Arial";k.textAlign='center';k.textBaseline='middle';
      k.fillText(this.over?(this.pellets.size?'Caught! Press Run or Play':'Maze cleared!'):this.t?'Paused':'Press Run or Play',C*cs/2,R*cs/2+1);
    }
  }
}
const D4=[[1,0],[0,1],[-1,0],[0,-1]];
function arenaFrame(){
  for(const a of ARENAS){
    if(a.running)a.render(Math.min(1,(performance.now()-a.tickStart)/TICK));
    else if(a.dirty){a.render(1);a.dirty=false}
  }
  requestAnimationFrame(arenaFrame);
}
addEventListener('keydown',e=>{
  const d={ArrowRight:0,d:0,D:0,ArrowDown:1,s:1,S:1,ArrowLeft:2,a:2,A:2,ArrowUp:3,w:3,W:3}[e.key];
  if(d===undefined)return;
  const a=ARENAS.find(x=>x.kind==='play'&&(x.running||document.activeElement===x.cv));
  if(!a)return;
  e.preventDefault();a.steer(d);
});
