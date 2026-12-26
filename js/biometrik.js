/* Login biometrik (sidik jari / wajah) memakai WebAuthn bawaan HP.
   Yang disimpan hanya ID kredensial dan ID akun, bukan kata sandi.
   Diperiksa di perangkat saja (belum diverifikasi server).
   Butuh HTTPS. Satu akun per peran (mahasiswa dan dosen) di tiap perangkat.
   Nama kunci tidak diawali "simitnu" agar tidak terhapus oleh bersih-sesi.js. */
(function(){
var K='bio_akun_',siap=false,sibuk=false;
function $(i){return document.getElementById(i)}
function baca(r){try{return JSON.parse(localStorage.getItem(K+r))}catch(e){return null}}
function hapus(r){try{localStorage.removeItem(K+r)}catch(e){}tulisSaklar()}
/* Pindahkan data aktivasi versi sebelumnya (satu akun per perangkat). */
try{var lama=JSON.parse(localStorage.getItem('bio_akun'));if(lama){localStorage.setItem(K+lama.r,JSON.stringify(lama));localStorage.removeItem('bio_akun')}}catch(e){}
function ditolak(id,v){try{if(v)localStorage.setItem('bio_tolak_'+id,'1');return !!localStorage.getItem('bio_tolak_'+id)}catch(e){return false}}
function acak(n){return crypto.getRandomValues(new Uint8Array(n))}
function b64(b){return btoa(String.fromCharCode.apply(null,new Uint8Array(b)))}
function bin(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
/* Penanda: berubah bila kata sandi diganti atau biometrik direset admin, sehingga harus diaktifkan ulang. */
function cap(r,id){var m=r==='mahasiswa';
  return Promise.all([m?SYNC.sandi.ambil(id):null,SYNC.sandi.ambil('bio_'+(m?id:'0612345678'))]).then(function(x){
    return (x[0]?x[0].salt:'')+(x[1]?'|'+x[1].salt:'')})}
function saya(){return ROLE?{r:ROLE,id:ROLE==='dosen'?LOGIN.idTerakhir:KTM.nim}:null}
function aktifUntuk(a){var c=a&&baca(a.r);return !!(c&&c.id===a.id)}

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
    localStorage.setItem(K+a.r,JSON.stringify({r:a.r,id:a.id,cred:b64(k.rawId),cap:s}));
    tutup();tulisSaklar();toast('Login biometrik aktif.')})})
  .catch(function(e){toast(e&&e.name==='NotAllowedError'?'Aktivasi biometrik dibatalkan.':'Biometrik gagal diaktifkan.')})
  .then(function(){sibuk=false});
}

function masuk(){
  var peran=document.querySelector('input[name=lr]:checked').value,c=baca(peran),er=$('lerr');if(sibuk)return;
  if(!siap){er.textContent='Biometrik tidak tersedia. Buka lewat HP (alamat HTTPS) yang punya sidik jari, wajah, atau kunci layar.';return}
  if(!c){er.textContent='Biometrik belum aktif. Masuk dengan kata sandi dulu, lalu aktifkan.';return}
  sibuk=true;er.textContent='';
  navigator.credentials.get({publicKey:{
    challenge:acak(32),userVerification:'required',timeout:60000,
    allowCredentials:[{type:'public-key',id:bin(c.cred),transports:['internal']}]}})
  .then(function(k){
    /* Bit 0x04 = pengguna benar-benar diverifikasi (biometrik / kunci layar). */
    if(!(new Uint8Array(k.response.authenticatorData)[32]&4))throw new Error('uv');
    return cap(c.r,c.id).then(function(s){
      if(s!==c.cap){hapus(c.r);er.textContent='Kata sandi diubah atau biometrik direset. Masuk dengan kata sandi, lalu aktifkan lagi.';return}
      LOGIN.masuk(c.r,c.id)})})
  .catch(function(){er.textContent='Biometrik tidak berhasil. Coba lagi atau masuk dengan kata sandi.'})
  .then(function(){sibuk=false});
}

/* Tombol di halaman login */
var tb=document.createElement('button');
tb.type='button';tb.id='biomasuk';tb.className='cta';tb.textContent='Masuk dengan Biometrik';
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
    if(aktifUntuk(a)){hapus(a.r);ditolak(a.id,true);toast('Login biometrik dimatikan.')}else daftar(a)};
  t.insertAdjacentElement(posisi,b);tulisSaklar();
}
function tulisSaklar(){
  var t=aktifUntuk(saya())?'Matikan Login Biometrik':'Aktifkan Login Biometrik';
  document.querySelectorAll('.bio-saklar').forEach(function(b){if(b.textContent!==t)b.textContent=t});
}
function pasang(){saklar('bioprofil','sandi','afterend');saklar('biodosen','dout','beforebegin')}
/* Tawaran setelah login pertama dengan kata sandi */
function tutup(){var d=$('biotawar');if(d)d.remove()}
function tawarkan(){
  var a=saya();if(!siap||!a)return;
  /* Aktivasi lama yang sudah direset dihapus, lalu ditawarkan lagi. */
  if(aktifUntuk(a)){cap(a.r,a.id).then(function(s){var c=baca(a.r);if(c&&c.cap!==s){hapus(a.r);tawarkan()}}).catch(function(){});return}
  if(ditolak(a.id)||$('biotawar'))return;
  var d=document.createElement('div');d.id='biotawar';
  d.style.cssText='position:fixed;inset:0;z-index:50;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.45)';
  d.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="biojdl" style="width:100%;max-width:480px;background:var(--color-surface);color:var(--color-text-primary);border-radius:20px 20px 0 0;padding:var(--sp-5) var(--sp-4) calc(var(--sp-4) + env(safe-area-inset-bottom,0px))"><h2 id="biojdl" style="margin:0;font-size:var(--text-headline)">Aktifkan login biometrik?</h2><p style="font-size:var(--text-body);color:var(--color-text-secondary)">Berikutnya cukup pakai sidik jari atau wajah, tanpa kata sandi dan captcha. Aktifkan hanya di HP milik sendiri.'+(baca(a.r)?' Akun biometrik sebelumnya di HP ini akan diganti.':'')+'</p><button type="button" class="cta" id="bioya" style="width:100%;cursor:pointer">Aktifkan</button><button type="button" class="cta" id="bionanti" style="width:100%;margin-top:var(--sp-3);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border);cursor:pointer">Nanti saja</button></div>';
  document.body.appendChild(d);
  $('bioya').onclick=function(){daftar(a)};
  $('bionanti').onclick=function(){ditolak(a.id,true);tutup()};
}
addEventListener('hashchange',function(){if(!ROLE)tutup();tulisSaklar()});
window.BIO={tawarkan:tawarkan};

/* Aktivasi hanya di HP/tablet yang punya sensor atau kunci layar. */
if(window.PublicKeyCredential&&matchMedia('(pointer:coarse)').matches)
  PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(function(ada){
    siap=ada;if(!ada)return;pasang();
    new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});
  }).catch(function(){});
})();
