// Cada unha: [x, y, rotação em graus, escala, desenho, semente, alongamento]
// Desenhos: 1 francesinha · 2 olho de gato · 3 glitter · 4 mármore · 5 flores · 6 vermelho · 7 perolado
//           8 vinho · 9 nude · 11 tartaruga · 12 preto · 14 preto e dourado · 15 coração · 16 rosé
// f: fundo (0 liso, 1 cetim, 2 cabelo) · mel: fio dourado · cor: coração do fio [x, y, tamanho]
const PRETO=[.010,.0085,.008], ROSE=[.92,.56,.57], ROSECLARO=[.95,.72,.71], VINHO=[.13,.008,.018], CLARO=[.93,.86,.83];
const leque=(ds,o={})=>{const {r=3.1,a=17,s=1,x=0,y=-2.9,g=0}=o,m=(ds.length-1)/2;return ds.map((d,i)=>{const t=((i-m)*a+g)*Math.PI/180;return [x+Math.sin(t)*r,y+Math.cos(t)*r,(i-m)*a+g,s,...[d].flat()]})};
const fila=(ds,o={})=>{const {dx=1.25,s=1,g=0,dy=0,x=0,y=0}=o,m=(ds.length-1)/2;return ds.map((d,i)=>[x+(i-m)*dx,y+(i%2?dy:-dy),g,s,...[d].flat()])};
const G={w:960,h:1200,z:.66};
const VIDROS=[[.80,.55,.46],[.56,.010,.020],[.90,.50,.52],[.10,.006,.016],[.86,.60,.24],[.42,.012,.10],[.012,.010,.010]];
const CENAS={
 'hero-desktop':{w:2000,h:1125,z:.62,f:1,bg:PRETO,c:[-1.45,.1],ini:-2.6,mel:[-1.45,.42,.75,.2],cor:[-1.05,-1.67,.5],n:leque([6,6,[3,.7],6,6],{r:3.1,a:16.5,s:.96,y:-2.75,x:.45,g:1})},
 'hero-mobile':{w:1080,h:1080,z:.72,f:1,bg:PRETO,c:[.1,-.1],mel:[-1.65,.35,.75,.6],cor:[-1.55,-1.87,.5],n:leque([6,6,[3,.7],6,6],{r:3.4,a:17,s:1,y:-3.2,x:.1,g:2})},
 'gel':{w:1200,h:1400,z:.62,f:1,bg:PRETO,n:fila([6,6,6],{g:14,dy:.22,dx:1.35,s:1.15})},
 'esmaltes':{w:2000,h:760,z:.46,bg:ROSE,c:[0,.05],b:VIDROS.map((c,i)=>[(i-3)*1.36,i%2?.1:-.1,0,.95,c])},
 'sobre':{w:1200,h:1400,z:.72,bg:ROSECLARO,c:[0,.1],mel:[1.75,.3,.9,1.],b:[[-1.35,.1,-10,1,VIDROS[3]],[.1,-.15,4,1,VIDROS[1]],[1.5,.15,14,1,VIDROS[2]]],n:[[-.95,-1.95,64,.62,8,0],[.4,-2.05,78,.62,6,0],[1.75,-1.75,58,.62,16,0]]},
 'vermelho':{...G,f:1,bg:PRETO,n:leque([6,6,6,6,6],{r:3.2,a:13,s:.72,y:-3.1})},
 'coracao':{...G,bg:ROSECLARO,n:fila([16,15,16],{g:10,dy:.2})},
 'francesinha':{...G,bg:ROSE,n:leque([1,1,1,1],{r:3.2,a:17,s:.88,y:-3.1})},
 'preto-dourado':{...G,bg:ROSECLARO,n:fila([12,14,12],{g:10,dy:.2})},
 'marmore':{...G,f:1,bg:PRETO,n:fila([[4,.2],[4,.55],[4,1.1]],{g:-10,dy:.2})},
 'olho-de-gato':{...G,bg:ROSE,n:fila([[2,.1],[2,.5],[2,.8]],{g:-14,dy:.2})},
 'glitter':{...G,f:1,bg:VINHO,n:leque([[3,.2],[3,.5],[3,.9],[3,1.4]],{r:3.2,a:17,s:.88,y:-3.1})},
 'flores':{...G,bg:CLARO,n:leque([[5,.2],[5,.9],[5,1.7]],{r:3.2,a:21,y:-3.1,s:1.05})},
 'tartaruga':{...G,f:1,bg:PRETO,n:fila([[11,.1],[11,.4],[11,.75]],{g:8,dy:.25})},
 'cat-maos':{...G,z:.6,bg:ROSECLARO,n:leque([16,6,16],{r:3.2,a:20,s:1.02,y:-3.1})},
 'cat-gel':{...G,z:.5,f:1,bg:PRETO,n:fila([6,6],{g:14,dy:.2,dx:1.45,s:1.12})},
 'cat-alongamento':{...G,z:.62,bg:ROSE,n:fila([[9,0,.45],[1,0,.45],[9,0,.45]],{g:8,dy:.15,dx:1.2,s:.95})},
 'cat-pes':{...G,z:.6,bg:ROSECLARO,st:[[-.55,1.0,12,.95],[.55,-.05,-20,1.05],[-.5,-1.25,8,.9]],mel:[-.1,1.1,.75,2.4]},
 'cat-cabelo':{...G,z:.6,f:2,bg:PRETO,n:[]},
 'cat-estetica':{...G,z:.6,bg:ROSE,bt:[0,.1,22,1.05],n:[]},
};
if(typeof module!=='undefined')module.exports=CENAS;
