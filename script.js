'use strict';
const products={
strawberry:{name:'Fraise & Rhubarbe',price:2.9,image:'assets/bottles/strawberry.svg',background:'#f9c7ce',description:'La douceur de la fraise et la pointe acidulée de la rhubarbe.'},
watermelon:{name:'Pastèque & Kiwi',price:2.9,image:'assets/bottles/watermelon-kiwi.svg',background:'#f7d1b4',description:'Le duo frais et fruité inspiré des journées ensoleillées.'},
peach:{name:'Pêche & Sureau',price:2.9,image:'assets/bottles/white-peach.svg',background:'#ffddc6',description:'La pêche blanche rencontre la délicatesse florale du sureau.'},
apple:{name:'Pomme & Concombre',price:2.9,image:'assets/bottles/apple-cucumber.svg',background:'#e1eeac',description:'Un mélange croquant, végétal et ultra frais.'},
water:{name:'Pure Water',price:2.5,image:'assets/bottles/pure-water.svg',background:'#c9e6f8',description:'La simplicité dans sa version la plus rafraîchissante.'},
discovery:{name:'Pack découverte · 5 bouteilles',price:13.9,image:'assets/bottles/white-peach.svg',background:'#f3b4b9',description:'Les cinq saveurs en un seul pack.'}};
const euro=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);
const byId=id=>document.getElementById(id);
const overlay=byId('overlay'),cartDialog=byId('cart-drawer'),detailsDialog=byId('details-modal');
let cart={};try{const saved=JSON.parse(localStorage.getItem('liquid-demo-cart-v1')||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved)){for(const [id,q] of Object.entries(saved)){if(products[id]&&Number.isInteger(q)&&q>0&&q<100)cart[id]=q}}}catch{}
let openPanel=null,lastFocused=null,detailId=null;
function save(){try{localStorage.setItem('liquid-demo-cart-v1',JSON.stringify(cart))}catch{}render()}
function count(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function render(){const n=count();byId('cart-count').textContent=n;byId('drawer-count').textContent=' ('+n+')';document.querySelector('.cart-trigger').setAttribute('aria-label','Ouvrir le panier, '+n+' articles');byId('cart-subtotal').textContent=euro(Object.entries(cart).reduce((sum,[id,q])=>sum+products[id].price*q,0));const area=byId('cart-items');area.replaceChildren();if(!n){area.innerHTML='<div class="cart-empty"><div class="cart-empty-icon">✳</div><h3>Un peu vide ici…</h3><p>Ton prochain coup de cœur t’attend dans la collection.</p><button class="button button-dark" type="button" data-close-cart>Voir les saveurs ↗</button></div>';return}for(const [id,q] of Object.entries(cart)){const p=products[id],node=document.createElement('div');node.className='cart-item';node.innerHTML='<div class="cart-item-image" style="background:'+p.background+'"><img src="'+p.image+'" alt=""></div><div class="cart-item-info"><div class="cart-item-name">'+p.name+'</div><div class="cart-item-price">'+euro(p.price)+'</div><div class="cart-item-bottom"><div class="quantity"><button aria-label="Retirer une unité" data-decrement="'+id+'">−</button><span>'+q+'</span><button aria-label="Ajouter une unité" data-increment="'+id+'">+</button></div><button class="remove-item" data-remove="'+id+'">Supprimer</button></div></div>';area.append(node)}}
function open(dialog){if(openPanel)close(false);lastFocused=document.activeElement;openPanel=dialog;overlay.hidden=false;dialog.hidden=false;document.body.classList.add('lock-scroll');(dialog.querySelector('.close-icon')||dialog).focus()}
function close(restore=true){if(!openPanel)return;openPanel.hidden=true;overlay.hidden=true;document.body.classList.remove('lock-scroll');openPanel=null;if(restore&&lastFocused?.focus)lastFocused.focus()}
function add(id){if(!products[id])return;cart[id]=Math.min(99,(cart[id]||0)+1);save();byId('live-message').textContent=products[id].name+' ajouté au panier';open(cartDialog)}
function change(id,delta){if(!products[id])return;const next=(cart[id]||0)+delta;if(next<=0)delete cart[id];else cart[id]=Math.min(99,next);save()}
function details(id){const p=products[id];if(!p)return;detailId=id;byId('details-title').textContent=p.name;byId('details-description').textContent=p.description;byId('details-price').textContent=euro(p.price);const image=byId('details-image');image.style.background=p.background;image.replaceChildren();const img=document.createElement('img');img.src=p.image;img.alt='Bouteille LIQUID '+p.name;image.append(img);open(detailsDialog)}
document.querySelectorAll('.filter-chip').forEach(button=>button.addEventListener('click',()=>{const f=button.dataset.filter;document.querySelectorAll('.filter-chip').forEach(chip=>{chip.classList.toggle('active',chip===button);chip.setAttribute('aria-pressed',String(chip===button))});document.querySelectorAll('.product-card').forEach(card=>card.hidden=f!=='all'&&card.dataset.category!==f);document.querySelector('.collection-tile').hidden=f!=='all'}));
document.addEventListener('click',e=>{const target=e.target.closest('button');if(!target)return;const d=target.dataset;if(d.add){add(d.add)}else if(d.details){details(d.details)}else if(d.increment){change(d.increment,1)}else if(d.decrement){change(d.decrement,-1)}else if(d.remove){delete cart[d.remove];save()}else if(target.hasAttribute('data-close-cart')){close();byId('boissons').scrollIntoView()}});
document.querySelector('.cart-trigger').addEventListener('click',()=>open(cartDialog));
byId('close-cart').addEventListener('click',()=>close());
byId('continue-shopping').addEventListener('click',()=>close());
byId('close-details').addEventListener('click',()=>close());
byId('details-add').addEventListener('click',()=>{if(detailId)add(detailId)});
overlay.addEventListener('click',()=>close());
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'&&openPanel){const items=[...openPanel.querySelectorAll('button:not(:disabled),a[href],input,select,[tabindex="0"]')].filter(el=>el.offsetParent!==null);if(!items.length)return;const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
const nav=byId('main-nav'),toggle=document.querySelector('.mobile-nav-toggle');
toggle.addEventListener('click',()=>{let on=!nav.classList.contains('open');nav.classList.toggle('open',on);toggle.setAttribute('aria-expanded',String(on))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
byId('current-year').textContent=new Date().getFullYear();
render();