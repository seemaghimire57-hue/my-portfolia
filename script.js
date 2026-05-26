/* script.js — interactions and animations */
document.addEventListener('DOMContentLoaded',()=>{
  // Elements
  const typedEl = document.getElementById('typed');
  const types = ['IoT Developer','STEM Teacher','Cloud Computing Learner','PCB Design Enthusiast','Engineering Student','Home Tutor','Embedded Systems Learner'];

  // Typing effect
  let tIndex=0, charIndex=0, forward=true;
  function tick(){
    const str = types[tIndex];
    if(forward){
      charIndex++;
      if(charIndex>str.length){ forward=false; setTimeout(tick,900); return; }
    } else {
      charIndex--;
      if(charIndex===0){ forward=true; tIndex=(tIndex+1)%types.length; }
    }
    typedEl.textContent = str.slice(0,charIndex);
    setTimeout(tick, forward?80:40);
  }
  tick();

  // Mobile hamburger
  const hb = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hb.addEventListener('click',()=>navLinks.classList.toggle('show'));

  // Theme toggle (simple dark/light)
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click',()=>{
    document.documentElement.classList.toggle('light');
    themeBtn.querySelector('i').classList.toggle('fa-sun');
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',(e)=>{
      if(a.getAttribute('href')==='#') return;
      e.preventDefault();
      const target=document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      navLinks.classList.remove('show');
    });
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){ ent.target.classList.add('show'); }
    });
  },{threshold:0.12});
  reveals.forEach(r=>obs.observe(r));

  // Skill bar animation by setting --width using inline style
  document.querySelectorAll('.skill-list li').forEach(li=>{
    const val = li.dataset.skill||60;
    li.style.setProperty('--skill',val+'%');
    // create progress bar element
    const bar = document.createElement('span');
    bar.className='skill-bar';
    li.appendChild(bar);
  });
  // animate skill bars when visible
  const skillObserver = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.querySelectorAll('.skill-bar').forEach(sb=>{
          const val = e.target.dataset.skill||60;
          sb.style.width = val+'%';
        });
      }
    });
  },{threshold:0.2});
  document.querySelectorAll('.skill-list li').forEach(li=>skillObserver.observe(li));

  // Counters
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el=entry.target; const target=+el.dataset.target||0; let cur=0;
        const step = Math.max(1,Math.floor(target/40));
        const intv = setInterval(()=>{
          cur+=step; el.textContent=cur; if(cur>=target){ el.textContent=target; clearInterval(intv); }
        },30);
      }
    })
  },{threshold:0.2});
  counters.forEach(c=>counterObserver.observe(c));

  // Scroll to top button
  const scrollTop = document.getElementById('scrollTop');
  window.addEventListener('scroll',()=>{
    scrollTop.style.display = window.scrollY>300?'block':'none';
  });
  scrollTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // Download CV placeholder
  document.getElementById('downloadCv').addEventListener('click',(e)=>{
    e.preventDefault();
    // In real site, set href to actual CV file and use download attribute.
    alert('Download CV placeholder — replace with real CV link.');
  });

  // Contact form (demo only)
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    alert('Message sent (demo). Thank you!');
    contactForm.reset();
  });

  // Insert year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple particle animation
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles=[];
  function resize(){ W=canvas.width = innerWidth; H=canvas.height=innerHeight; }
  window.addEventListener('resize',resize); resize();

  function createParticles(){ particles = []; for(let i=0;i<70;i++){ particles.push({x:Math.random()*W,y:Math.random()*H, r:Math.random()*1.6+0.6, vx:(Math.random()-0.5)*0.2, vy:(Math.random()-0.5)*0.2}) } }
  createParticles();
  function draw(){
    ctx.clearRect(0,0,W,H);
    // draw faint connecting lines between nearby particles for circuit/network look
    for(let i=0;i<particles.length;i++){
      const a = particles[i];
      for(let j=i+1;j<particles.length;j++){
        const b = particles[j];
        const dx=a.x-b.x, dy=a.y-b.y; const d=Math.sqrt(dx*dx+dy*dy);
        if(d<120){ ctx.beginPath(); ctx.strokeStyle = 'rgba(128,0,32,'+ (0.035*(1 - d/120)).toFixed(3) +')'; ctx.lineWidth=1; ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
      }
    }
    for(let p of particles){ ctx.beginPath(); ctx.fillStyle = 'rgba(255,79,161,0.12)'; ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); p.x+=p.vx; p.y+=p.vy; if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0; }
    requestAnimationFrame(draw);
  }
  draw();
});
