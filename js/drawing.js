/* Cartoon drawing helpers: canvas setup, Pac-Man, ghosts, maze and routes. */
/* drawing */
function setup(cv,w,h){cv.width=w*DPR;cv.height=h*DPR;const k=cv.getContext('2d');k.setTransform(DPR,0,0,DPR,0,0);k.lineJoin='round';k.lineCap='round';cv.k=k;return k}
function pacman(k,x,y,r,d,m){const a=d*Math.PI/2;k.fillStyle='#F6BE2C';k.strokeStyle=INK;k.lineWidth=3;k.beginPath();k.moveTo(x,y);k.arc(x,y,r,a+m,a+2*Math.PI-m);k.closePath();k.fill();k.stroke();
const ea=Math.cos(a)>=0?a-1:a+1,ex=x+Math.cos(ea)*r*.45,ey=y+Math.sin(ea)*r*.45;k.fillStyle='#fff';k.beginPath();k.ellipse(ex,ey,r*.17,r*.22,0,0,7);k.fill();k.lineWidth=2;k.stroke();k.fillStyle=INK;k.beginPath();k.arc(ex+Math.cos(a)*r*.06,ey+Math.sin(a)*r*.06,r*.08,0,7);k.fill()}
function ghost(k,x,y,r,c,lx,ly){k.fillStyle=c;k.strokeStyle=INK;k.lineWidth=3;k.beginPath();k.arc(x,y,r,Math.PI,0);k.lineTo(x+r,y+r*.95);[[.66,.6],[.33,.95],[0,.6],[-.33,.95],[-.66,.6],[-1,.95]].forEach(([a,b])=>k.lineTo(x+r*a,y+r*b));k.closePath();k.fill();k.stroke();
for(const s of[-1,1]){const ex=x+s*r*.38,ey=y-r*.15;k.fillStyle='#fff';k.lineWidth=2;k.beginPath();k.ellipse(ex,ey,r*.26,r*.34,0,0,7);k.fill();k.stroke();k.fillStyle=INK;k.beginPath();k.arc(ex+lx*r*.12,ey+ly*r*.14,r*.12,0,7);k.fill()}}
function maze(k,cs,W){k.fillStyle=PAPER;k.fillRect(0,0,C*cs,R*cs);k.fillStyle=BLUE;
for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(W[y*C+x])k.fillRect(x*cs,y*cs,cs,cs);
k.strokeStyle=INK;k.lineWidth=3;k.beginPath();const w=(x,y)=>x<0||y<0||x>=C||y>=R||W[y*C+x];
for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(W[y*C+x]){const X=x*cs,Y=y*cs;
if(y>0&&!w(x,y-1)){k.moveTo(X,Y);k.lineTo(X+cs,Y)}if(y<R-1&&!w(x,y+1)){k.moveTo(X,Y+cs);k.lineTo(X+cs,Y+cs)}
if(x>0&&!w(x-1,y)){k.moveTo(X,Y);k.lineTo(X,Y+cs)}if(x<C-1&&!w(x+1,y)){k.moveTo(X+cs,Y);k.lineTo(X+cs,Y+cs)}}k.stroke()}
function route(k,cs,p,col,w,dash){k.lineCap='round';k.setLineDash(dash||[]);for(const[c,l]of[[INK,w+4],[col,w]]){k.strokeStyle=c;k.lineWidth=l;k.beginPath();p.forEach((i,j)=>{const X=(i%C+.5)*cs,Y=((i/C|0)+.5)*cs;j?k.lineTo(X,Y):k.moveTo(X,Y)});k.stroke()}k.setLineDash([]);k.lineWidth=3}
