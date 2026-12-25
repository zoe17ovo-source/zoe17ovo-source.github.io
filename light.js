const c=document.querySelector('canvas'),ctx=c.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let w,h,x=.57,y=.43,u=x,v=y,t=0
function size(){let d=Math.min(devicePixelRatio,1.6);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
size();addEventListener('resize',size)
addEventListener('pointermove',e=>{u=e.clientX/w;v=e.clientY/h})
function frame(ms){
t=ms*.00055;x+=(u-x)*.055;y+=(v-y)*.055
ctx.clearRect(0,0,w,h)
let g=ctx.createRadialGradient(x*w,y*h,0,x*w,y*h,w*.36)
g.addColorStop(0,'#aedfff22');g.addColorStop(1,'#6aaaff00');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
let a=.46+.065*Math.sin(t)+(y-.5)*.23,b=.42+.15*x+.04*Math.cos(t*.8)
let line=ctx.createLinearGradient(0,0,w,h*.3)
for(let [pos,col] of [[0,'#638bbc00'],[.24,'#729ed8'],[b,'#f2fbff'],[.84,'#7dbbfc'],[1,'#6799d822']])line.addColorStop(pos,col)
ctx.strokeStyle=line
for(let i=0;i<88;i++){
let f=i/87
ctx.beginPath();ctx.moveTo(-.12*w,(.13+f*.47)*h)
ctx.bezierCurveTo(w*.24,h*(.13+f*.54),w*(b-.19),h*(a+.18-.23*f),w*b,h*(a+.045*f))
ctx.bezierCurveTo(w*(b+.19),h*(a-.18+.32*f),w*.88,h*(.03+f*.74+.12*Math.sin(t+f)),1.12*w,h*(.23+.39*f))
ctx.globalAlpha=.045+.22*Math.pow(1-f,6)+.14*Math.pow(f,8)
ctx.lineWidth=i===0?1.9:.75;ctx.stroke()}
ctx.globalAlpha=1;if(!reduce)requestAnimationFrame(frame)}
frame(0)
