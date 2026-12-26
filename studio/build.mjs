import {readFileSync,writeFileSync,cpSync,rmSync,mkdirSync} from 'node:fs';
import {courses,works,faq,galleryUrl,base,phone} from './content.mjs';

const out='dist';
rmSync(out,{force:true,recursive:true});
mkdirSync(out);
cpSync('studio/static',out,{recursive:true});
const icons=JSON.parse(readFileSync('studio/icons.json','utf8'));
const icon=k=>`<svg class="icon i-${k}" aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg>`;
const burst=`<svg aria-hidden="true" viewBox="0 0 48 48" class="burst"><path d="M24 1v46M1 24h46M7 7l34 34M7 41 41 7" fill="none" stroke="currentColor" stroke-width="6.4"/></svg>`;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const wa=s=>`https://wa.me/${phone.slice(1)}?text=${encodeURIComponent('Bonjour Driss, '+s)}`;
const contact=wa('je voudrais des renseignements sur vos cours à domicile et vos créations à Casablanca.');
const courseWa=c=>wa(`je souhaite réserver un cours de ${c.id} à domicile à Casablanca (${c.price} DH/h). Quelles sont vos disponibilités ?`);
const workWa=w=>wa(`je souhaite réserver ${w.subject}. Pourriez-vous me préciser les formats, les tarifs et les délais ?`);
const logo=`<span class="wordmark">Driss <em>Art</em></span>`;
const site='Driss Art';
const ck=`<a class="button dark" href="${contact}" target="_blank" rel="noopener">${icon('whatsapp')}WhatsApp</a>`;
const header=`<a class="skip" href="#contenu">Aller au contenu</a>
<header><div class="wrap top">
<a class="brand" href="/" aria-label="Driss Art — Accueil">${logo}</a>
<nav id="nav" aria-label="Navigation principale"><a href="/" data-area="home">Accueil</a><a href="/#cours" data-area="cours">Les cours</a><a href="/#creations" data-area="creations">Portraits &amp; tableaux</a><a href="/#faq" data-area="faq">FAQ</a><a class="nav-contact" href="#contact">Contact</a></nav>
${ck}
<button class="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}${icon('x')}</button>
</div></header>`;
const footer=`<footer id="contact"><div class="wrap end">
<div><a href="/" class="brand" aria-label="Driss Art — Accueil">${logo}</a><p>Cours à domicile et créations sur mesure à Casablanca.</p></div>
<div class="end-links"><a href="/#cours">Cours & tarifs</a><a href="${galleryUrl}">Portraits et tableaux</a><a href="/#faq">Questions fréquentes</a></div>
<div class="end-links"><a href="tel:${phone}">${icon('phone')}+212 614 660 292</a><a href="${contact}" target="_blank" rel="noopener">${icon('whatsapp')}Écrire sur WhatsApp</a></div>
</div></footer>`;
const intro=`<div class="intro" aria-hidden="true">
<div class="intro-art"><img src="/art/intro-mobile.webp" width="760" height="760" alt=""></div>
<div class="sign">${logo}<svg class="signature" viewBox="0 0 360 60"><path d="M8 48Q185 4 340 16Q284 16 124 51Q236 36 354 42" pathLength="1"/></svg></div>
<button type="button" tabindex="-1" id="skipIntro">Passer ${icon('arrow-right')}</button></div>`;
const close=`<button type="button" data-close aria-label="Fermer">${icon('x')}</button>`;
const booking=`<dialog id="booking" aria-labelledby="booking-title">${close}
<form><h2 id="booking-title">Réserver un cours</h2>
<p class="place">${icon('map-pin')}À domicile à Casablanca</p>
<fieldset><legend>Choisissez votre discipline</legend>
<div class="choices">${courses.map(c=>`<label><input type="radio" name="cours" value="${c.id}" required><span>${c.title} <b>${c.price} DH/h</b></span></label>`).join('')}</div></fieldset>
<label>Votre quartier <input name="quartier" autocomplete="off" maxlength="80" placeholder="Ex. Maârif"></label>
<label>Vos disponibilités <input name="horaire" autocomplete="off" maxlength="110" placeholder="Ex. Mercredi après 17 h"></label>
<a class="button primary" id="send" href="${contact}" target="_blank" rel="noopener">${icon('whatsapp')}Continuer sur WhatsApp</a>
<p class="micro">Le rendez-vous est confirmé après échange avec Driss.</p>
</form></dialog>`;
const galleryDialog=`<dialog id="lightbox" aria-labelledby="artName">${close}
<img id="artPhoto" alt=""><div class="caption"><h3 id="artName"></h3><div class="arrows"><button type="button" aria-label="Exemple précédent" data-move="-1">${icon('arrow-left')}</button><button type="button" aria-label="Exemple suivant" data-move="1">${icon('arrow-right')}</button></div></div>
<p class="micro">Illustration générée par IA · Création sur commande</p>
<a id="artSend" class="button primary" href="${contact}" target="_blank" rel="noopener">${icon('whatsapp')}Réserver sur WhatsApp</a></dialog>`;
const price=c=>`<span class="price">${c.price} DH<small>/h</small></span>`;
const coursesGrid=`<div class="grid courses">${courses.map(c=>`<article class="course" data-group="${c.id==='dessin'?'dessin':'musique'}">
<a href="${c.url}" aria-label="Cours de ${c.id} à domicile à Casablanca">
<div class="frame"><img src="/art/${c.id}.webp" width="615" height="615" loading="lazy" alt="${c.alt}"><span class="round">${icon('arrow-up-right')}</span></div>
<div class="caption"><h3>${c.title}</h3>${price(c)}</div></a>
<p>${c.lead}</p>
<a class="button outline" data-book="${c.id}" aria-label="Réserver un cours de ${c.id}" href="${courseWa(c)}">${icon('whatsapp')}Réserver</a>
</article>`).join('')}</div>`;
const worksGrid=`<div class="grid works">${works.map((w,i)=>`<article class="work">
<a class="frame" href="/art/${w.id}.webp" aria-label="Agrandir : ${w.title}" data-gallery="${i}"><img width="615" height="615" loading="lazy" src="/art/${w.id}.webp" alt="${w.alt}"><span class="round">${icon('expand')}</span></a>
<h3>${w.title}</h3>
<a class="button outline reserve" aria-label="Réserver sur WhatsApp : ${w.title}" href="${workWa(w)}" target="_blank" rel="noopener">${icon('whatsapp')}Réserver sur WhatsApp</a></article>`).join('')}</div>
<p class="micro">Exemples visuels générés par IA. Demandez à voir mes réalisations sur WhatsApp.</p>`;
const faqList=faq.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('');
const html=readFileSync('index.html','utf8').replace(/\{\{([\w-]+)\}\}/g,(_,key)=>({burst,galleryUrl,courses:coursesGrid,works:worksGrid,faq:faqList})[key]||icon(key));
const pages=[{url:'/',section:'home',title:'Cours de dessin et de musique à domicile à Casablanca | Driss Art',
  desc:'Cours particuliers chez vous à Casablanca : piano, guitare ou violon à 300 DH/h et dessin à 500 DH/h. Portraits et tableaux sur commande. Réservez sur WhatsApp.',
  image:'dessin-musique',html}];
function crumbs(label,target='/#cours',name='Les cours'){
 return `<nav class="crumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a> / <a href="${target}">${name}</a> / <span>${label}</span></nav>`;
}
const more=`<section class="wrap more"><h2>${burst}Les cours à domicile</h2><div class="links">${courses.map(c=>`<a href="${c.url}">Cours de ${c.id} ${icon('arrow-up-right')}</a>`).join('')}</div></section>`;
for(const c of courses) {
 pages.push({url:c.url,section:'cours',title:`Cours de ${c.id} à domicile à Casablanca | Driss Art`,desc:c.meta,image:c.id,
 html:`<main id="contenu"><div class="wrap">
 ${crumbs(c.title)}
 <div class="detail"><div><h1>Cours de ${c.id} <span>à domicile à Casablanca</span></h1>
 <p>${c.intro}</p><div class="actions">${price(c)}
 <a class="button primary" data-book="${c.id}" href="${courseWa(c)}">${icon('whatsapp')}Réserver un cours</a></div></div>
 <img alt="${c.alt}" src="/art/${c.id}.webp" width="615" height="615"></div></div>
 <section class="tinted section"><div class="wrap"><h2>${burst}Au programme</h2>
 <div class="lesson">${c.lessons.map(([title,text])=>`<div><h3>${title}</h3><p>${text}</p></div>`).join('')}</div></div></section>
 <section class="wrap prepare"><h2>Avant le cours</h2><p>${c.tip} Ajoutez votre quartier à Casablanca et vos disponibilités pour convenir d’un créneau.</p>
 <a class="button primary" href="${courseWa(c)}" target="_blank" rel="noopener">${icon('whatsapp')}Contacter Driss sur WhatsApp</a></section>${more}</main>`});
}
pages.push({url:galleryUrl,section:'creations',title:'Portraits d’après photo et tableaux à Casablanca | Driss Art',image:'portrait',
 desc:'Commandez un portrait au crayon, en solo, en couple ou en famille, ou un tableau personnalisé à Casablanca. Formats, tarifs et délais sur devis avec Driss Art.',
 html:`<main id="contenu"><div class="wrap gallery-page">${crumbs('Sur commande','/#creations','Créations')}
 <h1>Portraits et tableaux <span>sur mesure à Casablanca</span></h1>
 <p class="sub">Un portrait d’après photo ou une peinture inspirée d’un lieu qui vous tient à cœur ? Choisissez le projet qui vous ressemble. Le tarif dépend du format, du sujet et du nombre de visages.</p>${worksGrid}</div>
 <section class="tinted section"><div class="wrap"><h2>${burst}Préparer votre commande</h2>
 <div class="lesson"><div><h3>Les photos</h3><p>Pour un portrait, choisissez une photo nette, sans filtre, où les yeux sont bien visibles. Je peux réunir plusieurs personnes à partir de photos séparées.</p></div>
 <div><h3>Le format</h3><p>Indiquez la taille souhaitée et le nombre de personnes. Pour une toile, décrivez le sujet et les couleurs à privilégier, ou partagez une photo de la pièce.</p></div>
 <div><h3>Le devis</h3><p>Envoyez les références dans WhatsApp avec la date souhaitée. Je vous communique le tarif et le délai avant que vous confirmiez votre commande.</p></div></div>
 <a class="button primary" target="_blank" rel="noopener" href="${wa('je souhaite un devis pour une création sur mesure à Casablanca.')}">${icon('whatsapp')}Demander un devis</a></div></section>${more}</main>`});
const org={'@type':'Organization','@id':base+'/#driss-art',name:site,url:base+'/',telephone:phone,
 areaServed:{'@type':'City',name:'Casablanca',containedInPlace:{'@type':'Country',name:'Maroc'}},
 image:base+'/art/dessin-musique.webp',logo:base+'/art/icon.png'};
const provider={'@id':org['@id']};
const services=courses.map(c=>({'@type':'Service','@id':base+c.url+'#service',url:base+c.url,
 name:`Cours particulier de ${c.id} à domicile à Casablanca`,description:c.meta,areaServed:org.areaServed,provider,
 offers:{'@type':'Offer',url:base+c.url,price:c.price,priceCurrency:'MAD',
 priceSpecification:{'@type':'UnitPriceSpecification',price:c.price,priceCurrency:'MAD',unitCode:'HUR',unitText:'heure'}}}));
services.push({'@type':'Service','@id':base+galleryUrl+'#service',url:base+galleryUrl,name:'Portraits et tableaux sur commande à Casablanca',areaServed:org.areaServed,provider});
for(const p of pages){
 const home=p.section==='home',url=base+p.url;
 const graph=[org,{'@type':'WebSite','@id':base+'/#site',url:base+'/',name:site,inLanguage:'fr-MA',publisher:provider},
 {'@type':'WebPage',url,name:p.title,description:p.desc,inLanguage:'fr-MA',isPartOf:{'@id':base+'/#site'}},
 ...services.filter(s=>home||s.url===url)];
 if(!home)graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Accueil',item:base+'/'},{'@type':'ListItem',position:2,name:p.title.split(' |')[0],item:url}]});
 const page=`<!doctype html>
<html lang="fr-MA"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}"><link rel="canonical" href="${url}">
<meta name="theme-color" content="#fdfbf6"><meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:locale" content="fr_MA"><meta property="og:type" content="website"><meta property="og:site_name" content="Driss Art">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${base}/art/${p.image}.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/art/icon.png"><link rel="apple-touch-icon" href="/art/icon.png">
${['anton','dm','mr-dafoe'].map(f=>`<link rel="preload" href="/art/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}
<link rel="stylesheet" href="/atelier.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
${home?`<script>try{if(!location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('driss-welcome')){sessionStorage.setItem('driss-welcome','1');document.documentElement.classList.add('welcome')}}catch{}</script>`:''}
<script src="/atelier.js" defer></script>
</head><body data-area="${p.section}">${home?intro:''}${header}${p.html}${footer}
${p.section!=='creations'?booking:''}${p.section!=='cours'?galleryDialog:''}
</body></html>`;
 writeFileSync(out+(home?'/index':p.url)+'.html',page);
}
writeFileSync(out+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+base+p.url+'</loc></url>').join('\n')+'\n</urlset>\n');
writeFileSync(out+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
