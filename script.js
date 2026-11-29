'use strict';
const flavors = [
 {name:'PURE WATER',text:"La version la plus simple du flow : fraîche, directe et toujours prête à t'accompagner.",image:'assets/products/water.png',bg:'#138bce'},
 {name:'WHITE PEACH / ELDERFLOWER',text:"Pêche blanche et fleur de sureau : un duo doux, fruité et floral avec une vraie personnalité.",image:'assets/products/peach.png',bg:'#f49b4d'},
 {name:'STRAWBERRY / RHUBARB',text:"Fraise et rhubarbe : la rencontre d'une note sucrée et d'un caractère bien affirmé.",image:'assets/products/strawberry.png',bg:'#b81438'},
 {name:'APPLE / CUCUMBER',text:"Pomme et concombre : une association verte, originale et pleine de fraîcheur.",image:'assets/products/apple.png',bg:'#61a62c'},
 {name:'WATERMELON / KIWI',text:"Pastèque et kiwi : un duo rouge et vert qui ne passe jamais inaperçu.",image:'https://seanvnng.github.io/liquid-drinks/assets/products/watermelon.png',fallback:'assets/products/watermelon-fallback.jpg',bg:'#d83854'}
];
let active=0;
const $ = id=>document.getElementById(id);
function chooseFlavor(index){
 active=(index+flavors.length)%flavors.length;
 const f=flavors[active],img=$('spotlight-image'),stage=$('spotlight-stage');
 $('spotlight-name').textContent=f.name;
 $('spotlight-index').textContent=String(active+1).padStart(2,'0')+' / 05';
 $('spotlight-text').textContent=f.text;
 img.src=f.image;
 img.alt='Brique LIQUID '+f.name;
 img.dataset.fallback=f.fallback||'';
 img.classList.remove('changed');
 void img.offsetWidth;
 img.classList.add('changed');
 stage.style.backgroundColor=f.bg;
 document.querySelectorAll('[data-select]').forEach((button,i)=>{
   const on=i===active;button.classList.toggle('selected',on);button.setAttribute('aria-pressed',String(on));
 });
}
document.querySelectorAll('[data-select]').forEach(button=>button.addEventListener('click',()=>chooseFlavor(Number(button.dataset.select))));
$('prev-flavor').addEventListener('click',()=>chooseFlavor(active-1));
$('next-flavor').addEventListener('click',()=>chooseFlavor(active+1));
document.querySelectorAll('img[data-fallback]').forEach(img=>{
 img.addEventListener('error',()=>{
  const backup=img.dataset.fallback;
  if(backup&&img.getAttribute('src')!==backup){img.src=backup;img.dataset.fallback='';}
 });
});
const spotlight=$('spotlight-image');
spotlight.addEventListener('error',()=>{
 const backup=spotlight.dataset.fallback;
 if(backup&&spotlight.getAttribute('src')!==backup){spotlight.src=backup;spotlight.dataset.fallback='';}
});
const menu=$('site-nav'),toggle=$('menu-toggle');
toggle.addEventListener('click',()=>{
 const open=!menu.classList.contains('open');
 menu.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 menu.classList.remove('open');
 toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-label','Ouvrir le menu');
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});
$('year').textContent=String(new Date().getFullYear());