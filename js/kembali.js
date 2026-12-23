/* Tombol kembali menuju halaman tempat menu diklik, pada posisi gulir semula.
   d = jumlah langkah di atas dashboard. */
(function(){
var main=document.getElementById('main'),gulir={},d=0,lama=location.hash,tunda=null,ganti=false;
function timpa(h){ganti=true;location.replace(h)}
document.addEventListener('click',function(e){
  gulir[location.hash]=main.scrollTop;
  var a=e.target.closest&&e.target.closest('a[href^="#"]');
  if(!a||a.hasAttribute('data-d'))return;
  var h=a.getAttribute('href');
  if(a.id==='back'){if(d>0){e.preventDefault();history.back()}return}
  if(!a.hasAttribute('data-n'))return; /* menu biasa: tambah satu langkah */
  /* menu bawah: selalu satu langkah di atas dashboard */
  if(d===0)return;
  e.preventDefault();
  if(h==='#beranda')history.go(-d);
  else if(h===location.hash)return;
  else if(d===1)timpa(h);
  else{tunda=h;history.go(1-d)}
},true);
window.addEventListener('hashchange',function(){
  if(tunda){var t=tunda;tunda=null;d=1;timpa(t);return}
  var h=location.hash,s=history.state,mundur=!!s;
  if(!s){
    /* entri baru (klik menu) atau pengganti entri lama (replace) */
    s={d:h==='#beranda'||lama==='#login'||lama===''?0:(ganti?d:d+1)};
    history.replaceState(s,'');
  }
  d=s.d;lama=h;ganti=false;
  var y=mundur?gulir[h]||0:0;setTimeout(function(){main.scrollTop=y},0);
});
})();
