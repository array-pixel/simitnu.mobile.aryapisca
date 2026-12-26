/* ===== Kalender libur: tanggal merah + cuti bersama (SKB 3 Menteri) =====
   Perbarui daftar ini setiap terbit SKB tahun berikutnya. */
var LIBUR={
'2026-08-17':'Hari Kemerdekaan RI',
'2026-08-25':'Maulid Nabi Muhammad SAW',
'2026-12-24':'Cuti Bersama Natal',
'2026-12-25':'Hari Raya Natal',
'2027-01-01':'Tahun Baru 2027',
'2027-01-05':'Isra Mikraj Nabi Muhammad SAW',
'2027-02-05':'Cuti Bersama Imlek',
'2027-02-06':'Tahun Baru Imlek',
'2027-03-08':'Hari Suci Nyepi',
'2027-03-09':'Cuti Bersama Idulfitri',
'2027-03-10':'Idulfitri 1448 H',
'2027-03-11':'Idulfitri 1448 H',
'2027-03-12':'Cuti Bersama Idulfitri',
'2027-03-15':'Cuti Bersama Idulfitri',
'2027-03-25':'Cuti Bersama Wafat Yesus Kristus',
'2027-03-26':'Wafat Yesus Kristus',
'2027-03-28':'Paskah',
'2027-05-01':'Hari Buruh Internasional',
'2027-05-06':'Kenaikan Yesus Kristus',
'2027-05-17':'Iduladha 1448 H',
'2027-05-18':'Cuti Bersama Iduladha',
'2027-05-19':'Cuti Bersama Waisak',
'2027-05-20':'Hari Raya Waisak',
'2027-06-01':'Hari Lahir Pancasila',
'2027-06-06':'Tahun Baru Islam 1449 H',
'2027-08-15':'Maulid Nabi Muhammad SAW',
'2027-08-17':'Hari Kemerdekaan RI',
'2027-12-24':'Cuti Bersama Natal',
'2027-12-25':'Hari Raya Natal',
'2027-12-26':'Isra Mikraj Nabi Muhammad SAW'
};
var NH=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],NB=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
/* Alasan libur untuk tanggal 'YYYY-MM-DD', atau null jika hari kuliah */
function libur(iso){if(LIBUR[iso])return LIBUR[iso];var w=new Date(iso+'T00:00:00Z').getUTCDay();return w===0||w===6?'Libur akhir pekan':null}
function tglPendek(iso){var t=new Date(iso+'T00:00:00Z');return t.getUTCDate()+' '+NB[t.getUTCMonth()]+' '+t.getUTCFullYear()}

/* Jadwal mingguan bertanggal. Sabtu/Minggu menampilkan minggu berikutnya. */
function jadwalMinggu(lengkap){
var n=new Date(Date.now()+7*36e5),w=n.getUTCDay(),sen=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())+(w===6?2:w===0?1:1-w)*864e5,
mu='font-size:var(--text-label);color:var(--color-text-secondary);margin-top:2px',
o='<div style="'+mu+';margin-top:var(--sp-3)">Sabtu, Minggu, dan tanggal merah tidak ada kuliah.</div>';
for(var i=0;i<5;i++){var iso=new Date(sen+i*864e5).toISOString().slice(0,10),h=NH[i+1],off=libur(iso),d=JD.filter(function(x){return x[0]===h})[0];
o+='<div style="font-size:var(--text-body);font-weight:700;color:var('+(off?'--color-feedback-error':'--color-text-brand')+');margin:var(--sp-4) 0 var(--sp-2)">'+h+', '+tglPendek(iso)+'</div>';
if(off){o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-2)"><b style="color:var(--color-feedback-error)">Libur</b><div style="'+mu+'">'+off+'. Tidak ada jadwal kuliah.</div></div>';continue}
(d?d[1]:[]).forEach(function(m){o+='<div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-2);display:flex;gap:var(--sp-3)"><div style="flex:none;width:52px;font-size:var(--text-body);font-weight:700;line-height:18px">'+m[0]+'<br><span style="color:var(--color-text-secondary);font-weight:400">'+m[1]+'</span></div><div style="flex:1;border-left:1px solid var(--color-border);padding-left:var(--sp-3)"><div style="font-size:var(--text-body);font-weight:600;line-height:20px">'+m[2]+'</div><div style="'+mu+'">'+m[3]+' · '+m[4]+' SKS</div>'+(lengkap?'<div style="'+mu+'">'+m[5]+'</div>':'')+'<div style="'+mu+'">Kode MK: '+m[6]+'</div></div></div>'})}
return o}

/* Daftar tanggal merah dalam rentang [dari, sampai] untuk Kalender Akademik */
function daftarLibur(dari,sampai){var o='<div style="font-size:var(--text-body);font-weight:800;text-transform:uppercase;color:var(--color-feedback-error);margin:var(--sp-4) 0 var(--sp-2)">Tanggal merah &amp; cuti bersama</div><div class="card" style="overflow:hidden">';
Object.keys(LIBUR).sort().forEach(function(k){if(k<dari||k>sampai)return;o+='<div class="row" style="padding:var(--sp-3) var(--sp-4)"><b style="flex:none;width:96px;font-size:var(--text-body);color:var(--color-feedback-error)">'+tglPendek(k)+'</b><span style="flex:1">'+LIBUR[k]+'</span></div>'});
return o+'</div><p style="font-size:var(--text-label);color:var(--color-text-secondary)">Pada tanggal di atas serta Sabtu dan Minggu tidak ada kuliah.</p>'}
