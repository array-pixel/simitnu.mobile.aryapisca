/* Captcha 4 digit. Diperiksa di browser saja, jadi belum mencegah bot yang serius. */
var CAP='';
function capBaru(){
  CAP=String(1000+Math.floor(Math.random()*9000));
  var c=document.getElementById('capc'),x=c.getContext('2d'),i;
  x.clearRect(0,0,c.width,c.height);x.fillStyle='#eef3ef';x.fillRect(0,0,c.width,c.height);
  for(i=0;i<6;i++){x.strokeStyle='rgba(0,90,50,.35)';x.beginPath();x.moveTo(Math.random()*160,Math.random()*48);x.lineTo(Math.random()*160,Math.random()*48);x.stroke()}
  x.fillStyle='#0f3d2a';x.font='bold 28px monospace';x.textBaseline='middle';
  for(i=0;i<4;i++){x.save();x.translate(25+i*34,24);x.rotate((Math.random()-.5)*.5);x.fillText(CAP[i],-8,0);x.restore()}
  document.getElementById('capi').value='';
}
/* true bila cocok; kode selalu diganti setelah dicoba */
function capCek(){var ok=document.getElementById('capi').value.trim()===CAP;capBaru();return ok}
document.getElementById('capr').onclick=capBaru;
capBaru();
