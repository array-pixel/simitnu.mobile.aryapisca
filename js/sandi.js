/* Kata sandi mahasiswa: bawaan = NIM. Perubahan disimpan di server sebagai hash,
   sehingga berlaku di semua perangkat. Belum setara Firebase Authentication. */
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
function hashSandi(p,salt){var E=new TextEncoder();
  return crypto.subtle.importKey('raw',E.encode(p),'PBKDF2',false,['deriveBits']).then(function(k){
    return crypto.subtle.deriveBits({name:'PBKDF2',salt:E.encode(salt),iterations:100000,hash:'SHA-256'},k,256)}).then(hex)}
/* Sandi lama versi sebelumnya (tersimpan di browser ini saja). */
function sandiLokal(nim){try{return localStorage.getItem('sandi_'+nim)}catch(e){return null}}
function hapusLokal(nim){try{localStorage.removeItem('sandi_'+nim)}catch(e){}}
function simpanSandi(nim,p){var salt=hex(crypto.getRandomValues(new Uint8Array(16)));
  return hashSandi(p,salt).then(function(h){return SYNC.sandi.tulis(nim,{salt:salt,hash:h,t:Date.now()})}).then(function(){hapusLokal(nim)})}
/* true/false. Ditolak (reject) bila server tidak bisa dihubungi: jangan kembali ke NIM. */
function cocokSandi(nim,p){return SYNC.sandi.ambil(nim).then(function(r){
  if(r)return hashSandi(p,r.salt).then(function(h){if(h!==r.hash)return false;hapusLokal(nim);return true});
  var lama=sandiLokal(nim);
  if(p!==(lama||nim))return false;
  /* Pindahkan sandi lama dari browser ke server. */
  return lama?simpanSandi(nim,lama).then(function(){return true}):true})}
function sandiForm(){
  var t=document.getElementById('sandi');if(document.getElementById('sdbox'))return;
  var d=document.createElement('div');d.id='sdbox';d.className='card sr-item';
  d.innerHTML=[['sd0','Kata sandi lama'],['sd1','Kata sandi baru (minimal 6 karakter)'],['sd2','Ulangi kata sandi baru']].map(function(x){return '<label class="sr-f">'+x[1]+'<input type="password" id="'+x[0]+'"></label>'}).join('')+'<div class="sr-kecil" id="sderr" role="alert"></div><button type="button" class="det sr-utama" id="sdok">Simpan Kata Sandi</button>';
  t.parentNode.insertBefore(d,t.nextSibling);
  document.getElementById('sdok').onclick=function(){
    function v(i){return document.getElementById(i).value}
    var nim=KTM.nim,tb=this,er=document.getElementById('sderr'),baru=v('sd1');
    var m=baru.length<6?'Kata sandi baru minimal 6 karakter.':baru===nim?'Kata sandi baru tidak boleh sama dengan NIM.':baru!==v('sd2')?'Ulangan kata sandi tidak sama.':'';
    if(m){er.textContent=m;return}
    tb.disabled=true;er.textContent='Menyimpan...';
    cocokSandi(nim,v('sd0')).then(function(ok){
      if(!ok){tb.disabled=false;er.textContent='Kata sandi lama salah.';return}
      return simpanSandi(nim,baru).then(function(){d.remove();toast('Kata sandi berhasil diubah.')})
    }).catch(function(){tb.disabled=false;er.textContent='Gagal menyimpan ke server. Periksa koneksi lalu coba lagi.'});
  };
}
