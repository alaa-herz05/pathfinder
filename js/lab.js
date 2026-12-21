/* The shared experiment: one maze, one enemy tile and one Pac-Man tile, searched by both algorithms. */
const LAB={walls:WALL.slice(),start:4+13*C,goal:11+5*C,res:null,tool:'start',listeners:[]};
function labRecompute(){
  LAB.res={greedy:search(C,R,LAB.walls,LAB.start,LAB.goal,'greedy',true),astar:search(C,R,LAB.walls,LAB.start,LAB.goal,'astar',true)};
  LAB.listeners.forEach(f=>f());
}
function labCell(e,cv){
  const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*C),y=Math.floor((e.clientY-r.top)/r.height*R);
  return x<0||y<0||x>=C||y>=R?-1:y*C+x;
}
let labPaint=null;
function labApply(i){
  if(i<0)return;
  const t=LAB.tool;
  if(t==='start'&&!LAB.walls[i]&&i!==LAB.goal)LAB.start=i;
  else if(t==='goal'&&!LAB.walls[i]&&i!==LAB.start)LAB.goal=i;
  else if(t==='wall'&&i!==LAB.start&&i!==LAB.goal){
    if(labPaint===null)labPaint=LAB.walls[i]?0:1;
    if(LAB.walls[i]===labPaint)return;
    LAB.walls[i]=labPaint;
  }else return;
  labRecompute();
}
function labBindCanvas(cv){
  cv.addEventListener('pointerdown',e=>{labPaint=null;cv.setPointerCapture(e.pointerId);cv.down=1;labApply(labCell(e,cv))});
  cv.addEventListener('pointermove',e=>{if(cv.down)labApply(labCell(e,cv))});
  cv.addEventListener('pointerup',()=>{cv.down=0;labPaint=null});
}
function labBindTools(){
  document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{
    LAB.tool=b.dataset.tool;
    document.querySelectorAll('[data-tool]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tool===LAB.tool));
  });
  document.querySelectorAll('[data-act="maze-reset"]').forEach(b=>b.onclick=()=>{LAB.walls=WALL.slice();LAB.start=4+13*C;LAB.goal=11+5*C;labRecompute()});
  document.querySelectorAll('[data-act="tricky"]').forEach(b=>b.onclick=()=>{
    let best=null;
    for(let t=0;t<400&&!best;t++){
      const open=[];for(let i=0;i<C*R;i++)if(!LAB.walls[i])open.push(i);
      const s=open[Math.random()*open.length|0],g=open[Math.random()*open.length|0];
      if(s===g)continue;
      const a=search(C,R,LAB.walls,s,g,'astar');
      if(!a.path||a.path.length<12)continue;
      const b2=search(C,R,LAB.walls,s,g,'greedy');
      if(b2.path&&b2.path.length>a.path.length)best=[s,g];
    }
    if(best){LAB.start=best[0];LAB.goal=best[1];labRecompute()}
  });
}
