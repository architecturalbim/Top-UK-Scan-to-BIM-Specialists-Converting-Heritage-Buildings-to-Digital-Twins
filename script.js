// back-to-top button
const topBtn=document.getElementById('topBtn');
window.addEventListener('scroll',()=>{
  if(scrollY>400){topBtn.classList.add('show')}
  else{topBtn.classList.remove('show')}
});
topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// simple fade-in on scroll
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.15});
document.querySelectorAll('.fade').forEach(el=>observer.observe(el));
