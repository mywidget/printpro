import{bc as f,aL as g}from"./index-Bemcqn6I.js";const h=(e,d,t,i,p=0,l=0,m)=>{const s=d.thermalPaperSize==="80mm"?"80mm":"58mm",c=d.thermalPaperSize==="80mm"?300:220,u=(t==null?void 0:t.name)||(i==null?void 0:i.name)||(i==null?void 0:i.storeName)||"PRINTPRO PRINTING",o=(t==null?void 0:t.address)||(i==null?void 0:i.address)||"",n=(t==null?void 0:t.phone)||(i==null?void 0:i.phone)||"",a=window.open("","_blank","width=450,height=600");if(!a){alert("Pop-up terblokir oleh browser. Izinkan pop-up untuk mencetak tiket.");return}const r=f("customer",{branchId:e.branchId,ticketUuid:e.ticketUuid,appId:m||g()}),x=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&margin=0&data=${encodeURIComponent(r)}`,v=`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Tiket Antrean - ${e.displayNumber}</title>
        <meta charset="utf-8" />
        <style>
          @page {
            margin: 0;
            size: ${s} auto;
          }
          body {
            font-family: 'Courier New', Courier, monospace, -apple-system, BlinkMacSystemFont, sans-serif;
            margin: 0;
            padding: 10px 8px;
            width: ${c}px;
            background: #fff;
            color: #000;
            text-align: center;
            box-sizing: border-box;
            font-size: 12px;
            line-height: 1.3;
          }
          .title {
            font-size: 15px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 2px;
          }
          .sub {
            font-size: 10px;
            color: #333;
            margin-bottom: 6px;
          }
          .divider {
            border-top: 1px dashed #000;
            margin: 8px 0;
          }
          .service-name {
            font-size: 12px;
            font-weight: 800;
            margin-top: 2px;
            text-transform: uppercase;
          }
          .ticket-label {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #444;
          }
          .ticket-number {
            font-size: 38px;
            font-weight: 900;
            letter-spacing: 2px;
            margin: 4px 0 6px 0;
            font-family: 'Arial Black', Impact, sans-serif;
          }
          .info-table {
            width: 100%;
            text-align: left;
            font-size: 11px;
            margin: 6px 0;
          }
          .info-table td {
            padding: 1px 0;
          }
          .info-table td.val {
            text-align: right;
            font-weight: bold;
          }
          .stats-box {
            border: 1px solid #000;
            border-radius: 4px;
            padding: 6px 4px;
            margin: 6px 0;
            font-size: 11px;
          }
          .qr-container {
            margin: 8px auto 4px auto;
            text-align: center;
          }
          .qr-img {
            width: 110px;
            height: 110px;
            display: block;
            margin: 0 auto;
          }
          .footer {
            font-size: 10px;
            margin-top: 8px;
            color: #444;
          }
          @media print {
            body {
              width: 100%;
              padding: 4px;
            }
          }
        </style>
      </head>
      <body>
        <div class="title">${u}</div>
        ${o?`<div class="sub">${o}</div>`:""}
        ${n?`<div class="sub">Telp: ${n}</div>`:""}
        
        <div class="divider"></div>
        
        <div class="ticket-label">Nomor Antrean Anda</div>
        <div class="ticket-number">${e.displayNumber}</div>
        <div class="service-name">${e.serviceName}</div>

        <div class="divider"></div>

        <table class="info-table">
          <tr>
            <td>Waktu Ambil</td>
            <td class="val">${new Date(e.createdAt).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})} WIB</td>
          </tr>
          <tr>
            <td>Tanggal</td>
            <td class="val">${new Date(e.createdAt).toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}</td>
          </tr>
          ${e.customerName?`
          <tr>
            <td>Pelanggan</td>
            <td class="val">${e.customerName}</td>
          </tr>`:""}
        </table>

        <div class="stats-box">
          <div>Antrean di depan: <strong>${p} orang</strong></div>
          <div>Estimasi tunggu: <strong>~${l} menit</strong></div>
        </div>

        <div class="qr-container">
          <img class="qr-img" src="${x}" alt="QR Antrean" />
          <div style="font-size: 9px; font-weight: bold; margin-top: 3px;">Scan QR untuk Pantau Antrean di HP</div>
        </div>

        <div class="footer">
          <div>${d.thermalFooterNote||"Mohon menunggu sampai nomor Anda dipanggil."}</div>
          <div style="font-size: 8px; word-break: break-all; color: #777; margin-top: 4px;">
            ${r}
          </div>
        </div>

        <script>
          window.onload = function() {
            window.focus();
            window.print();
            setTimeout(function() {
              window.close();
            }, 800);
          };
        <\/script>
      </body>
    </html>
  `;a.document.open(),a.document.write(v),a.document.close()};export{h as p};
