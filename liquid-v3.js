'use strict';
const nav=document.getElementById('main-nav');
const toggle=document.getElementById('menu-button');
if(nav&&toggle){
  toggle.addEventListener('click',()=>{
    const expanded=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-expanded',String(!expanded));
    toggle.setAttribute('aria-label',expanded?'Ouvrir le menu':'Fermer le menu');
    nav.classList.toggle('open',!expanded);
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Ouvrir le menu');
  }));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
    }
  });
}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();