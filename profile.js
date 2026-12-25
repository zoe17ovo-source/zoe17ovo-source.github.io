const slides=[['By the Sea',''],['Christmas Lights','1','56%'],['Photo Booth','2','50%'],['Night Fishing','3','50%'],['Harbour Walk','4','50%'],['Elephant Encounter','5','50%']]
let current=0,startX=null
slides.forEach(([,n])=>{if(n)new Image().src='moment-'+n+'.jpg'})
slides.forEach(([title],i)=>{let b=document.createElement('button');b.setAttribute('aria-label',title);b.onclick=()=>select(i);dots.append(b)})
function select(i){
current=(i+slides.length)%slides.length
let [label,n,pos]=slides[current]
pic.setAttribute("aria-label",label)
pic.className=n?'':'portrait'
pic.style.backgroundImage=n?'url(moment-'+n+'.jpg)':'none'
pic.style.backgroundPosition=(pos||'center')+' center'
Array.from(dots.children).forEach((el,k)=>el.classList.toggle('on',k===current))
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{opacity:.55,transform:'translateX(22px) rotate(13deg)'},{opacity:1,transform:'rotate(6deg)'}],{duration:330,easing:'ease-out'})
}
select(0)
prev.onclick=()=>select(current-1)
next.onclick=()=>select(current+1)
photo.onclick=()=>select(current+1)
photo.ontouchstart=e=>startX=e.touches[0].clientX
photo.ontouchend=e=>{let d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>36){e.preventDefault();select(current-Math.sign(d))}}
document.onkeydown=e=>{if(!qr.open&&['ArrowLeft','ArrowRight'].includes(e.key))select(current+(e.key==='ArrowLeft'?-1:1))}
wx.onclick=()=>qr.showModal()
