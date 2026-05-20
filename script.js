
/* BACKGROUND */
let isLight = false;

function changeColor() {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);

  const bg = document.querySelector('.bg-3d');
  const grid = document.querySelector('.grid');

  if (isLight) {
    bg.style.background = 'radial-gradient(circle at center, #b8d8f5, #cce5ff)';
    grid.style.backgroundImage =
      'linear-gradient(rgba(0,80,180,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,80,180,0.1) 1px, transparent 1px)';
  } else {
    bg.style.background = 'radial-gradient(circle at center, #071a2a, #020d16)';
    grid.style.backgroundImage =
      'linear-gradient(rgba(0,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.08) 1px, transparent 1px)';
  }
}





/*NAVBAR*/
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active',
      a.getAttribute('href') === '#' + current);
  });
});



/* ROBOT */
(function(){
  const c=document.getElementById('stars');
  for(let i=0;i<120;i++){
    const s=document.createElement('div');
    s.className='star';
    const sz=Math.random()*2+.5;
    s.style.cssText=`width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;`
      +`--d:${2+Math.random()*4}s;--delay:${Math.random()*5}s;--op:${0.4+Math.random()*.6}`;
    c.appendChild(s);
  }
})();

(function(){
  const svg=document.getElementById('robotSvg');
  const eyes=[
    {cx:101,cy:112,pId:'pupilL',piId:'pupilLinner',prId:'pupilLring'},
    {cx:199,cy:112,pId:'pupilR',piId:'pupilRinner',prId:'pupilRring'}
  ];
  const MAX=7;

  document.addEventListener('mousemove',e=>{
    const rect=svg.getBoundingClientRect();
    // SVG coordinate scale
    const scaleX=300/rect.width;
    const scaleY=440/rect.height;
    const mx=(e.clientX-rect.left)*scaleX;
    const my=(e.clientY-rect.top)*scaleY;

    eyes.forEach(eye=>{
      const dx=mx-eye.cx, dy=my-eye.cy;
      const dist=Math.sqrt(dx*dx+dy*dy)||1;
      const ratio=Math.min(dist,MAX)/dist;
      const px=eye.cx+dx*ratio*0.5;
      const py=eye.cy+dy*ratio*0.5;

      const p=document.getElementById(eye.pId);
      const pi=document.getElementById(eye.piId);
      const pr=document.getElementById(eye.prId);
      if(p){p.setAttribute('cx',px);p.setAttribute('cy',py)}
      if(pi){pi.setAttribute('cx',px);pi.setAttribute('cy',py)}
      if(pr){pr.setAttribute('cx',px);pr.setAttribute('cy',py)}
    });
  });

  function blink(){
    const bl=document.getElementById('blinkL');
    const br=document.getElementById('blinkR');
    if(!bl||!br) return;
    let h=0, dir=1;
    const step=()=>{
      h+=dir*2;
      if(h>=38){dir=-1}
      if(h<=0 && dir===-1){h=0;bl.setAttribute('height',0);br.setAttribute('height',0);return}
      bl.setAttribute('height',h);br.setAttribute('height',h);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(blink, 3500+Math.random()*4000);
  }
  setTimeout(blink, 2000);
})();






/* ABOUT */
document.addEventListener("mousemove", (e) => {
  const glow = document.querySelector(".glow");

  let x = (e.clientX / window.innerWidth - 0.5) * 50;
  let y = (e.clientY / window.innerHeight - 0.5) * 50;

  glow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
});





/* BACLKGROUND ANIMASI */
const img = document.querySelector(".about-left img");

document.addEventListener("mousemove", (e) => {
  let x = (e.clientX / window.innerWidth - 0.5) * 30;
  let y = (e.clientY / window.innerHeight - 0.5) * 30;

  img.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});




/* SERVICE */
document.addEventListener("mousemove", (e) => {
  const energy = document.querySelector(".energy");

  let x = (e.clientX / window.innerWidth - 0.5) * 50;
  let y = (e.clientY / window.innerHeight - 0.5) * 50;

  energy.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
});





/* SKILLS */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".ui-fill").forEach((el, i) => {
    const p = el.dataset.p; 

    setTimeout(() => {
      el.style.width = p + "%";
    }, i * 200);
  });
});





/* PROJECT */
const track = document.querySelector(".px-track");

let isDown = false;
let startX;
let scrollLeft;

track.addEventListener("mousedown", (e) => {
  isDown = true;
  startX = e.pageX - track.offsetLeft;
  scrollLeft = track.scrollLeft;
});

track.addEventListener("mouseup", () => isDown = false);
track.addEventListener("mouseleave", () => isDown = false);

track.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();

  const x = e.pageX - track.offsetLeft;
  const walk = (x - startX) * 2;

  track.scrollLeft = scrollLeft - walk;
});


const carousel = document.getElementById('pxCarousel');
const dotsWrap = document.getElementById('pxDots');
const totalItems = document.querySelectorAll('.px-item').length;
const itemW = 300; 
let current = 0;

for(let i=0;i<totalItems;i++){
  const d = document.createElement('div');
  d.className='px-dot'+(i===0?' active':'');
  d.onclick=()=>goTo(i);
  dotsWrap.appendChild(d);
}

function goTo(idx){
  current = Math.max(0, Math.min(idx, totalItems-1));
  carousel.scrollTo({left: current*itemW, behavior:'smooth'});
  document.querySelectorAll('.px-dot')
    .forEach((d,i)=>d.classList.toggle('active',i===current));
}
function slideCarousel(dir){ goTo(current+dir); }

carousel.addEventListener('scroll',()=>{
  const idx=Math.round(carousel.scrollLeft/itemW);
  if(idx!==current){ current=idx;
    document.querySelectorAll('.px-dot')
      .forEach((d,i)=>d.classList.toggle('active',i===current));
  }
});




/* INFRAME */
function openFrame(url) {
  const modal = document.getElementById('iframeModal');
  const frame = document.getElementById('projectFrame');
  const title = document.getElementById('modalTitle');
  frame.src = url;
  title.textContent = '⬡ ' + url.replace('/index.html', '').toUpperCase();
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeFrame() {
  const modal = document.getElementById('iframeModal');
  const frame = document.getElementById('projectFrame');
  modal.classList.remove('open');
  frame.src = '';
  document.body.style.overflow = '';
}

document.getElementById('iframeModal').addEventListener('click', function(e) {
  if (e.target === this) closeFrame();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeFrame();
});