'use strict';
(function(){
 const $=id=>document.getElementById(id);
 const grid=$('gallery-grid'),dialog=$('photo-dialog'),full=$('photo-full'),caption=$('photo-caption');
 const photos=(window.INVITATION_CONFIG?.gallery||[]).filter(p=>p&&p.src).slice(0,5);
 let current=0;
 function display(index){current=(index+photos.length)%photos.length;full.src=photos[current].src;full.alt='Madhuka and Nawaja photo '+(current+1);caption.textContent=(current+1)+' / '+photos.length;}
 photos.forEach((photo,i)=>{
  const button=document.createElement('button');button.type='button';button.className='gallery-photo rose-card';button.setAttribute('aria-label','View photo '+(i+1));
  const img=document.createElement('img');img.src=photo.src;img.alt='Madhuka and Nawaja photo '+(i+1);img.loading='lazy';
  button.append(img);button.addEventListener('click',()=>{display(i);dialog.showModal();});grid.append(button);
 });
 $('gallery-pending').hidden=photos.length>0;
 $('photo-close').addEventListener('click',()=>dialog.close());
 $('photo-prev').addEventListener('click',()=>display(current-1));
 $('photo-next').addEventListener('click',()=>display(current+1));
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')display(current-1);if(e.key==='ArrowRight')display(current+1);});
})();
