(function(){
var T=['beranda','jadwal','kelas','lainnya'],TT={beranda:'Beranda',jadwal:'Jadwal Mengajar',kelas:'Kelas dan QR Absen',lainnya:'Lainnya'};
function $(i){return document.getElementById(i)}
function cls(l){document.body.classList.toggle('lgn',l)}
function go(h){if(location.hash!==h)location.replace(h)}
function dm(){if(window.dsnMode)dsnMode()}
var jd='';JD.forEach(function(d){jd+='<div style="font-size:var(--text-body);font-weight:700;color:var(--color-text-brand);margin:var(--sp-4) 0 var(--sp-2)">'+d[0]+'</div>';d[1].forEach(function(m){jd+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-2);display:flex;gap:var(--sp-3)"><div style="flex:none;width:52px;font-size:var(--text-body);font-weight:700;line-height:18px">'+m[0]+'<br><span style="color:var(--color-text-secondary);font-weight:400">'+m[1]+'</span></div><div style="flex:1;border-left:1px solid var(--color-border);padding-left:var(--sp-3)"><div style="font-size:var(--text-body);font-weight:600">'+m[2]+'</div><div style="font-size:var(--text-label);color:var(--color-text-secondary);margin-top:2px">'+m[3]+' · '+m[4]+' SKS · Kode: '+m[6]+'</div></div></div>'})});
$('dt-jadwal').innerHTML='<span class="dchip">Jadwal contoh</span>'+jd;
window.authGate=function(){
 var h=(location.hash||'').slice(1);
 if(!ROLE){cls(true);if(h!=='login')go('#login');dm();return true}
 if(ROLE==='dosen'){var t=h.indexOf('dosen')===0?h.replace(/^dosen-?/,'')||'beranda':'';
  if(T.indexOf(t)<0){go('#dosen');t='beranda';if(h.length&&h.indexOf('dosen')!==0)toast('Akses ditolak: halaman khusus mahasiswa.')}
  cls(false);dm();
  T.forEach(function(k){var on=k===t;$('dt-'+k).classList.toggle('on',on);var a=document.querySelector('#dnav a[data-d="'+k+'"]');a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('dttl').textContent=TT[t];$('dsnroot').querySelector('main').scrollTop=0;return true}
 cls(false);dm();
 if(h==='login'||h.indexOf('dosen')===0){if(h!=='login')toast('Akses ditolak: halaman khusus dosen.');go('#beranda');return true}
 return false};
window.logout=function(){capBaru();if(window.kunciLepas)kunciLepas();ROLE=null;$('lerr').textContent='';location.hash='#login';authGate()};
$('dout').onclick=logout;
var D={mahasiswa:['NIM',''],dosen:['NIDN','0612345678']};
/* Registri akun mahasiswa (prototipe): NIM + data KTM/profil */
var AKUN={
'101260006':{nama:'Muhammad Arya Mahardhika',nim:'101260006',prodi:'Teknologi Informasi',angk:'2026',exp:'31 Agustus 2030',ttl:'Pekalongan, 1 Januari 2007',jk:'Laki-laki',wali:'Nur Hayati, M.Kom.',foto:KTM.foto,hp:KT.hp,em:KT.em,al:KT.al},
'101260004':{nama:'Piscabrian Boeny Saputra',nim:'101260004',prodi:'Teknologi Informasi',angk:'2026',exp:'31 Agustus 2030',ttl:'-',jk:'-',wali:'Nur Hayati, M.Kom.',foto:'',hp:'',em:'',al:''}
};
[['101260007','A.Faqih Hudin'],['101260008','Galih Adi Hidayat'],['101260009','Elsa Sugiyanto'],['101260010','Isni Amalia']].forEach(function(x){AKUN[x[0]]={nama:x[1],nim:x[0],prodi:'Teknologi Informasi',angk:'2026',exp:'31 Agustus 2030',ttl:'-',jk:'-',wali:'Nur Hayati, M.Kom.',foto:'',hp:'',em:'',al:''}});
/* Foto dibaca dari img/foto-<NIM>.(jpg|jpeg|png|webp). Tidak ada file = tampil inisial. */
Object.keys(AKUN).forEach(function(n){AKUN[n].foto='';cariFoto('img/foto-'+n,function(src){
  AKUN[n].asli=src;terapkanFoto(n)})});
/* Foto unggahan pemilik akun didahulukan daripada file di folder img. */
function terapkanFoto(n){var c=AKUN[n];if(!c)return;c.foto=FOTO.baca(n)||c.asli||'';
  if(KTM.nim!==n)return;KTM.foto=c.foto;setAvatar();
  if(document.querySelector('.kt')){var isi={};document.querySelectorAll('.kt').forEach(function(e){isi[e.getAttribute('data-k')]=e.value});route();
    document.querySelectorAll('.kt').forEach(function(e){var k=e.getAttribute('data-k');if(k in isi)e.value=isi[k]})}}
FOTO.kotak.asli=function(n){return AKUN[n]&&AKUN[n].asli||''};
FOTO.pantau(terapkanFoto);
function ini(n){var p=n.trim().split(/\s+/);return(p[0].charAt(0)+(p.length>1?p[1].charAt(0):'')).toUpperCase()}
window.ktmIni=function(){return ini(KTM.nama)};
function setAvatar(){var a=document.getElementById('avb');if(!a)return;a.textContent=ini(KTM.nama);if(KTM.foto){var i=new Image();i.alt='Foto '+KTM.nama;i.style.cssText='width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block';i.onload=function(){a.textContent='';a.appendChild(i)};i.src=KTM.foto}}
function pakaiAkun(c){KTM.nama=c.nama;KTM.nim=c.nim;KTM.prodi=c.prodi;KTM.angk=c.angk;KTM.exp=c.exp;KTM.ttl=c.ttl;KTM.jk=c.jk;KTM.wali=c.wali;c.foto=FOTO.baca(c.nim)||c.asli||'';KTM.foto=c.foto;
 NIM_MHS=c.nim;NAMA_MHS=c.nama;KT.hp=c.hp;KT.em=c.em;KT.al=c.al;
 $('hnm').textContent=c.nama;$('hni').textContent=c.nim+' · S1 '+c.prodi;setAvatar();
 try{HDR={};hidrat(SYNC.baca())}catch(e){}}
function akunRow(){var m=document.querySelector('input[name=lr]:checked').value==='mahasiswa';$('lpw').value=''}
document.querySelectorAll('input[name=lr]').forEach(function(r){r.onchange=function(){$('lidl').textContent=D[r.value][0];$('lid').value=D[r.value][1];akunRow()}});
akunRow();
var SID=Math.random().toString(36).slice(2)+Date.now().toString(36),KEY=null,HB=null,busy=false;
function devLbl(){var u=navigator.userAgent||'',o=/Android/i.test(u)?'Android':/iPhone|iPad|iPod/i.test(u)?'iOS':/Windows/i.test(u)?'Windows':/Mac/i.test(u)?'Mac':/Linux/i.test(u)?'Linux':'Perangkat',b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Firefox/i.test(u)?'Firefox':/Chrome/i.test(u)?'Chrome':/Safari/i.test(u)?'Safari':'Browser';return o+' - '+b}
function stopHB(){if(HB){clearInterval(HB);HB=null}}
window.kunciLepas=function(){stopHB();if(KEY){var k=KEY;KEY=null;SYNC.kunci.lepas(k,SID)}};
function startHB(){stopHB();HB=setInterval(function(){if(!KEY)return;SYNC.kunci.denyut(KEY,SID).then(function(r){if(!r.ok&&KEY){stopHB();KEY=null;window.logout();$('lerr').textContent='Sesi berakhir: akun ini dibuka di perangkat lain.'}})},15000)}
window.addEventListener('pagehide',function(){if(KEY)SYNC.kunci.lepasSync(KEY,SID)});
$('lgf').onsubmit=function(e){e.preventDefault();if(busy)return;var r=document.querySelector('input[name=lr]:checked').value,id=$('lid').value.trim(),c=null;
 if(!id||!$('lpw').value){$('lerr').textContent='Isi '+D[r][0]+' dan kata sandi dulu.';return}
 if(!capCek()){$('lerr').textContent='Kode captcha salah. Masukkan kode yang baru.';return}
 if(r==='mahasiswa'){c=AKUN[id];if(!c){$('lerr').textContent='NIM atau kata sandi salah.';return}}
 var key=(r==='dosen'?'dsn_':'mhs_')+id;busy=true;$('lerr').textContent='Memeriksa sesi...';
 (c?cocokSandi(id,$('lpw').value):Promise.resolve(true)).then(function(ok){
  if(!ok){busy=false;$('lerr').textContent='NIM atau kata sandi salah.';return}
  return SYNC.kunci.ambil(key,SID,devLbl()).then(function(res){busy=false;
  if(!res.ok){$('lerr').textContent='Akun ini sedang aktif di perangkat lain ('+res.dev+'). Keluar (logout) dulu dari perangkat tersebut, lalu masuk lagi di sini.';return}
  if(KEY&&KEY!==key)SYNC.kunci.lepas(KEY,SID);
  KEY=key;startHB();if(c)pakaiAkun(c);$('lerr').textContent='';ROLE=r;
  location.hash=r==='dosen'?'#dosen':'#beranda';authGate();if(r==='mahasiswa')route();FOTO.muat(r==='dosen'?'0612345678':id)})}).catch(function(e){busy=false;$('lerr').textContent=(e&&e.kunci)?e.message:'Gagal memeriksa sesi. Coba lagi.'})};
authGate();
})();
