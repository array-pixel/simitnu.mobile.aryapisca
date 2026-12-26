(function(){
var S=null,on=false,sel=document.getElementById('dmk'),seen=null,nt=null,ELM=document.getElementById('drekap');
var RO=[['101260006','Muhammad Arya'],['101260004','Piscabrian Boeny Saputra'],['101260007','A.Faqih Hudin'],['101260008','Galih Adi Hidayat'],['101260009','Elsa Sugiyanto'],['101260010','Isni Amalia']];RO.sort(function(a,b){return a[0]<b[0]?-1:1});
function p2(v){return('0'+v).slice(-2)}
function jamStr(t){return p2(t.getUTCHours())+'.'+p2(t.getUTCMinutes())+'.'+p2(t.getUTCSeconds())}
function e2(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function hm(j){return j.slice(0,8).replace(/\./g,':')}
JD.forEach(function(d){d[1].forEach(function(m){var o=document.createElement('option');o.value=m[6];o.textContent=m[2]+' ('+m[6]+')';sel.appendChild(o)})});
function nmMk(k){var n='';JD.forEach(function(d){d[1].forEach(function(m){if(m[6]===k)n=m[2]})});return n}
function sisa(){return S?Math.floor((S.mulai+900000-Date.now())/1000):0}
function buka(kode,jam,note){var t=wib(),off=libur(t.toISOString().slice(0,10));if(off){S=null;var b=document.getElementById('dbox');b.removeAttribute('data-k');b.innerHTML='<p style="font-weight:700;color:var(--color-feedback-error)">Libur: '+off+'</p><p>Tidak ada jadwal kuliah, absen tidak bisa dibuka.</p>';return}S={kode:kode,jam:jam,iso:t.toISOString().slice(0,10),note:note};var a=jam.split('.'),n=t.getUTCHours()*3600+t.getUTCMinutes()*60+t.getUTCSeconds();S.mulai=Date.now()-(n-(a[0]*3600+a[1]*60+ +a[2]))*1000;S.qr='SIMITNU-ABSEN|'+kode+'|'+S.iso+'|'+jam;sel.value=kode;SYNC.bukaSesi({kode:kode,iso:S.iso,jam:jam});tampil();rekap(SYNC.baca())}
function tampil(){var b=document.getElementById('dbox');if(!S)return;var s=sisa(),nm=nmMk(S.kode);
if(s<=0){b.setAttribute('data-k','x');b.innerHTML='<p style="font-weight:700;font-size:var(--text-title);color:var(--color-feedback-error)">Absen ditutup</p><p>'+e2(nm)+': batas 15 menit sudah lewat. Yang belum absen bisa diabsenkan manual di bawah.</p><p style="color:var(--color-text-primary)">'+wkAbsen(S.jam)+'</p>';return}
var key=S.qr+'|open',tm=document.getElementById('dtimer');if(b.getAttribute('data-k')===key&&tm){tm.textContent=p2(Math.floor(s/60))+':'+p2(s%60);return}b.setAttribute('data-k',key);
b.innerHTML='<p><b>'+e2(nm)+'</b></p><p>'+e2(S.note)+'</p><div style="display:flex;justify-content:center;margin:var(--sp-3) 0">'+qrSvg(S.qr,280)+'</div><div id="dtimer">'+p2(Math.floor(s/60))+':'+p2(s%60)+'</div><p>Sisa waktu absen</p><p style="color:var(--color-text-primary)">'+wkAbsen(S.jam)+'</p><div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-3)"><button class="dbtn" type="button" data-qa="dl" style="margin:0;background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Unduh PNG</button></div>';qrPrep()}
function auto(){if(S)return;var t=wib(),iso=t.toISOString().slice(0,10),d0=SYNC.baca().sesi;
if(d0&&d0.iso===iso){buka(d0.kode,d0.jam,'Sesi dilanjutkan dari data yang tersimpan.');return}
var H=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],now=t.getUTCHours()*60+t.getUTCMinutes();
JD.forEach(function(d){if(d[0]!==H[t.getUTCDay()])return;d[1].forEach(function(m){var a=m[0].split('.'),st=a[0]*60+ +a[1];if(!S&&now>=st&&now<st+15)buka(m[6],m[0]+'.00','Kelas sudah dimulai pukul '+m[0]+', kode QR muncul otomatis.')})})}
document.getElementById('dmulai').onclick=function(){buka(sel.value,jamStr(wib()),'Dibuka manual untuk uji coba.')};
function qrPng(cb){try{var n0=nmMk(S.kode),M=qrMake(S.qr),n=M.length,q=4,tot=n+2*q,u=900/tot,r='',a=S.jam.split('.'),c=(+a[0])*3600+(+a[1])*60+(+a[2])+900,hh=p2(Math.floor(c/3600)%24)+'.'+p2(Math.floor(c%3600/60));
for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(M[y][x])r+='<rect x="'+((x+q)*u).toFixed(2)+'" y="'+((y+q)*u).toFixed(2)+'" width="'+(u+.6).toFixed(2)+'" height="'+(u+.6).toFixed(2)+'"/>';
var cap='Absen '+n0+' ('+S.kode+'), berlaku 15 menit: '+S.jam.slice(0,5)+' sampai '+hh+' WIB, '+S.iso,fn='QR_Absen_'+S.kode+'_'+S.iso+'.png';
var sv='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1360"><rect width="1080" height="1360" fill="#fff"/><text x="540" y="90" text-anchor="middle" font-family="Arial,sans-serif" font-size="46" font-weight="700" fill="#0F766E">QR Absen SIMITNU</text><text x="540" y="150" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="700" fill="#10231F">'+e2(n0)+'</text><text x="540" y="198" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" fill="#4A5F5B">'+e2(S.kode)+' · '+e2(S.iso)+'</text><g transform="translate(90,230)" fill="#000"><rect width="900" height="900" fill="#fff"/>'+r+'</g><text x="540" y="1210" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#10231F">Berlaku 15 menit: '+S.jam.slice(0,5)+' – '+hh+' WIB</text><text x="540" y="1262" text-anchor="middle" font-family="Arial,sans-serif" font-size="26" fill="#4A5F5B">Scan lewat menu Scan Absen di SIMITNU Mobile</text><text x="540" y="1310" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" fill="#4A5F5B">KTM tidak berlaku untuk absen</text></svg>';
var im=new Image();im.onload=function(){var cv=document.createElement('canvas');cv.width=1080;cv.height=1360;cv.getContext('2d').drawImage(im,0,0,1080,1360);cv.toBlob(function(b){if(!b){toast('QR gagal dibuat, coba lagi.');return}cb(b,fn,cap)},'image/png')};
im.onerror=function(){toast('QR gagal dibuat, coba lagi.')};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv)}catch(e){toast('QR gagal dibuat, coba lagi.')}}
function qrSave(b,fn,alt){var dl=(window.claude&&claude.use)?claude.use('downloads'):Promise.resolve(null),ok=function(){toast(alt?'Bagikan belum didukung di perangkat ini, QR diunduh sebagai gambar ('+fn+').':'QR diunduh ('+fn+').')};
Promise.resolve(dl).then(function(d){if(d)return d.save({filename:fn,data:b}).then(ok);var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();a.remove();ok()}).catch(function(e){if(e&&e.code==='declined')return;toast('QR gagal diunduh, coba lagi.')})}
function qrPrep(){if(!S||S.pk===S.qr)return;var k=S.qr;S.pk=k;S.png=null;qrPng(function(bl,fn,cap){if(!S||S.qr!==k)return;var f=null;try{f=new File([bl],fn,{type:'image/png'})}catch(e){}S.png={b:bl,fn:fn,cap:cap,f:f}})}
document.getElementById('dbox').addEventListener('click',function(e){var t=e.target.closest?e.target.closest('[data-qa]'):null;if(!t||!S||sisa()<=0)return;if(S.png)qrSave(S.png.b,S.png.fn,false);else qrPng(function(b,fn){qrSave(b,fn,false)})});
function bunyi(){try{var A=window.AudioContext||window.webkitAudioContext,c=new A(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=.15;o.start();o.stop(c.currentTime+.18)}catch(e){}}
function kabar(a){var n=document.getElementById('dnotif');n.style.display='block';n.innerHTML='<b>\u2713 '+e2(a.nama)+'</b> (NIM '+e2(a.nim)+') baru saja hadir pukul '+e2(hm(a.jam));bunyi();clearTimeout(nt);nt=setTimeout(function(){n.style.display='none'},6000)}
function rekap(d){if(!on)return;var md=SYNC.mode()==='server'?'server (lintas perangkat)':'lokal (tab/browser yang sama)';
if(!S){ELM.innerHTML='<p style="margin:0"><b>Kehadiran mahasiswa</b></p><p>Mulai kelas dulu, daftar hadir akan terisi otomatis saat mahasiswa scan.</p><p style="font-size:var(--text-label)">Sinkron: '+md+'</p>';return}
var kk=S.kode+'|'+S.iso,h=d.hadir[kk]||{},tutup=sisa()<=0,rows=RO.slice(),n,baru={};
for(n in h)if(!RO.some(function(r){return r[0]===n}))rows.push([n,h[n].nama]);
var hd=rows.filter(function(r){return h[r[0]]}).length;
if(!seen||seen.k!==kk){seen={k:kk,n:{}};for(n in h)seen.n[n]=1}else for(n in h)if(!seen.n[n]){seen.n[n]=1;baru[n]=1;if(h[n].via!=='manual')kabar({nim:n,nama:h[n].nama,jam:h[n].jam})}
for(n in seen.n)if(!h[n])delete seen.n[n];
var o='<p style="margin:0;display:flex;justify-content:space-between;color:var(--color-text-primary)"><b>Kehadiran mahasiswa</b><b style="color:var(--color-text-brand)">'+hd+' hadir \u00b7 '+(rows.length-hd)+' belum</b></p><button class="dbtn" type="button" data-a="pdf" style="margin:var(--sp-2) 0 var(--sp-2);background:var(--color-surface);color:var(--color-text-brand);border:1px solid var(--color-border)">Unduh Rekap Absen (PDF)</button>';
rows.forEach(function(r,i){var v=h[r[0]],st;
if(v)st='<span style="text-align:right"><span style="font-variant-numeric:tabular-nums;color:var(--color-text-brand);font-weight:700">'+e2(hm(v.jam))+'</span>'+(v.via==='manual'?'<br><span style="font-size:var(--text-label);color:var(--color-text-secondary)">diabsenkan dosen</span>':'')+'</span><button type="button" class="dact x" data-a="batal" data-n="'+e2(r[0])+'">Batalkan</button>';
else st='<span style="color:'+(tutup?'var(--color-feedback-error)':'var(--color-text-secondary)')+';font-weight:700">Belum absen</span><button type="button" class="dact" data-a="manual" data-n="'+e2(r[0])+'" data-m="'+e2(r[1])+'">Absenkan</button>';
o+='<div class="drow'+(baru[r[0]]?' dbaru':'')+'"><span style="flex:1;min-width:0">'+(i+1)+'. '+e2(r[1])+' <span style="color:var(--color-text-secondary)">('+e2(r[0])+')</span></span><span style="display:flex;align-items:center;gap:var(--sp-2)">'+st+'</span></div>'});
o+='<p style="font-size:var(--text-label);margin-top:var(--sp-3)">Daftar mahasiswa kelas TF26C berisi contoh. Sinkron: '+md+'</p>';ELM.innerHTML=o}
ELM.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-a]');if(!b||!S)return;if(b.getAttribute('data-a')==='pdf'){rekapPdf();return}var n=b.getAttribute('data-n');
if(b.getAttribute('data-a')==='manual')SYNC.kirim(S.kode,S.iso,n,b.getAttribute('data-m'),jamStr(wib()),'manual');else SYNC.batal(S.kode,S.iso,n)});

/* ===== Unduh rekap absen (PDF teks, A4) ===== */
function pdfT(t){return String(t).replace(/[^\x20-\x7e]/g,'?').replace(/([\\()])/g,'\\$1')}
function tglID(iso){var B=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],a=iso.split('-');return (+a[2])+' '+B[+a[1]-1]+' '+a[0]}
function mkRekapPdf(m){
 var W=595,H=842,L=40,wd=[28,78,190,62,50,107],hd=['No','NIM','Nama','Status','Jam','Keterangan'],xs=[],x0=L,i;
 for(i=0;i<wd.length;i++){xs.push(x0);x0+=wd[i]}
 var pages=[],c,y;
 function tx(x,yy,t,sz,b){return 'BT /'+(b?'F2':'F1')+' '+sz+' Tf '+x.toFixed(1)+' '+yy.toFixed(1)+' Td ('+pdfT(t)+') Tj ET\n'}
 function ln(x1,y1,x2,g,w){return g+' G '+w+' w '+x1+' '+y1.toFixed(1)+' m '+x2+' '+y1.toFixed(1)+' l S\n'}
 function thead(){var o='0.86 0.93 0.89 rg '+L+' '+(y-18).toFixed(1)+' 515 20 re f 0 g\n';for(var k=0;k<hd.length;k++)o+=tx(xs[k]+4,y-12,hd[k],9,true);y-=20;return o}
 function np(first){c='';pages.push(c);y=H-50;if(first){c+=tx(L,y,'REKAP KEHADIRAN MAHASISWA',15,true);y-=16;c+=tx(L,y,'SIMITNU - ITS NU Pekalongan',10,false);y-=10;c+=ln(L,y,555,'0.3',1);y-=20;
  [['Mata kuliah',m.mk],['Kode',m.kode],['Kelas',m.kelas],['Tanggal',m.tgl],['Waktu absen',m.waktu],['Dosen',m.dosen]].forEach(function(r){c+=tx(L,y,r[0],10,false)+tx(L+90,y,': '+r[1],10,true);y-=15});y-=8}
  else{c+=tx(L,y,'Rekap Kehadiran - '+m.mk+' ('+m.kode+') - '+m.tgl,9,false);y-=22}
  c+=thead()}
 function fin(){pages[pages.length-1]=c}
 np(true);
 m.rows.forEach(function(r){if(y<80){fin();np(false)}
  for(var k=0;k<6;k++){var t=r[k];if(k===2&&t.length>38)t=t.slice(0,37)+'.';c+=tx(xs[k]+4,y-14,t,9.5,false)}
  c+=ln(L,y-20,555,'0.8',0.5);y-=20});
 if(y<170){fin();np(false)}
 y-=18;c+=tx(L,y,'Ringkasan: '+m.hadir+' hadir, '+(m.rows.length-m.hadir)+' belum absen, dari '+m.rows.length+' mahasiswa.',10,true);y-=15;
 c+=tx(L,y,'Dicetak dari SIMITNU: '+m.cetak,9,false);
 c+=tx(380,y,'Dosen Pengampu,',10,false);y-=56;c+=tx(380,y,m.dosen,10,true);c+=ln(380,y-3,555,'0.4',0.5);
 fin();
 var P=pages.length,out='%PDF-1.4\n',off=[],ids=[];
 function ob(n,b){off[n]=out.length;out+=n+' 0 obj\n'+b+'\nendobj\n'}
 var kids=[];for(i=0;i<P;i++)kids.push((5+2*i)+' 0 R');
 ob(1,'<< /Type /Catalog /Pages 2 0 R >>');ob(2,'<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+P+' >>');
 ob(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');ob(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
 for(i=0;i<P;i++){var cs=pages[i]+tx(L,30,'Halaman '+(i+1)+' dari '+P,8,false);
  ob(5+2*i,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+(6+2*i)+' 0 R >>');
  ob(6+2*i,'<< /Length '+cs.length+' >>\nstream\n'+cs+'endstream')}
 var N=5+2*P,xr=out.length;out+='xref\n0 '+N+'\n0000000000 65535 f \n';
 for(i=1;i<N;i++)out+=('0000000000'+off[i]).slice(-10)+' 00000 n \n';
 out+='trailer\n<< /Size '+N+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF';
 var u=new Uint8Array(out.length);for(i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;return u}
function rekapPdf(){if(!S)return;try{
 var d=SYNC.baca(),h=d.hadir[S.kode+'|'+S.iso]||{},rows=RO.slice(),n;
 for(n in h)if(!RO.some(function(r){return r[0]===n}))rows.push([n,h[n].nama]);
 var a=S.jam.split('.'),cc=(+a[0])*3600+(+a[1])*60+(+a[2])+900,hh=p2(Math.floor(cc/3600)%24)+'.'+p2(Math.floor(cc%3600/60)),t=wib(),hd=0;
 var data=rows.map(function(r,i){var v=h[r[0]];if(v)hd++;return [String(i+1),r[0],r[1],v?'Hadir':'Belum absen',v?hm(v.jam):'-',v?(v.via==='manual'?'Diabsenkan dosen':'Scan QR'):'-']});
 var dn=document.getElementById('dnama');
 var u=mkRekapPdf({mk:nmMk(S.kode),kode:S.kode,kelas:'TF26C',tgl:tglID(S.iso),waktu:S.jam.slice(0,5).replace('.',':')+' - '+hh.replace('.',':')+' WIB',dosen:dn?dn.textContent:'Dosen',rows:data,hadir:hd,cetak:tglID(t.toISOString().slice(0,10))+', '+t.toISOString().slice(11,16)+' WIB'});
 var b=new Blob([u],{type:'application/pdf'}),fn='Rekap_Absen_'+S.kode+'_'+S.iso+'.pdf',ok=function(){toast('Rekap absen diunduh ('+fn+').')};
 var dl=(window.claude&&claude.use)?claude.use('downloads'):Promise.resolve(null);
 Promise.resolve(dl).then(function(dd){if(dd)return dd.save({filename:fn,data:b}).then(ok);var el=document.createElement('a');el.href=URL.createObjectURL(b);el.download=fn;document.body.appendChild(el);el.click();el.remove();ok()}).catch(function(e){if(e&&e.code==='declined')return;toast('Rekap gagal diunduh, coba lagi.')})
 }catch(e){toast('Rekap gagal dibuat, coba lagi.')}}
SYNC.pantau(rekap);
window.dsnMode=function(){var m=ROLE==='dosen'&&location.hash.indexOf('#dosen')===0;document.body.classList.toggle('dsn',m);if(m!==on){on=m;if(m){auto();tampil();rekap(SYNC.baca())}}return m};
setInterval(function(){if(!on)return;tampil();auto()},1000);
dsnMode();
})();
