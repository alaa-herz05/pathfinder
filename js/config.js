/* Shared settings: the Pac-Man maze, colours and small helpers. */
const MAP=["###################","#........#........#","#.###.##.#.##.###.#","#.................#","#.###.#.###.#.###.#","#.....#.....#.....#","#####.###.###.#####","#.................#","#.###.#.###.#.###.#","#.#...#.....#...#.#","#.#.###.###.###.#.#","#.................#","#.##.#########.##.#","#.................#","###################"];
const R=MAP.length,C=MAP[0].length,D=[[1,0],[-1,0],[0,1],[0,-1]],DPR=2;
const WALL=new Uint8Array(R*C);MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')WALL[y*C+x]=1}));
const INK='#1C1411',PAPER='#F6EBCB',BLUE='#8FBBD0',GR='#7C3AA8',AS='#1F7A3C',GC=['#E5382B','#F59CC8','#4FC8E8','#F5A02B'];
const $=id=>document.getElementById(id),ix=p=>p.y*C+p.x;
const OPEN=[];for(let i=0;i<C*R;i++)if(!WALL[i])OPEN.push(i);
const nbr=i=>D.map(([dx,dy])=>i+dy*C+dx).filter(v=>!WALL[v]);
const GHOST={greedy:GR,astar:AS},LABEL={greedy:'Greedy',astar:'A*'};
