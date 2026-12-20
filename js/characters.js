/* Character cards, hero poster and team cards. */
/* characters */
const CAST=[['Pac-Man','Main character'],['Blinky','Enemy: Greedy'],['Pinky','Enemy: A*'],['Inky','Enemy'],['Clyde','Enemy']];
$('cast').innerHTML=CAST.map((c,i)=>`<figure><canvas data-i="${i}"></canvas><b>${c[0]}</b><span>${c[1]}</span></figure>`).join('');
document.querySelectorAll('#cast canvas').forEach(cv=>{const i=+cv.dataset.i,k=setup(cv,96,84);i===0?pacman(k,48,44,32,0,.4):ghost(k,48,42,32,GC[i-1],0,0)});
{const k=setup($('poster'),520,300);k.fillStyle='rgba(28,20,17,.12)';for(const x of[70,150,230,310,430]){k.beginPath();k.ellipse(x,262,x===430?46:32,8,0,0,7);k.fill()}
GC.forEach((c,i)=>ghost(k,70+i*80,205,34,c,1,0));pacman(k,430,200,46,0,.4);k.fillStyle='#C9852B';k.strokeStyle=INK;k.lineWidth=2;for(const x of[490,510]){k.beginPath();k.arc(x,205,5,0,7);k.fill();k.stroke()}}
const TEAM=[['ALAA HIRZALLAH','202410590',null],['MOHAMED ELSAYEDAHMAD','202410100','#E5382B'],['YOUSEF OBIDAT','202410138','#4FC8E8'],['EMRAN MAHAFDAH','202420288','#F59CC8']];
$('team').innerHTML=TEAM.map((m,i)=>`<figure class="mem"><canvas data-m="${i}"></canvas><b>${m[0]}</b><span>${m[1]}</span></figure>`).join('');
document.querySelectorAll('#team canvas').forEach(cv=>{const m=TEAM[+cv.dataset.m],k=setup(cv,110,96);k.fillStyle='rgba(28,20,17,.12)';k.beginPath();k.ellipse(55,86,34,7,0,0,7);k.fill();m[2]?ghost(k,55,48,36,m[2],0,.3):pacman(k,55,50,38,0,.4)});
