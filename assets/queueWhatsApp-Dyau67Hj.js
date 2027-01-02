import{ac as N,bc as $,aL as h,d as g,A as I}from"./index-Bemcqn6I.js";const T=(s,r,n)=>{var l,d,A,o;const u=(((l=n.branch)==null?void 0:l.store_name)||((d=n.storeSettings)==null?void 0:d.name)||((A=n.storeSettings)==null?void 0:A.storeName)||"PRINTPRO PRINTING").toUpperCase(),a=(((o=n.branch)==null?void 0:o.name)||"PUSAT").toUpperCase(),e=s.customerName?`*${s.customerName.trim()}*`:"Pelanggan",i=$("customer",{branchId:s.branchId,ticketUuid:s.ticketUuid,appId:n.appId||h()});if(r==="TICKET_CREATED"){const t=typeof n.queuesAhead=="number"?`⏳ *Antrean di Depan:* ${n.queuesAhead} Orang
`:"",c=typeof n.estWaitMinutes=="number"&&n.estWaitMinutes>0?`⏱️ *Estimasi Tunggu:* ~${n.estWaitMinutes} Menit
`:"";return`*${u}*
*Cabang: ${a}*
━━━━━━━━━━━━━━━━━━━━━

Halo Kak ${e},
Nomor antrean Anda berhasil dibuat:

🎫 *NOMOR ANTREAN: ${s.displayNumber}*
🏢 *Layanan:* ${s.serviceName}
`+t+c+`📅 *Waktu:* ${new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})} WIB

━━━━━━━━━━━━━━━━━━━━━
📱 *Pantau Antrean Real-time di HP:*
${i}
━━━━━━━━━━━━━━━━━━━━━

_Nomor Anda akan dipanggil melalui suara di outlet dan notifikasi WhatsApp ini._
_Terima kasih atas kunjungan Anda!_`}if(r==="TICKET_CALLED"){const t=n.counterName?n.counterNumber?`${n.counterName} (Loket ${n.counterNumber})`:n.counterName:"Loket Pelayanan",c=n.operatorName?`👤 *Petugas:* ${n.operatorName}
`:"";return`📢 *PANGGILAN NOMOR ANTREAN!*
*${u} - ${a}*
━━━━━━━━━━━━━━━━━━━━━

Halo Kak ${e},
Nomor antrean Anda saat ini *SEDANG DIPANGGIL*:

🎫 *NOMOR ANTREAN: ${s.displayNumber}*
📍 *SILAKAN MENUJU: ${t.toUpperCase()}*
`+c+`⏰ *Waktu Panggil:* ${new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})} WIB

━━━━━━━━━━━━━━━━━━━━━
Mohon segera menuju ke *${t}*. Petugas kami siap melayani kebutuhan Anda.

📱 *Pantau Status:*
${i}

_Terima kasih atas kerja samanya!_`}const m=n.callCount||s.callCount+1,p=n.counterName||s.counterName||"Loket Pelayanan";return`⚠️ *PANGGILAN ULANG KE-${m}!*
*${u} - ${a}*
━━━━━━━━━━━━━━━━━━━━━

Halo Kak ${e},
Panggilan ulang untuk nomor antrean Anda:

🎫 *NOMOR ANTREAN: ${s.displayNumber}*
📍 *LOKET: ${p.toUpperCase()}*
⏰ *Waktu:* ${new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})} WIB

━━━━━━━━━━━━━━━━━━━━━
_Mohon segera mendekati loket pelayanan agar antrean Anda tidak dilewati petugas._

📱 *Pantau Status:*
${i}`},w=async(s,r,n)=>{if(!s.customerPhone||!s.customerPhone.trim())return{success:!1,message:"Nomor WhatsApp pelanggan tidak tersedia"};const u=N(s.customerPhone);if(!u||u.length<8)return{success:!1,message:"Format nomor WhatsApp tidak valid"};const a=n.branch||g.getBranches().find(o=>o.id===s.branchId)||null,e=n.storeSettings||g.getSettings(),i=(a==null?void 0:a.waGateway)||(e==null?void 0:e.waGateway)||"FONNTE",m=i==="CRM_THM"?(a==null?void 0:a.crmToken)||(e==null?void 0:e.crmToken)||(a==null?void 0:a.waToken)||(e==null?void 0:e.waToken):i==="WAGATE"||i==="CUSTOM_WAGATE"?(a==null?void 0:a.waToken)||(e==null?void 0:e.waToken):(a==null?void 0:a.fonnteToken)||(e==null?void 0:e.fonnteToken),p=(a==null?void 0:a.waDeviceId)||(e==null?void 0:e.waDeviceId),l=(a==null?void 0:a.waApiKey)||(e==null?void 0:e.waApiKey)||"",d=(a==null?void 0:a.waUrl)||(e==null?void 0:e.waUrl)||"",A=T(s,r,{...n,branch:a,storeSettings:e});if(!m)return console.info("Auto WA antrean: Gateway WhatsApp belum terkonfigurasi, pesan siap dikirim manual."),{success:!1,message:"Gateway WhatsApp belum terkonfigurasi. Anda dapat menggunakan tautan WhatsApp manual."};try{const o=u.includes("@g.us"),t=await I.sendWhatsapp(m,u,A,i,p,o,void 0,l,d);return t&&(t.status||t.success)?{success:!0,message:"Notifikasi WhatsApp berhasil terkirim"}:{success:!1,message:(t==null?void 0:t.reason)||(t==null?void 0:t.message)||"Gagal mengirim pesan via gateway"}}catch(o){return console.warn("Gagal memanggil API WhatsApp antrean:",o),{success:!1,message:(o==null?void 0:o.message)||"Koneksi API WhatsApp terputus"}}};function f(s,r,n){if(typeof s=="string")return`https://api.whatsapp.com/send?phone=${N(s)}&text=${encodeURIComponent(r)}`;const u=s,a=r||"TICKET_CREATED",e=u.customerPhone||"",i=N(e),m=T(u,a,n||{});return`https://api.whatsapp.com/send?phone=${i}&text=${encodeURIComponent(m)}`}export{f as g,w as s};
