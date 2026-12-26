/* Akun Administrator: reset kata sandi dan biometrik.
   Pengguna: admin. Kata sandi awal: AdminITSNU2026 (wajib diganti saat pertama masuk).
   Diperiksa di browser; amankan juga aturan Firestore sebelum dipakai sungguhan. */
(function(){
var AWAL='AdminITSNU2026',gagal=0,kunciSampai=0;
var MHS=[['101260004','Piscabrian Boeny Saputra'],['101260006','Muhammad Arya'],['101260007','A.Faqih Hudin'],['101260008','Galih Adi Hidayat'],['101260009','Elsa Sugiyanto'],['101260010','Isni Amalia']];
var GARIS='background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)';
function $(i){return document.getElementById(i)}
function tombol(id,teks,gaya){return '<button type="button" class="cta" id="'+id+'" style="width:100%;margin-top:var(--sp-3);cursor:pointer;'+(gaya||'')+'">'+teks+'</button>'}
function kolom(id,label){return '<label style="display:block;margin-top:var(--sp-4);font-size:var(--text-body)">'+label+'<input type="password" id="'+id+'" style="display:block;box-sizing:border-box;width:100%;min-height:48px;margin-top:var(--sp-1);padding:0 48px 0 var(--sp-3);font:inherit;font-size:16px;color:var(--color-text-primary);background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--r-sm)"></label>'}
function pesan(t){var p=$('admpesan');if(p)p.textContent=t}
function gagalSimpan(e){var k=e&&(e.code||e.message)||'';
  return 'Gagal menyimpan ke server'+(k?' ('+k+')':'')+'.'+(k==='permission-denied'?' Aturan Firestore menolak data ini.':'')}
function tutup(){var d=$('admin');if(d)d.remove()}
function isi(h){$('admisi').innerHTML=h+'<p id="admpesan" role="status" style="font-size:var(--text-body);font-weight:700;min-height:20px"></p>'+tombol('admx','Keluar',GARIS);$('admx').onclick=tutup}
function baru(salt){return {salt:salt,hash:salt+salt,t:Date.now()}}
function acak(){return hex(crypto.getRandomValues(new Uint8Array(16)))}

function formMasuk(){
  isi(kolom('admpw','Kata sandi admin')+tombol('admok','Masuk'));
  $('admok').onclick=function(){
    var p=$('admpw').value,b=this;
    if(Date.now()<kunciSampai){pesan('Terlalu banyak percobaan. Tunggu 1 menit.');return}
    if(!p){pesan('Isi kata sandi admin.');return}
    b.disabled=true;pesan('Memeriksa...');
    SYNC.sandi.ambil('admin').then(function(r){
      return (r?hashSandi(p,r.salt).then(function(h){return h===r.hash}):Promise.resolve(p===AWAL)).then(function(ok){
        b.disabled=false;
        if(!ok){if(++gagal>=5){gagal=0;kunciSampai=Date.now()+60000}pesan('Kata sandi admin salah.');return}
        gagal=0;if(r)daftar();else formSandi(true)})
    }).catch(function(){b.disabled=false;pesan('Server tidak bisa dihubungi. Coba lagi.')});
  };
}

function formSandi(wajib){
  isi((wajib?'<p style="font-size:var(--text-body)">Ganti kata sandi awal sebelum melanjutkan.</p>':'')+kolom('adm1','Kata sandi admin baru (minimal 8 karakter)')+kolom('adm2','Ulangi kata sandi baru')+tombol('admsimpan','Simpan'));
  $('admsimpan').onclick=function(){
    var p=$('adm1').value,b=this;
    var m=p.length<8?'Minimal 8 karakter.':p===AWAL?'Jangan memakai kata sandi awal.':p!==$('adm2').value?'Ulangan tidak sama.':'';
    if(m){pesan(m);return}
    b.disabled=true;pesan('Menyimpan...');
    simpanSandi('admin',p).then(function(){daftar();pesan('Kata sandi admin disimpan.')})
    .catch(function(e){b.disabled=false;pesan(gagalSimpan(e))});
  };
}

function daftar(){
  function baris(id,nama,sandi){
    return '<div class="card" style="padding:var(--sp-3);margin-top:var(--sp-3)"><b style="font-size:var(--text-body)">'+nama+'</b><div class="sr-kecil">'+id+'</div><div style="display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-top:var(--sp-2)">'
    +(sandi?'<button type="button" class="det" data-adm="sandi" data-id="'+id+'" style="border:0;cursor:pointer">Reset Kata Sandi</button>':'')
    +'<button type="button" class="det" data-adm="bio" data-id="'+id+'" style="border:0;cursor:pointer">Reset Biometrik</button></div></div>'}
  isi('<p class="sr-kecil">Reset kata sandi mengembalikan sandi ke NIM dan sekaligus mematikan biometrik akun tersebut.</p>'
    +MHS.map(function(m){return baris(m[0],m[1],true)}).join('')+baris('0612345678','Dosen: Husni Hidayat, M.Kom',false)
    +tombol('admganti','Ganti Kata Sandi Admin',GARIS));
  $('admganti').onclick=function(){formSandi(false)};
}

function klik(e){
  var b=e.target.closest('[data-adm]');if(!b)return;
  /* Ketuk dua kali sebagai konfirmasi. */
  if(!b.dataset.yakin){b.dataset.yakin=b.textContent;b.textContent='Ketuk lagi untuk reset';
    setTimeout(function(){if(b.dataset.yakin){b.textContent=b.dataset.yakin;delete b.dataset.yakin}},4000);return}
  var id=b.dataset.id,jenis=b.dataset.adm;b.textContent=b.dataset.yakin;delete b.dataset.yakin;b.disabled=true;pesan('Memproses...');
  (jenis==='sandi'?simpanSandi(id,id):SYNC.sandi.tulis('bio_'+id,baru(acak()))).then(function(){
    b.disabled=false;pesan(jenis==='sandi'?'Kata sandi '+id+' direset ke NIM.':'Biometrik '+id+' direset.')
  }).catch(function(e){b.disabled=false;pesan(gagalSimpan(e))});
}

function buka(){
  if($('admin'))return;
  var d=document.createElement('div');d.id='admin';
  d.style.cssText='position:fixed;inset:0;z-index:60;overflow-y:auto;background:var(--color-surface);color:var(--color-text-primary);padding:var(--sp-5) var(--sp-4)';
  d.innerHTML='<div style="max-width:480px;margin:0 auto"><h2 style="margin:0;font-size:var(--text-headline)">Administrator</h2><div id="admisi"></div></div>';
  d.addEventListener('click',klik);document.body.appendChild(d);formMasuk();
}
var t=document.createElement('button');
t.type='button';t.id='admbuka';t.title='Administrator';t.setAttribute('aria-label','Masuk sebagai Administrator');
t.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><circle cx="12" cy="10" r="2.2"/><path d="M8.5 16c.8-1.8 2-2.6 3.5-2.6s2.7.8 3.5 2.6"/></svg>';
t.style.cssText='display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:var(--sp-3) auto 0;padding:0;border:1px solid var(--color-border);border-radius:22px;background:transparent;color:var(--color-text-brand);cursor:pointer';
t.onclick=buka;
$('biomasuk').insertAdjacentElement('afterend',t);
addEventListener('hashchange',tutup);
})();
