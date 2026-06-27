let data=[];
fetch('data.json').then(r=>r.json()).then(j=>{data=j;const p=new URLSearchParams(location.search);if(p.get('no')){document.getElementById('no').value=p.get('no');cari();}});
function cari(){const n=document.getElementById('no').value.trim();const d=data.find(x=>x.no===n);const h=document.getElementById('hasil');
if(!d){h.innerHTML='<h2 style="color:red">SERTIFIKAT TIDAK DITEMUKAN</h2>';return;}
h.innerHTML=`<h2 style="color:lime">SERTIFIKAT VALID</h2>
<p><b>Nama:</b> ${d.nama}</p><p><b>No:</b> ${d.no}</p><p><b>Event:</b> ${d.event}</p><p><b>Tanggal:</b> ${d.tanggal}</p><p><b>Status:</b> ${d.status}</p>
<p><b>Ketua Panitia:</b> Jalaludin Romy, S.E.</p>`;}