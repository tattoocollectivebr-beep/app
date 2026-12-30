/* Corpo: coloca a arte na pele, acompanha o contorno e deixa arrastar com o dedo.
   Uso: Corpo.abrir(canvas, estado, aoMudar). estado = {arte, url, v, x, y, cm, r} */
window.Corpo=(()=>{
const VH=990,VN=['Frente','Lado esquerdo','Costas','Lado direito'];
/* cada modelo: largura das 4 vistas, pixels por cm, prefixo dos arquivos, lugares [vista,x,y,cm] */
const MODELOS={
 mulher:{VW:[341,341,341,341],PC:5.5,p:'f',lado:[201,330],inicio:'Antebraço',L:{Ombro:[1,202,240,9],'Braço':[1,201,325,10],'Antebraço':[1,188,440,10],Punho:[1,157,503,5],Colo:[0,170,233,12],'Abdômen':[0,170,384,9],Nuca:[2,172,184,7],Costas:[2,170,257,16],Coxa:[1,186,650,14],Panturrilha:[2,125,785,11],Tornozelo:[1,202,890,5]},
  faixas:[[285,'Ombro'],[385,'Braço'],[485,'Antebraço'],[590,'Punho'],[725,'Coxa'],[870,'Panturrilha'],[991,'Tornozelo']]},
 homem:{VW:[408,222,409,222],PC:5.24,p:'h',lado:[118,300],inicio:'Peito',L:{Peito:[0,160,262,14],Ombro:[0,97,250,11],'Braço':[0,86,325,12],'Antebraço':[0,64,425,12],Punho:[0,47,486,5],'Abdômen':[0,203,365,14],Costas:[2,204,290,26],Nuca:[2,204,180,7],Panturrilha:[2,135,755,14],Tornozelo:[1,147,893,6]},
  faixas:[[290,'Ombro'],[375,'Braço'],[480,'Antebraço'],[600,'Punho'],[860,'Panturrilha'],[991,'Tornozelo']]}};
let VW,PC,M,MOD='';const LUGARES={};
const bmp=async u=>{try{return await createImageBitmap(await (await fetch(u)).blob())}catch(e){const i=new Image();i.src=u;await i.decode();return i}};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const ARTC={},GUARDA={};let IMG,MSK;
function modelo(n){if(n===MOD)return;MOD=n;M=MODELOS[n];VW=M.VW;PC=M.PC;({IMG,MSK}=GUARDA[n]||(GUARDA[n]={IMG:{},MSK:[]}));for(const k in LUGARES)delete LUGARES[k];Object.assign(LUGARES,M.L)}
const need=async v=>IMG[v]||(IMG[v]=await bmp(`${M.p}v${v}.webp`));
const mask=async v=>{if(MSK[v])return MSK[v];const b=await bmp(`${M.p}m${v}.png`),c=mk(VW[v],VH),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(b,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data,m=new Uint8Array(c.width*c.height);for(let i=0;i<m.length;i++)m[i]=d[i*4];return MSK[v]=m};
const pack=c=>{const x=c.getContext('2d',{willReadFrequently:true}),W=c.width,H=c.height,d=x.getImageData(0,0,W,H).data;let a=W,b=0,t=H,e=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=(j*W+i)*4;if(d[q]+d[q+1]+d[q+2]<690){if(i<a)a=i;if(i>b)b=i;if(j<t)t=j;if(j>e)e=j}}if(b<=a||e<=t){a=t=0;b=W-1;e=H-1}
 const w=b-a+1,h=e-t+1,mips=[];let s=mk(w+4,h+4),y=s.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,s.width,s.height);y.drawImage(c,a,t,w,h,2,2,w,h);const thumb=s.toDataURL('image/png');
 for(let q=0;q<5&&s.width>24&&s.height>12||!q;q++){mips.push({w:s.width,h:s.height,d:s.getContext('2d').getImageData(0,0,s.width,s.height).data});const n=mk(s.width/2,s.height/2),z=n.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(s,0,0,n.width,n.height);s=n}return{mips,thumb}};
const mv=(v,X,Y)=>{const i=X|0,j=Y|0;return i<0||j<0||i>=VW[v]||j>=VH||!MSK[v]?0:MSK[v][j*VW[v]+i]/255};
function limb(v,ax,ay,R){const m=MSK[v],W=VW[v],y0=Math.max(0,Math.floor(ay-R)),y1=Math.min(VH-1,Math.ceil(ay+R)),L=[],Q=[];
 const run=(y,c)=>{const on=i=>m[y*W+i]>110;let i=Math.round(c);if(i<0||i>=W)return null;if(!on(i)){let k=0;for(k=1;k<16;k++){if(i-k>=0&&on(i-k)){i-=k;break}if(i+k<W&&on(i+k)){i+=k;break}}if(k===16)return null}let l=i,q=i;while(l>0&&on(l-1))l--;while(q<W-1&&on(q+1))q++;return[l,q+1]};
 const y=Math.min(y1,Math.max(y0,Math.round(ay))),a=run(y,ax)||[ax-20,ax+20];L[y]=a;for(const s of[1,-1]){let p=a;for(let j=y+s;j>=y0&&j<=y1;j+=s){const n=run(j,(p[0]+p[1])/2);if(n){const w=p[1]-p[0],z=n[1]-n[0];if(z<w*1.18+2&&z>w*.72-2)p=n}L[j]=p}}
 for(let j=y0;j<=y1;j++){let l=0,q=0,n=0;for(let k=-7;k<=7;k++)if(L[j+k]){l+=L[j+k][0];q+=L[j+k][1];n++}Q[j]=[(l+q)/2/n,(q-l)/2/n]}
 const w=Q[y][1],t=w<38?1:w>75?.15:1-.85*(w-38)/37;return{Q,y0,y1,t,c:Q[y][0],w}}
function ink(x,l,C,cw,ch){const A=ARTC[l.a];if(!A)return;const v=l.v,big=Math.max(A.mips[0].w,A.mips[0].h),R=l.cm*PC*.72+4,G=limb(v,l.x,l.y,R),ex=R*(1+.6*G.t);
 const X0=Math.max(0,Math.floor((l.x-ex-C.ox)*C.f)),X1=Math.min(cw,Math.ceil((l.x+ex-C.ox)*C.f)),Y0=Math.max(0,Math.floor((l.y-R-C.oy)*C.f)),Y1=Math.min(ch,Math.ceil((l.y+R-C.oy)*C.f));if(X1<=X0||Y1<=Y0)return;
 const ratio=big/(l.cm*PC*C.f);let q=0;while(q<A.mips.length-1&&ratio/2**q>1.6)q++;const M=A.mips[q],k=Math.max(M.w,M.h)/(l.cm*PC),d=x.getImageData(X0,Y0,X1-X0,Y1-Y0),o=d.data,co=Math.cos(-l.r*Math.PI/180),si=Math.sin(-l.r*Math.PI/180),ms=MSK[v],W=VW[v];
 const wrap=(e,w)=>{const u=Math.max(-.985,Math.min(.985,e/w));return e*(1-G.t)+Math.asin(u)*w*G.t},s0=wrap(l.x-G.c,G.w);
 for(let j=Y0;j<Y1;j++){const Y=j/C.f+C.oy,row=G.Q[Math.max(G.y0,Math.min(G.y1,Math.round(Y)))],c=G.c*(1-G.t)+row[0]*G.t,w=G.t<1?G.w*(1-G.t)+row[1]*G.t:row[1],dy=Y-l.y;
  for(let i=X0;i<X1;i++){const X=i/C.f+C.ox,dx=wrap(X-c,w)-s0,u=(dx*co-dy*si)*k+M.w/2-.5,z=(dx*si+dy*co)*k+M.h/2-.5;if(u<0||z<0||u>=M.w-1||z>=M.h-1)continue;
   const mx=X-.5,my=Y-.5,a=mx|0,b=my|0;if(mx<0||my<0||a>=W-1||b>=VH-1)continue;const fx=mx-a,fy=my-b,p=b*W+a,mm=((ms[p]*(1-fx)+ms[p+1]*fx)*(1-fy)+(ms[p+W]*(1-fx)+ms[p+W+1]*fx)*fy)/255;if(mm<.02)continue;
   const e=u|0,g=z|0,h=u-e,n=z-g,s=(g*M.w+e)*4,D=((j-Y0)*(X1-X0)+i-X0)*4,op=.9*mm;
   for(let r=0;r<3;r++){const t=((M.d[s+r]*(1-h)+M.d[s+4+r]*h)*(1-n)+(M.d[s+M.w*4+r]*(1-h)+M.d[s+M.w*4+4+r]*h)*n)/255;o[D+r]*=1-op+op*(.07+.93*t)}}}
 x.putImageData(d,X0,Y0)}
async function arte(k,u){const id=k==='minha'?'minha'+u.length:u||k;if(ARTC[id])return id;const b=await bmp(u),c=mk(b.width,b.height),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0);ARTC[id]=pack(c);return id}
let E,cv,muda,cam={z:2.7,x:0,y:0},CC,raf=0,marca=false,id,G=null,andou=0;const P=new Map();
const vista=(w,h,c)=>{const f=h/1010*c.z,a=w/f,b=h/f,W=VW[E.v],x=a>=W?W/2:Math.min(W-a/2,Math.max(a/2,c.x)),y=b>=VH?VH/2:Math.min(VH-b/2,Math.max(b/2,c.y));return{f,ox:x-a/2,oy:y-b/2}};
function pinta(c,k,m){const x=c.getContext('2d',{willReadFrequently:true}),w=c.width,h=c.height,C=vista(w,h,k),W=VW[E.v]*C.f,l=-C.ox*C.f,t=-C.oy*C.f;x.fillStyle='#110e0c';x.fillRect(0,0,w,h);x.imageSmoothingQuality='high';if(IMG[E.v])x.drawImage(IMG[E.v],l,t,W,VH*C.f);
 if(MSK[E.v]&&ARTC[id])ink(x,{...E,a:id},C,w,h);
 const e=Math.min(26,VW[E.v]*.12)*C.f;for(const[p,q]of[[l-1,l+e],[l+W+1,l+W-e]]){const g=x.createLinearGradient(p,0,q,0);g.addColorStop(0,'#110e0c');g.addColorStop(1,'#110e0c00');x.fillStyle=g;x.fillRect(Math.min(p,q),0,e+2,h)}
 if(m&&ARTC[id]){const a=ARTC[id].mips[0],s=E.cm*PC/Math.max(a.w,a.h)*C.f;x.save();x.translate((E.x-C.ox)*C.f,(E.y-C.oy)*C.f);x.rotate(E.r*Math.PI/180);x.strokeStyle='#f4f1ea';x.lineWidth=2;x.setLineDash([8,8]);x.strokeRect(-a.w*s/2-6,-a.h*s/2-6,a.w*s+12,a.h*s+12);x.restore()}return C}
const pintar=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(!cv?.isConnected)return;const p=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*p),h=Math.round(cv.clientHeight*p);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}CC=pinta(cv,cam,marca);CC.p=p})};
const pt=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*CC.p/CC.f+CC.ox,(e.clientY-b.top)*CC.p/CC.f+CC.oy]};
const dois=()=>{const[a,b]=[...P.values()];return[Math.hypot(a.x-b.x,a.y-b.y),Math.atan2(b.y-a.y,b.x-a.x)]};
const foco=()=>{cam.x=E.x;cam.y=E.y};
async function carregar(){const v=E.v;await Promise.all([need(v),mask(v),arte(E.arte,E.url).then(i=>id=i)]);pintar()}
function gestos(c){
 c.addEventListener('pointerdown',e=>{if(!CC)return;try{c.setPointerCapture(e.pointerId)}catch(x){}P.set(e.pointerId,{x:e.clientX,y:e.clientY});andou=0;if(P.size===2){const[d,a]=dois();G={dois:1,d,a,cm:E.cm,r:E.r};marca=true;return pintar()}
  const[x,y]=pt(e);if(Math.hypot(E.x-x,E.y-y)<Math.max(E.cm*PC*.55,16)){G={arrasta:1,dx:E.x-x,dy:E.y-y};marca=true;pintar()}else G={anda:1,cx:cam.x,cy:cam.y,sx:e.clientX,sy:e.clientY}});
 c.addEventListener('pointermove',e=>{const q=P.get(e.pointerId);if(!q||!G)return;andou+=Math.abs(e.clientX-q.x)+Math.abs(e.clientY-q.y);q.x=e.clientX;q.y=e.clientY;
  if(G.dois&&P.size>1){const[d,a]=dois();E.cm=Math.max(3,Math.min(E.max||35,G.cm*d/G.d));E.r=((G.r+(a-G.a)*180/Math.PI+540)%360+360)%360-180;muda();pintar()}
  else if(G.arrasta){const[x,y]=pt(e),X=x+G.dx,Y=y+G.dy;if(mv(E.v,X,Y)>.4){E.x=X;E.y=Y}else if(mv(E.v,X,E.y)>.4)E.x=X;else if(mv(E.v,E.x,Y)>.4)E.y=Y;pintar()}
  else if(G.anda){const k=CC.p/CC.f;cam.x=G.cx-(e.clientX-G.sx)*k;cam.y=G.cy-(e.clientY-G.sy)*k;pintar()}});
 const fim=e=>{if(!P.delete(e.pointerId))return;if(G?.anda&&andou<8&&e.type==='pointerup'){const[x,y]=pt(e);if(mv(E.v,x,y)>.4){E.x=x;E.y=y}}if(!P.size||G?.dois)G=null;if(!P.size){marca=false;const C=vista(c.width,c.height,cam);cam.x=C.ox+c.width/C.f/2;cam.y=C.oy+c.height/C.f/2}muda(true);pintar()};
 c.addEventListener('pointerup',fim);c.addEventListener('pointercancel',fim);
 c.addEventListener('keydown',e=>{const k={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[e.key];if(k){e.preventDefault();if(mv(E.v,E.x+k[0],E.y+k[1])>.4){E.x+=k[0];E.y+=k[1];pintar();muda(true)}}})}
return{LUGARES,VN,
 modelo,
 abrir(c,e,f){modelo(e.modelo||'mulher');const nova=!E||E!==e;E=e;cv=c;muda=f;P.clear();G=null;if(nova)foco();gestos(c);return carregar()},
 ir(e,n){modelo(e.modelo||'mulher');const[v,x,y,cm]=LUGARES[n];Object.assign(e,{v,x,y,r:0,lugar:n,cm});cam.z=cm<9?3.4:cm>20?2:2.7;cam.x=x;cam.y=y},
 vista(e,d){e.v=(e.v+d+4)%4;const n=Object.keys(LUGARES).find(k=>LUGARES[k][0]===e.v),q=n?LUGARES[n]:[e.v,...M.lado];Object.assign(e,{x:q[1],y:q[2],lugar:n||'Braço'});foco()},
 zoom(k){cam.z=Math.max(1,Math.min(5,cam.z*k));if(k>1)foco();pintar()},pintar,
 /* nome do lugar mais próximo de onde a arte parou */
 nome(e){if(e.v===3||!Object.values(LUGARES).some(l=>l[0]===e.v))return M.faixas.find(f=>e.y<f[0])[1];let b='',m=1e9;for(const n in LUGARES){const[v,x,y]=LUGARES[n],w=VW[e.v]/2,d=Math.hypot((Math.abs(x-w)-Math.abs(e.x-w))*.8,y-e.y);if(v===e.v&&d<m){m=d;b=n}}return b},
 foto(){const c=mk(620,540);pinta(c,{z:Math.min(3.4,Math.max(1.7,990/(E.cm*PC*2.4))),x:E.x,y:E.y},false);return c.toDataURL('image/jpeg',.84)}}
})();
