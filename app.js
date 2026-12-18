const viewer=document.querySelector('#viewer');
for(const trigger of document.querySelectorAll('[data-image]')){
 trigger.addEventListener('click',()=>{
  viewer.querySelector('img').src=trigger.dataset.image;
  viewer.querySelector('img').alt=trigger.dataset.alt||'';
  viewer.querySelector('p').textContent=trigger.dataset.alt||'';
  viewer.showModal();
 });
}
viewer.querySelector('.close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
const tabs=[...document.querySelectorAll('[data-segment]')];
function selectSegment(tab,focus=false){
 tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.querySelector('#segment-'+t.dataset.segment).hidden=!active;});
 if(focus)tab.focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>selectSegment(tab));
 tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectSegment(tabs[next],true);}});
});
const questions=[...document.querySelectorAll('.faq-list details')];
questions.forEach(q=>q.addEventListener('toggle',()=>{if(q.open)questions.forEach(other=>{if(other!==q)other.open=false;});}));
const pause=document.querySelector('#pause-marquee');
pause.addEventListener('click',()=>{const paused=document.querySelector('.marquee').classList.toggle('paused');pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',paused?'Запустить бегущую строку':'Остановить бегущую строку');pause.textContent=paused?'▶':'Ⅱ';});
for(const button of document.querySelectorAll('[data-album]')){
 button.addEventListener('click',()=>{const track=document.querySelector('#album-'+button.dataset.album);const card=track.querySelector('.album-photo');track.scrollBy({left:Number(button.dataset.direction)*(card.getBoundingClientRect().width+18),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
}

// Keep the fixed button off the hero and the final call to action.
const sticky = document.querySelector('.mobile-cta')
if (sticky && 'IntersectionObserver' in window) {
  const limits = [document.querySelector('.hero-copy'),document.querySelector('#contact')]
  const visible = new Set(limits)
  const observer = new IntersectionObserver(items => {
    for(const item of items) {
      if (item.isIntersecting) visible.add(item.target)
      else visible.delete(item.target)
    }
    sticky.hidden = visible.size > 0
  })
  sticky.hidden = true
  limits.forEach(el=>observer.observe(el))
}
