// Cada unha: [x, y, rotação em graus, escala, desenho, semente]
// Desenhos: 0 mel · 1 francesinha · 2 olho de gato · 3 glitter · 4 mármore · 5 flores · 6 vermelho
//           7 perolado · 8 vinho · 9 nude · 10 mel escorrido · 11 tartaruga · 12 preto · 13 rosa · 14 preto e dourado
const NUDE=[.80,.68,.58], ROSE=[.76,.52,.45], MEL=[.80,.36,.05], CACAU=[.10,.055,.04], AREIA=[.66,.52,.41], CLARO=[.86,.79,.72];
const leque=(ds,o={})=>{const {r=3.1,a=17,s=1,x=0,y=-2.9,g=0}=o,m=(ds.length-1)/2;return ds.map((d,i)=>{const t=((i-m)*a+g)*Math.PI/180;return [x+Math.sin(t)*r,y+Math.cos(t)*r,(i-m)*a+g,s,...[d].flat()]})};
const fila=(ds,o={})=>{const {dx=1.25,s=1,g=0,dy=0,x=0,y=0}=o,m=(ds.length-1)/2;return ds.map((d,i)=>[x+(i-m)*dx,y+(i%2?dy:-dy),g,s,...[d].flat()])};
const G={w:960,h:1200,z:.66};
const CENAS={
 'hero-desktop':{w:2000,h:1125,z:.62,bg:NUDE,c:[-1.45,.1],ini:-2.1,mel:[-1.25,.7,.6,-.1],n:leque([[11,.3],[0],[10,.4],[3,.7],[1]],{r:3.1,a:16.5,s:.96,y:-2.95,x:.5,g:2})},
 'hero-mobile':{w:1080,h:1080,z:.72,bg:NUDE,c:[.1,.1],mel:[-1.2,.5,.8,.5],n:leque([[11,.3],[0],[10,.4],[3,.7],[1]],{r:3.5,a:17,s:1,y:-3.3,x:.05,g:3})},
 'mel-escorrido':{...G,bg:MEL,n:fila([[10,.1],[10,.62],[10,.9]],{g:12,dy:.18})},
 'francesinha':{...G,bg:ROSE,n:leque([1,1,1,1],{r:3.2,a:17,s:.88,y:-3.1})},
 'olho-de-gato':{...G,bg:CACAU,n:fila([[2,.1],[2,.5],[2,.8]],{g:-14,dy:.2})},
 'tartaruga':{...G,bg:CLARO,n:fila([[11,.1],[0],[11,.75]],{g:8,dy:.25})},
 'flores':{...G,bg:AREIA,n:leque([[5,.2],[5,.9],[5,1.7]],{r:3.2,a:21,y:-3.1,s:1.05})},
 'vermelho':{...G,bg:NUDE,n:leque([6,6,6,6,6],{r:3.2,a:13,s:.72,y:-3.1})},
 'marmore':{...G,bg:ROSE,n:fila([[4,.2],[4,.55],[4,1.1]],{g:-10,dy:.2})},
 'glitter':{...G,bg:CLARO,n:leque([[3,.2],[3,.5],[3,.9],[3,1.4]],{r:3.2,a:17,s:.88,y:-3.1})},
 'preto-dourado':{...G,bg:MEL,n:fila([12,14,12],{g:10,dy:.2})},
 'sobre':{w:1200,h:1400,z:.72,bg:AREIA,c:[0,.1],mel:[1.9,.4,.9,1.],b:[[-1.25,.1,-10,1,[.78,.27,.018]],[.15,-.15,4,1,[.56,.012,.022]],[1.5,.15,14,1,[.80,.52,.42]]],n:[[-.95,-1.95,64,.62,0,0],[.4,-2.05,78,.62,6,0],[1.75,-1.75,58,.62,9,0]]},
};
if(typeof module!=='undefined')module.exports=CENAS;
