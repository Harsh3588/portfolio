const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
let w, h, dpr, points = [];
function resize(){
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = innerWidth; h = innerHeight;
  canvas.width = w*dpr; canvas.height = h*dpr;
  canvas.style.width = w+"px"; canvas.style.height = h+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  points = Array.from({length: Math.min(95, Math.floor(w/15))}, () => ({
    x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.3+.2,
    vx:(Math.random()-.5)*.16, vy:(Math.random()-.5)*.16
  }));
}
function draw(){
  ctx.clearRect(0,0,w,h);
  const grad = ctx.createRadialGradient(w*.75,h*.22,0,w*.75,h*.22,Math.max(w,h)*.65);
  grad.addColorStop(0,"rgba(160,190,55,.055)"); grad.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
  for(const p of points){
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(220,235,170,.22)";ctx.fill();
  }
  requestAnimationFrame(draw);
}
addEventListener("resize",resize); resize(); draw();

const reveal = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity=1;e.target.style.transform="translateY(0)";reveal.unobserve(e.target)}})
},{threshold:.08});
document.querySelectorAll(".project,.principle,.stack-grid>div,.about-body,.statement h2,.statement .large-copy").forEach(el=>{
  el.style.opacity=0;el.style.transform="translateY(24px)";el.style.transition="opacity .8s ease, transform .8s ease";reveal.observe(el);
});

addEventListener("pointermove", e=>{
  document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
  document.documentElement.style.setProperty("--my", `${e.clientY}px`);
});


// Pointer-driven depth on the hero orb.
const orbWrap = document.querySelector(".orb-wrap");
if (orbWrap) {
  addEventListener("pointermove", (e) => {
    const x = (e.clientX / innerWidth - .5) * 2;
    const y = (e.clientY / innerHeight - .5) * 2;
    orbWrap.style.transform = `translate(${x * 10}px, ${y * 8}px)`;
  });
}

// Magnetic hover effect for primary links.
document.querySelectorAll(".button, .nav-cta, .text-link, .contact-email").forEach(el => {
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width/2);
    const y = e.clientY - (r.top + r.height/2);
    el.style.transform = `translate(${x*.08}px, ${y*.08}px)`;
  });
  el.addEventListener("pointerleave", () => el.style.transform = "");
});

// Dynamic year.
document.querySelectorAll("footer span:first-child").forEach(el => {
  el.innerHTML = `HARSH VISHWAKARMA © ${new Date().getFullYear()}`;
});
