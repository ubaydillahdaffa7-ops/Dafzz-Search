/* QR generator adapter: uses the maintained qrcode-generator browser package. No API key. */
window.DafzzQR = {
 async render(text, target, size=240) {
  if (!text || !target) throw new Error("Masukkan teks atau URL terlebih dahulu.");
  if (!window.qrcode) {
   await new Promise((resolve,reject)=>{
    const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";
    s.onload=resolve;s.onerror=()=>reject(new Error("Library QR gagal dimuat. Periksa koneksi internet lalu coba lagi."));document.head.appendChild(s);
   });
  }
  const qr=window.qrcode(0,"M");qr.addData(String(text));qr.make();
  target.innerHTML=qr.createImgTag(Math.max(2,Math.floor(size/qr.getModuleCount())),4);
  const img=target.querySelector("img");if(img){img.style.width=size+"px";img.style.height=size+"px";img.alt="QR Code hasil generator";}
 }
};
