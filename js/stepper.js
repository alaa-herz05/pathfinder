/* Step-by-step viewer: one algorithm, node by node, with an explanation of every step. */
const LC=30;
const hOf=(i)=>Math.abs(i%C-LAB.goal%C)+Math.abs((i/C|0)-(LAB.goal/C|0));
const xy=i=>`(${i%C}, ${i/C|0})`;
class Stepper{
  constructor(root,mode){
    this.root=root;this.mode=mode;this.col=mode==='greedy'?GR:AS;this.step=0;this.timer=null;
    const q=r=>root.querySelector(`[data-role="${r}"]`);this.q=q;
    this.cv=q('cv');this.k=setup(this.cv,C*LC,R*LC);labBindCanvas(this.cv);
    q('next').onclick=()=>{this.stop();this.go(this.step+1)};
    q('back').onclick=()=>{this.stop();this.go(this.step-1)};
    q('reset').onclick=()=>{this.stop();this.go(0)};
    q('auto').onclick=()=>this.timer?this.stop():this.play();
    LAB.listeners.push(()=>{this.stop();this.step=0;this.render()});
  }
  get res(){return LAB.res[this.mode]}
  go(n){this.step=Math.max(0,Math.min(n,this.res.ex));this.render()}
  play(){
    if(this.step>=this.res.ex)this.step=0;
    this.q('auto').textContent='Pause';
    this.timer=setInterval(()=>{if(this.step>=this.res.ex){this.stop();return}this.go(this.step+1)},1000);
  }
  stop(){clearInterval(this.timer);this.timer=null;this.q('auto').textContent='Play slowly'}
  frontier(k){
    const res=this.res,latest=new Map();
    for(const e of res.ev){if(e[0]>k)break;latest.set(e[1],e)}
    const out=[];
    for(const[v,e]of latest){
      if(res.ord[v]>=0&&res.ord[v]<k)continue;
      const h=hOf(v),g=e[2];
      out.push({v,g,h,f:this.mode==='greedy'?h:g+h});
    }
    out.sort((a,b)=>a.f-b.f||a.h-b.h);
    return out;
  }
  describe(k,front){
    const res=this.res,tot=res.ex,g=this.mode==='greedy';
    if(k===0)return `Start. The enemy’s tile ${xy(LAB.start)} is the only tile in the open list. Press <b>Next node</b> to take it.`;
    const u=res.seen[k-1],h=hOf(u);
    let t=g?`<b>Node ${k}.</b> The open tile with the lowest h is ${xy(u)}, so it is visited. h = ${h}.`
            :`<b>Node ${k}.</b> The open tile with the lowest f is ${xy(u)}, so it is visited. g = ${res.gs[u]}, h = ${h}, f = ${res.gs[u]+h}.`;
    if(u===LAB.goal)return t+` This is Pac-Man’s tile, so the search stops. Route found: <b>${res.path.length-1} moves</b>, after visiting <b>${k} nodes</b>.`;
    const added=res.ev.filter(e=>e[0]===k&&Math.abs(e[1]%C-u%C)+Math.abs((e[1]/C|0)-(u/C|0))===1);
    if(added.length)t+=` Its free neighbours go into the open list: ${added.map(e=>`${xy(e[1])} (${g?`h = ${hOf(e[1])}`:`f = ${e[2]+hOf(e[1])}`})`).join(', ')}.`;
    else t+=' All its neighbours are already known or blocked.';
    if(k===tot&&!res.path)t+=' The open list is empty: there is no route.';
    return t;
  }
  render(){
    const k=this.k,cs=LC,res=this.res,tot=res.ex,st=Math.min(this.step,tot),col=this.col,gm=this.mode==='greedy';
    const cx=i=>(i%C+.5)*cs,cy=i=>((i/C|0)+.5)*cs;
    maze(k,cs,LAB.walls);
    for(let j=0;j<st;j++){const i=res.seen[j];k.globalAlpha=.2+.4*j/Math.max(tot,1);k.fillStyle=col;k.fillRect(cx(i)-cs/2+2,cy(i)-cs/2+2,cs-4,cs-4)}
    k.globalAlpha=1;
    const front=this.frontier(st);
    k.lineWidth=2;k.strokeStyle=INK;k.fillStyle='#fff';
    for(const f of front){k.beginPath();k.arc(cx(f.v),cy(f.v),cs*.22,0,7);k.fill();k.stroke()}
    if(front.length){const b=front[0];k.strokeStyle=col;k.lineWidth=4;k.beginPath();k.arc(cx(b.v),cy(b.v),cs*.34,0,7);k.stroke()}
    if(st>0){const u=res.seen[st-1];k.fillStyle='#F6BE2C';k.strokeStyle=INK;k.lineWidth=3;k.beginPath();k.roundRect(cx(u)-cs/2+1,cy(u)-cs/2+1,cs-2,cs-2,6);k.fill();k.stroke()}
    let p=null;
    if(st>=tot&&res.path)p=res.path;else if(st>0){p=[];let u=res.seen[st-1];while(u>=0){p.unshift(u);u=res.pc[u]}}
    if(p&&p.length>1)route(k,cs,p,col,st>=tot?5:3);
    k.font='700 11px Arial';k.textAlign='center';k.textBaseline='middle';k.lineWidth=3;
    for(let j=0;j<st;j++){const i=res.seen[j];k.strokeStyle=j===st-1?'#F6BE2C':PAPER;k.fillStyle=INK;k.strokeText(j+1,cx(i),cy(i));k.fillText(j+1,cx(i),cy(i))}
    ghost(k,cx(LAB.start),cy(LAB.start),cs*.4,col,1,0);
    pacman(k,cx(LAB.goal),cy(LAB.goal),cs*.4,0,.35);
    const q=this.q,done=st>=tot;
    q('visited').textContent=`${st} of ${tot}`;
    q('frontier').textContent=front.length;
    q('cost').textContent=done&&res.path?`${res.path.length-1} moves`:done?'no route':'searching';
    q('explain').innerHTML=this.describe(st,front);
    const rows=front.slice(0,6).map((f,i)=>gm?`<tr class="${i?'':'first'}"><td>${xy(f.v)}</td><td>${f.h}</td></tr>`:`<tr class="${i?'':'first'}"><td>${xy(f.v)}</td><td>${f.g}</td><td>${f.h}</td><td>${f.f}</td></tr>`).join('');
    q('open').innerHTML=(gm?'<thead><tr><th>Tile</th><th>h</th></tr></thead>':'<thead><tr><th>Tile</th><th>g</th><th>h</th><th>f</th></tr></thead>')+`<tbody>${rows||'<tr><td colspan="4">empty</td></tr>'}</tbody>`;
  }
}
