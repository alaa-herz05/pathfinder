/* Live comparison on the current maze: nodes visited and route cost for both algorithms. */
function bar(label,g,a){
  const mx=Math.max(g,a,1);
  return `<div class="m"><div class="ml">${label}</div>
  <div class="br"><span style="width:${g/mx*100}%;background:var(--gr)"></span><em>Greedy: ${g}</em></div>
  <div class="br"><span style="width:${a/mx*100}%;background:var(--as)"></span><em>A*: ${a}</em></div></div>`;
}
function renderComparison(){
  const g=LAB.res.greedy,a=LAB.res.astar,box=document.getElementById('cmpLive'),txt=document.getElementById('cmpText');
  if(!g.path||!a.path){box.innerHTML='';txt.textContent='There is no route between the enemy and Pac-Man in this maze. Remove a wall to open one.';return}
  const lg=g.path.length-1,la=a.path.length-1;
  box.innerHTML=bar('Nodes visited',g.ex,a.ex)+bar('Route cost (moves)',lg,la);
  const dn=g.ex-a.ex,dl=lg-la;
  txt.textContent=`Greedy visited ${g.ex} nodes and A* visited ${a.ex}`+(dn<0?`, so Greedy visited ${-dn} fewer.`:dn>0?`, so A* visited ${dn} fewer here.`:`, the same number.`)+` Greedy’s route costs ${lg} moves and A*’s costs ${la}`+(dl>0?`, so Greedy’s route is ${dl} moves longer.`:`, the same.`);
}
