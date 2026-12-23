/* Ganti foto profil. Setiap akun hanya bisa mengubah fotonya sendiri:
   ID diambil dari akun yang sedang login, bukan dari isian di halaman.
   Disimpan di Firestore (foto/<id>) dan dicadangkan di browser (foto_<id>). */
var FOTO=(function(){
var NIDN='0612345678',kabari=function(){},sibuk=false;
function idSaya(){return ROLE==='dosen'?NIDN:ROLE==='mahasiswa'?KTM.nim:''}
function lokal(id){try{return JSON.parse(localStorage.getItem('foto_'+id))}catch(e){return null}}
function baca(id){var c=lokal(id);return c&&c.d||''}
function catat(id,data,tunda){try{if(data)localStorage.setItem('foto_'+id,JSON.stringify({d:data,tunda:tunda}));else localStorage.removeItem('foto_'+id);return true}catch(e){return false}}
function segar(id){
  if(id===NIDN){var a=document.getElementById('dfoto');if(a)a.innerHTML=kotak(id,'HH')}
  kabari(id)}
/* Ambil versi terbaru dari server setelah login. */
function muat(id){
  segar(id);
  SYNC.foto.ambil(id).then(function(data){
    if(data===undefined)return;
    var c=lokal(id);
    if(c&&c.tunda){return SYNC.foto.tulis(id,c.d).then(function(ok){if(ok)catat(id,c.d,false)})}
    catat(id,data,false);segar(id)}).catch(function(){})}
function kotak(id,inisial){
  var d=baca(id),asli=id===NIDN?'':kotak.asli(id),src=d||asli;
  return '<div style="display:flex;align-items:center;gap:var(--sp-3);text-align:left">'
  +'<div style="width:72px;height:72px;border-radius:36px;overflow:hidden;flex:none;display:flex;align-items:center;justify-content:center;font-weight:700;background:var(--color-surface-brand);color:var(--color-text-brand)">'
  +(src?'<img src="'+src+'" alt="Foto profil" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%">':inisial)+'</div>'
  +'<div style="display:flex;flex-wrap:wrap;gap:var(--sp-2)"><button type="button" class="det" data-f="ganti" style="border:0;cursor:pointer;font-family:inherit">Ganti Foto</button>'
  +(d?'<button type="button" class="det" data-f="hapus" style="border:0;cursor:pointer;font-family:inherit;color:var(--color-feedback-error)">Hapus</button>':'')+'</div></div>'}
kotak.asli=function(){return ''};
/* Potong tengah rasio 3:4 dan kecilkan menjadi 360x480. */
function kecilkan(file){return new Promise(function(ok,no){
  var u=URL.createObjectURL(file),im=new Image();
  im.onload=function(){var w=im.naturalWidth,h=im.naturalHeight,sw=Math.min(w,h*3/4),sh=sw*4/3,cv=document.createElement('canvas'),g=cv.getContext('2d');
    cv.width=360;cv.height=480;g.fillStyle='#fff';g.fillRect(0,0,360,480);
    g.drawImage(im,(w-sw)/2,(h-sh)/2,sw,sh,0,0,360,480);URL.revokeObjectURL(u);ok(cv.toDataURL('image/jpeg',.85))};
  im.onerror=function(){URL.revokeObjectURL(u);no()};im.src=u})}
function simpan(id,data){
  var lama=baca(id);
  if(!catat(id,data,!!data)){toast('Browser menolak menyimpan foto.');return Promise.resolve()}
  segar(id);
  return SYNC.foto.tulis(id,data).then(function(ok){
    if(ok){catat(id,data,false);toast(data?'Foto profil diperbarui.':'Foto profil dihapus.');return}
    if(!data){catat(id,lama,false);segar(id);toast('Gagal menghapus foto di server. Coba lagi.');return}
    toast('Foto tersimpan di perangkat ini saja, belum masuk ke server.')})}
var inp=document.createElement('input');inp.type='file';inp.accept='image/jpeg,image/png,image/webp';inp.style.display='none';inp.id='fotofile';
document.body.appendChild(inp);
var pemilik='';
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-f]');if(!b||!idSaya()||sibuk)return;
  if(b.getAttribute('data-f')==='ganti'){pemilik=idSaya();inp.value='';inp.click()}
  else simpan(idSaya(),'')});
inp.onchange=function(){
  var f=inp.files[0],id=pemilik;if(!f||!id||id!==idSaya())return;
  if(!/^image\/(jpeg|png|webp)$/.test(f.type)){toast('Pilih foto JPG, PNG, atau WEBP.');return}
  if(f.size>8*1048576){toast('Ukuran foto maksimal 8 MB.');return}
  sibuk=true;
  kecilkan(f).then(function(d){if(id===idSaya())return simpan(id,d)},function(){toast('Foto tidak bisa dibuka.')})
  .then(function(){sibuk=false},function(){sibuk=false;toast('Foto gagal disimpan. Coba lagi.')})};
return{muat:muat,baca:baca,kotak:kotak,pantau:function(f){kabari=f}};
})();
