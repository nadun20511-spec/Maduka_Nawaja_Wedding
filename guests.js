'use strict';
// Personal guest links and WhatsApp sharing.
(function(){
 const $=id=>document.getElementById(id);
 const params=new URLSearchParams(location.search);
 const guest=(params.get('guest')||params.get('to')||params.get('name')||'').trim().slice(0,150);
 const count=parseInt(params.get('count'),10);

 window.applyGuest=function(){
  if(count>=1){$('guest-count').value=Math.min(count,99);}
  if(!guest)return;
  $('guest-name').value=guest;
  ['cover-guest','rsvp-guest'].forEach(id=>{$(id).querySelector('strong').textContent=guest;$(id).hidden=false;});
 };
 window.applyGuest();

 let unlocked=false;
 const pin=$('pin-dialog'),manager=$('guest-dialog');
 function personalUrl(){
  const name=$('share-name').value.trim();
  const url=location.origin+location.pathname;
  return name?url+'?guest='+encodeURIComponent(name)+'&count='+encodeURIComponent($('share-count').value):url;
 }
 function preview(){
  const local=location.protocol==='file:';
  $('share-link').value=local?'':personalUrl();
  $('share-copy').disabled=$('share-send').disabled=local;
  $('share-status').textContent=local?'Upload the website first. Personal links work only on the live site.':'';
 }
 function openManager(){preview();manager.showModal();}
 function unlock(){
  if($('pin-input').value.trim()!==window.INVITATION_CONFIG?.adminPasscode){$('pin-error').textContent='Incorrect passcode! Please try again.';return;}
  unlocked=true;pin.close();openManager();
 }
 document.querySelectorAll('[data-guest-manager]').forEach(button=>button.addEventListener('click',()=>{
  if(unlocked){openManager();return;}
  $('pin-input').value='';$('pin-error').textContent='';pin.showModal();
 }));
 document.querySelectorAll('[data-guest-manager]').forEach(button=>button.hidden=!params.has('admin'));
 $('pin-submit').addEventListener('click',unlock);
 $('pin-input').addEventListener('keydown',event=>{if(event.key==='Enter')unlock();});
 document.querySelectorAll('.guest-dialog [data-close]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
 $('share-name').addEventListener('input',preview);
 $('share-count').addEventListener('change',preview);
 $('share-copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(personalUrl());$('share-status').textContent='Copied!';}
  catch(error){$('share-link').select();$('share-status').textContent='Press and hold the link to copy it.';}
 });
 $('share-send').addEventListener('click',()=>{
  const name=$('share-name').value.trim();
  if(!name){$('share-status').textContent="Please enter the Guest's Name first!";return;}
  const message=`Hi ${name} 🌸🌸\n\n`+
   `With so much love and happiness in our hearts, we're excited to invite you to celebrate the start of our journey together - Madhuka & Nawaja.\n\n`+
   `It would truly mean the world to us to have you with us on this special day 🕊️\n\n`+
   `Invitation: ${personalUrl()}\n\n`+
   `We can't wait to celebrate with you!`;
  let phone=$('share-phone').value.replace(/[^0-9]/g,'').replace(/^0/,'');
  if(phone&&!phone.startsWith('94'))phone='94'+phone;
  const text=encodeURIComponent(message);
  window.open(phone?`https://wa.me/${phone}?text=${text}`:`https://api.whatsapp.com/send?text=${text}`,'_blank');
 });
})();
