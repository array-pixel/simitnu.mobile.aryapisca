/* Login biometrik (sidik jari / wajah) memakai WebAuthn bawaan HP.
   Yang disimpan hanya ID kredensial dan ID akun, bukan kata sandi.
   Diperiksa di perangkat saja (belum diverifikasi server).
   Butuh HTTPS. Satu akun per perangkat.
   Nama kunci tidak diawali "simitnu" agar tidak terhapus oleh bersih-sesi.js. */
(function(){
var K='bio_akun',siap=false,sibuk=false;
function $(i){return document.getElementById(i)}
function baca(){try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}}
function hapus(){try{localStorage.removeItem(K)}catch(e){}segar()}
function ditolak(id,v){try{if(v)localStorage.setItem('bio_tolak_'+id,'1');return !!localStorage.getItem('bio_tolak_'+id)}catch(e){return false}}
function acak(n){return crypto.getRandomValues(new Uint8Array(n))}
function b64(b){return btoa(String.fromCharCode.apply(null,new Uint8Array(b)))}
function bin(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
/* Penanda kata sandi: berubah bila kata sandi diganti, sehingga biometrik harus diaktifkan ulang. */
function cap(r,id){return r==='mahasiswa'?SYNC.sandi.ambil(id).then(function(x){return x?x.salt:''}):Promise.resolve('')}
function saya(){return ROLE?{r:ROLE,id:ROLE==='dosen'?LOGIN.idTerakhir:KTM.nim}:null}
function aktifUntuk(a){var c=baca();return !!(c&&a&&c.r===a.r&&c.id===a.id)}

function daftar(a){
  if(sibuk)return;sibuk=true;
  /* Panggil create() langsung dari ketukan: Safari iOS mewajibkannya. */
  navigator.credentials.create({publicKey:{
    challenge:acak(32),rp:{name:'SIMITNU Mobile'},
    user:{id:acak(16),name:a.id,displayName:a.r==='mahasiswa'?KTM.nama:'Dosen '+a.id},
    pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
    authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},
    timeout:60000}})
  .then(function(k){return cap(a.r,a.id).then(function(s){
    localStorage.setItem(K,JSON.stringify({r:a.r,id:a.id,cred:b64(k.rawId),cap:s}));
    tutup();segar();toast('Login biometrik aktif.')})})
  .catch(function(e){toast(e&&e.name==='NotAllowedError'?'Aktivasi biometrik dibatalkan.':'Biometrik gagal diaktifkan.')})
  .then(function(){sibuk=false});
}

function masuk(){
  var c=baca(),er=$('lerr');if(!c||sibuk)return;sibuk=true;er.textContent='';
  navigator.credentials.get({publicKey:{
    challenge:acak(32),userVerification:'required',timeout:60000,
    allowCredentials:[{type:'public-key',id:bin(c.cred),transports:['internal']}]}})
  .then(function(k){
    /* Bit 0x04 = pengguna benar-benar diverifikasi (biometrik / kunci layar). */
    if(!(new Uint8Array(k.response.authenticatorData)[32]&4))throw new Error('uv');
    return cap(c.r,c.id).then(function(s){
      if(s!==c.cap){hapus();er.textContent='Kata sandi sudah diubah. Masuk dengan kata sandi, lalu aktifkan biometrik lagi.';return}
      LOGIN.masuk(c.r,c.id)})})
  .catch(function(){er.textContent='Biometrik tidak berhasil. Coba lagi atau masuk dengan kata sandi.'})
  .then(function(){sibuk=false});
}

/* Tombol di halaman login */
var tb=document.createElement('button');
tb.type='button';tb.id='biomasuk';tb.className='cta';tb.hidden=true;
tb.style.cssText='margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border);cursor:pointer';
tb.onclick=masuk;
$('lgf').querySelector('button[type=submit]').insertAdjacentElement('afterend',tb);

/* Tombol aktif/nonaktif di Profil Saya (mahasiswa) dan Lainnya (dosen) */
function saklar(id,dekat,posisi){
  var t=$(dekat);if(!siap||!t||$(id))return;
  var b=document.createElement('button');
  b.type='button';b.id=id;b.className='cta bio-saklar';
  b.style.cssText='margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border);cursor:pointer';
  b.onclick=function(){var a=saya();if(!a)return;
    if(aktifUntuk(a)){hapus();ditolak(a.id,true);toast('Login biometrik dimatikan.')}else daftar(a)};
  t.insertAdjacentElement(posisi,b);tulisSaklar();
}
function tulisSaklar(){
  var t=aktifUntuk(saya())?'Matikan Login Biometrik':'Aktifkan Login Biometrik';
  document.querySelectorAll('.bio-saklar').forEach(function(b){if(b.textContent!==t)b.textContent=t});
}
function pasang(){saklar('bioprofil','sandi','afterend');saklar('biodosen','dout','beforebegin')}
function segar(){
  var c=baca();tb.hidden=!(siap&&c);
  if(c)tb.textContent='Masuk dengan Biometrik ('+c.id+')';
  tulisSaklar();
}

/* Tawaran setelah login pertama dengan kata sandi */
function tutup(){var d=$('biotawar');if(d)d.remove()}
function tawarkan(){
  var a=saya();if(!siap||!a||aktifUntuk(a)||ditolak(a.id)||$('biotawar'))return;
  var d=document.createElement('div');d.id='biotawar';
  d.style.cssText='position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45)';
  d.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="biojdl" style="width:100%;max-width:480px;background:var(--color-surface);color:var(--color-text-primary);border-radius:20px 20px 0 0;padding:var(--sp-5) var(--sp-4) calc(var(--sp-4) + env(safe-area-inset-bottom,0px))"><h2 id="biojdl" style="margin:0;font-size:var(--text-headline)">Aktifkan login biometrik?</h2><p style="font-size:var(--text-body);color:var(--color-text-secondary)">Berikutnya cukup pakai sidik jari atau wajah, tanpa kata sandi dan captcha. Aktifkan hanya di HP milik sendiri.'+(baca()?' Akun biometrik sebelumnya di HP ini akan diganti.':'')+'</p><button type="button" class="cta" id="bioya" style="width:100%;cursor:pointer">Aktifkan</button><button type="button" class="cta" id="bionanti" style="width:100%;margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border);cursor:pointer">Nanti saja</button></div>';
  document.body.appendChild(d);
  $('bioya').onclick=function(){daftar(a)};
  $('bionanti').onclick=function(){ditolak(a.id,true);tutup()};
}
addEventListener('hashchange',function(){if(!ROLE)tutup();segar()});
window.BIO={tawarkan:tawarkan};

/* Hanya tampil di HP/tablet yang punya sensor atau kunci layar. */
if(window.PublicKeyCredential&&matchMedia('(pointer:coarse)').matches)
  PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(function(ada){
    siap=ada;if(!ada)return;segar();pasang();
    new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});
  }).catch(function(){});
})();
