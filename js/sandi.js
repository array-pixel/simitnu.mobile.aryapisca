/* Kata sandi mahasiswa: bawaan = NIM. Perubahan disimpan di browser ini saja
   (belum aman; ganti dengan Firebase Authentication saat database dibuat). */
function sandiDari(nim){try{return localStorage.getItem('sandi_'+nim)||nim}catch(e){return nim}}
function sandiForm(){
  var t=document.getElementById('sandi');if(document.getElementById('sdbox'))return;
  var d=document.createElement('div');d.id='sdbox';d.className='card sr-item';
  d.innerHTML=[['sd0','Kata sandi lama'],['sd1','Kata sandi baru (minimal 6 karakter)'],['sd2','Ulangi kata sandi baru']].map(function(x){return '<label class="sr-f">'+x[1]+'<input type="password" id="'+x[0]+'"></label>'}).join('')+'<div class="sr-kecil" id="sderr" role="alert"></div><button type="button" class="det sr-utama" id="sdok">Simpan Kata Sandi</button>';
  t.parentNode.insertBefore(d,t.nextSibling);
  document.getElementById('sdok').onclick=function(){
    function v(i){return document.getElementById(i).value}
    var nim=KTM.nim,m=v('sd0')!==sandiDari(nim)?'Kata sandi lama salah.':v('sd1').length<6?'Kata sandi baru minimal 6 karakter.':v('sd1')===nim?'Kata sandi baru tidak boleh sama dengan NIM.':v('sd1')!==v('sd2')?'Ulangan kata sandi tidak sama.':'';
    if(!m){try{localStorage.setItem('sandi_'+nim,v('sd1'))}catch(e){m='Browser menolak menyimpan kata sandi.'}}
    if(m){document.getElementById('sderr').textContent=m;return}
    d.remove();toast('Kata sandi berhasil diubah.');
  };
}
