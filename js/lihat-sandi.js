/* Tombol mata untuk menampilkan / menyembunyikan semua kolom kata sandi. */
(function(){
var S='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
var BUKA=S+'</svg>',CORET=S+'<path d="M4 4l16 16"/></svg>';
function atur(i,b,lihat){i.type=lihat?'text':'password';b.innerHTML=lihat?BUKA:CORET;
  b.setAttribute('aria-label',lihat?'Sembunyikan kata sandi':'Tampilkan kata sandi');b.setAttribute('aria-pressed',lihat)}
function pasang(){document.querySelectorAll('input[type=password]:not([data-mata])').forEach(function(i){
  i.setAttribute('data-mata','');i.setAttribute('autocapitalize','off');i.spellcheck=false;
  if(i.parentNode.firstChild.nodeType===3)i.setAttribute('aria-label',i.parentNode.firstChild.textContent);
  var w=document.createElement('span'),b=document.createElement('button');
  w.className='sandi-bungkus';b.type='button';b.className='sandi-mata';
  i.parentNode.insertBefore(w,i);w.appendChild(i);w.appendChild(b);atur(i,b,false);
  b.onclick=function(e){e.preventDefault();atur(i,b,i.type==='password')};
})}
/* Kembali tersembunyi saat tombol Masuk ditekan atau peran diganti. */
function tutup(){document.querySelectorAll('.sandi-bungkus').forEach(function(w){atur(w.firstChild,w.lastChild,false)})}
document.addEventListener('submit',tutup,true);
document.addEventListener('change',function(e){if(e.target.name==='lr')tutup()});
new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});
pasang();
})();
