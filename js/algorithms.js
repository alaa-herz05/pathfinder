/* The two search algorithms: Greedy Best-First Search and A* (shared priority queue). */
class Heap{constructor(){this.a=[]}get size(){return this.a.length}
push(k,v){const a=this.a;a.push([k,v]);let i=a.length-1;while(i>0){const p=(i-1)>>1;if(a[p][0]<=a[i][0])break;[a[p],a[i]]=[a[i],a[p]];i=p}}
pop(){const a=this.a,t=a[0],l=a.pop();if(a.length){a[0]=l;let i=0;for(;;){let m=i,L=2*i+1,Q=L+1;if(L<a.length&&a[L][0]<a[m][0])m=L;if(Q<a.length&&a[Q][0]<a[m][0])m=Q;if(m===i)break;[a[m],a[i]]=[a[i],a[m]];i=m}}return t}}
function search(W,H,blk,s,g,mode,trace){
const t0=performance.now(),N=W*H,gs=new Float64Array(N).fill(Infinity),par=new Int32Array(N).fill(-1),cl=new Uint8Array(N),ord=new Int32Array(N).fill(-1),disc=new Int32Array(N).fill(-1),pc=new Int32Array(N).fill(-1),seen=[],ev=trace?[[0,s,0]]:null;
const gx=g%W,gy=(g/W)|0,h=i=>Math.abs(i%W-gx)+Math.abs(((i/W)|0)-gy);
const hp=new Heap();gs[s]=0;disc[s]=0;hp.push(0,s);let found=false;
while(hp.size){const u=hp.pop()[1];if(cl[u])continue;cl[u]=1;ord[u]=seen.length;pc[u]=par[u];seen.push(u);if(u===g){found=true;break}
const ux=u%W,uy=(u/W)|0;
for(const[dx,dy]of D){const x=ux+dx,y=uy+dy;if(x<0||y<0||x>=W||y>=H)continue;const v=y*W+x;if(blk[v]||cl[v])continue;
if(mode==='greedy'){if(par[v]<0&&v!==s){par[v]=u;gs[v]=gs[u]+1;disc[v]=seen.length;hp.push(h(v)*1e4,v);if(ev)ev.push([seen.length,v,gs[v]])}}
else{const ng=gs[u]+1;if(ng<gs[v]){gs[v]=ng;par[v]=u;if(disc[v]<0)disc[v]=seen.length;hp.push((ng+h(v))*1e4+h(v),v);if(ev)ev.push([seen.length,v,ng])}}}}
let path=null;if(found){path=[g];while(path[0]!==s)path.unshift(par[path[0]])}
return{path,ex:seen.length,us:(performance.now()-t0)*1000,seen,ord,disc,pc,gs,ev}}
