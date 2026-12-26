(() => {
  const $=s=>document.querySelector(s);
  const all=s=>Array.from(document.querySelectorAll(s));
  const intro=$('.intro');
  const finish=()=>{
    document.documentElement.classList.remove('welcome');
    intro?.remove();
  };
  if(intro){
    $('#skipIntro').onclick=finish;
    document.addEventListener('keydown',finish,{once:true});
    setTimeout(finish,2650);
  }
  const menu=$('.menu'),nav=$('#nav');
  const showMenu=open=>{
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
  };
  menu.onclick=()=>showMenu(!nav.classList.contains('open'));
  document.addEventListener('click',event=>{if(!menu.contains(event.target))showMenu(false)});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}
  });
  function setCurrent(area){
    all('#nav [data-area]').forEach(a=>{
      if(a.dataset.area===area)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  setCurrent(document.body.dataset.area);
  if(document.body.dataset.area==='home'){
    const sections=all('main section[id]');
    const update=()=>{
      let selected='home';
      sections.forEach(section=>{if(section.getBoundingClientRect().top<innerHeight*.4)selected=section.id});
      if((window.scrollY+innerHeight)>document.documentElement.scrollHeight-20)selected='faq';
      if(selected!==$('#nav [aria-current]')?.dataset.area)setCurrent(selected);
    };
    window.addEventListener('scroll',update,{passive:true});update();
  }
  if($('.filters')){
    $('.filters').hidden=false;
    all('[data-filter]').forEach(button=>button.onclick=()=>{
      all('[data-filter]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
      all('[data-group]').forEach(card=>{
        const wasHidden=card.hidden;
        card.hidden=button.dataset.filter!=='all'&&button.dataset.filter!==card.dataset.group;
        card.classList.toggle('show',wasHidden&&!card.hidden);
      });
    });
  }
  all('dialog').forEach(dialog=>{
    dialog.querySelector('[data-close]').onclick=()=>dialog.close();
    dialog.onclick=e=>{
      if(e.target!==dialog)return;
      const box=dialog.getBoundingClientRect();
      if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
    };
  });
  const book=$('#booking');
  if(book){
    const form=book.querySelector('form'),send=$('#send'),radios=all('[name="cours"]');
    const baseUrl=send.href.split('?')[0];
    function updateMessage(){
      const chosen=radios.find(r=>r.checked);
      const place=form.elements.quartier.value.trim();
      const when=form.elements.horaire.value.trim();
      const rate=chosen?.nextElementSibling.querySelector('b').textContent;
      const message=[`Bonjour Driss, je souhaite réserver un cours de ${chosen?.value||'musique ou de dessin'} à domicile à Casablanca${rate?' ('+rate+')':''}.`,
        place&&'Quartier : '+place,when&&'Disponibilités : '+when,'Quel créneau pouvez-vous me proposer ?'].filter(Boolean).join('\n');
      send.href=baseUrl+'?text='+encodeURIComponent(message);
    }
    form.addEventListener('input',updateMessage);
    form.onsubmit=e=>{e.preventDefault();send.click()};
    send.onclick=e=>{if(!form.reportValidity()){e.preventDefault();return}updateMessage()};
    all('[data-book]').forEach(item=>item.onclick=e=>{
      if(!book.showModal||e.metaKey||e.ctrlKey)return;
      e.preventDefault();
      radios.forEach(r=>r.checked=item.dataset.book===r.value);
      updateMessage();book.showModal();
    });
  }
  const light=$('#lightbox');
  if(light){
    const items=all('[data-gallery]');
    let active=0;
    function change(index){
      active=(index+items.length)%items.length;
      const item=items[active],article=item.closest('article');
      $('#artPhoto').src=item.href;
      $('#artPhoto').alt=item.querySelector('img').alt;
      $('#artName').textContent=article.querySelector('h3').textContent;
      $('#artSend').href=article.querySelector('.reserve').href;
    }
    items.forEach((item,index)=>item.onclick=e=>{
      if(!light.showModal||e.ctrlKey||e.metaKey)return;
      e.preventDefault();change(index);light.showModal();
    });
    all('[data-move]').forEach(b=>b.onclick=()=>change(active+Number(b.dataset.move)));
    light.onkeydown=e=>{
      if(e.key==='ArrowLeft')change(active-1);
      if(e.key==='ArrowRight')change(active+1);
    };
    let start;
    $('#artPhoto').ontouchstart=e=>{start=e.touches[0].clientX};
    $('#artPhoto').ontouchend=e=>{
      const dx=e.changedTouches[0].clientX-start;
      if(Math.abs(dx)>55)change(active-Math.sign(dx));
    };
  }
})();
