const burger=document.querySelector('#burger'),nav=document.querySelector('nav');
function openMenu(value){burger.setAttribute('aria-expanded',String(value));nav.classList.toggle('visible',value)}
burger.onclick=()=>openMenu(!nav.classList.contains('visible'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('visible')){openMenu(false);burger.focus()}});
const lightbox=document.querySelector('dialog');
if(lightbox){
  const frames=Array.from(document.querySelectorAll('.frame')),picture=lightbox.querySelector('.picture');
  let pos=0;
  function show(index){
    pos=(index+frames.length)%frames.length;
    const image=frames[pos].querySelector('.shot').cloneNode(true);
    image.firstElementChild.loading='eager';
    picture.replaceChildren(image);
    lightbox.querySelector('.counter').textContent=frames[pos].textContent+'   ·   '+(pos+1)+' / '+frames.length;
  }
  frames.forEach((item,n)=>item.onclick=()=>{show(n);lightbox.showModal()});
  lightbox.querySelector('.close').onclick=()=>lightbox.close();
  lightbox.querySelector('.prev').onclick=()=>show(pos-1);
  lightbox.querySelector('.next').onclick=()=>show(pos+1);
  lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()};
  lightbox.onkeydown=e=>{if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)};
  let x;
  picture.ontouchstart=e=>x=e.touches[0].clientX;
  picture.ontouchend=e=>{const delta=e.changedTouches[0].clientX-x;if(Math.abs(delta)>40)show(pos-Math.sign(delta))};
  const links=Array.from(nav.querySelectorAll('a')).slice(0,3);
  function active(){
    const current=['como-jugar','capturas'].filter(id=>document.getElementById(id).getBoundingClientRect().top<innerHeight*.38).length;
    links.forEach((link,n)=>{if(current===n)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})
  }
  addEventListener('scroll',active,{passive:true});active();
  let r=9123;
  const rand=()=>((r=r*16807%2147483647)/2147483647);
  const sparks=document.querySelector('.embers');
  for(let n=0;n<75;n++){const b=document.createElement('i');b.style.cssText='left:'+rand()*100+'%;top:'+rand()*100+'%;opacity:'+rand()*.9+';width:'+(1+rand()*5)+'px;transform:rotate(-'+(9+rand()*48)+'deg)';sparks.appendChild(b)}
}
