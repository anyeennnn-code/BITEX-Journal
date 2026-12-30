/* ---- 30/12/2026, chỉ ở Xanh navy và Titan đồng: bảy thay đổi giao diện, chuyển động An Yênnn chọn sau khi xem kho mẫu codexrui.com ----
   Chỉ học ý tưởng, mã viết riêng (giấy phép của kho đó không cho chia sẻ mã, repo này công khai).
   Mỗi hiệu ứng chạy một lần rồi dừng; thiết bị yêu cầu giảm chuyển động thì đổi thẳng sang kết quả. */

/* 1. Tổng quan: ba số liệu theo tháng dùng chung một biểu đồ lớn. Bấm ô nào thì đường uốn sang số liệu đó. Trục đổi theo từng số liệu, luôn bắt đầu từ 0. */
const SOCHU={tg:['Tác giả','tác giả mới được duyệt'],dk:['Người đăng ký','người đăng ký mới (gồm cả tác giả)'],doc:['Lượt đọc','lượt đọc']};
TQ.so='dk';let hUon;
const tranTruc=v=>{const x=Math.max(...v),p=10**Math.floor(Math.log10(x));return [1,1.5,2,2.5,3,4,5,6,8,10].find(m=>m*p>=x*1.1)*p};
const caoDiem=k=>{const t=tranTruc(SOTHANG[k]);return SOTHANG[k].map(s=>100-s/t*100)};
const hinhDuong=Y=>{const n=Y.length,P=Y.map((y,i)=>[(i+.5)/n*100,y]),C=duongCong(P),M=`M${P[0]}`;return [`${M}${C.join('')}V100H${P[0][0]}Z`,M+C.slice(0,-1).join(''),`M${P[n-2]}${C.at(-1)}`]};
const chuTruc=k=>{const t=tranTruc(SOTHANG[k]);return [0,1,2,3,4,5].map(i=>`<span style="bottom:${i*20}%">${soVN(t/5*i)}</span>`).join('')};
const cacThang=k=>{const v=SOTHANG[k],n=v.length,dinh=v.indexOf(Math.max(...v));return caoDiem(k).map((y,i)=>`<li style="--y:${y}%" class="${i==n-1||i==dinh?'hien':''} ${i==n-1&&v[i]<v[i-1]?'duoi':''}" data-thang="${i}"><b>${soVN(v[i])}</b><i></i><span>${t10(THG[i])}</span></li>`).join('')};
function bieuLon(){const k=TQ.so,D=hinhDuong(caoDiem(k));
 return `<section class="tq-muc"><h2>Theo từng tháng</h2><div class="tq-the tq-lon"><div class="o-so" role="group" aria-label="Chọn số liệu cho biểu đồ">${Object.entries(SOCHU).map(([q,[t]])=>`<button type="button" data-so="${q}" aria-pressed="${q==k}"><span>${t}</span><b>${soVN(SOTHANG[q].reduce((a,b)=>a+b))}</b><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${hinhDuong(caoDiem(q))[1]}"/></svg></button>`).join('')}</div>
 <p class="phu nho">Số trên ô là tổng từ tháng 4 đến ngày 22/10/2027. Bấm một ô để đổi biểu đồ, rê chuột vào một tháng để xem số.</p>
 <p class="so-lon" aria-live="polite"><b>${soVN(SOTHANG[k].at(-1))}</b> <span>${SOCHU[k][1]} trong tháng 10, tính tới ngày 22</span></p>
 <div class="ve-lon"><div class="truc" aria-hidden="true">${chuTruc(k)}</div><div class="ve-duong" tabindex="0" role="group" aria-label="${SOCHU[k][0]} theo tháng, dùng phím mũi tên để xem từng tháng"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mo-lon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--nhan-chu)" stop-opacity=".3"/><stop offset="1" stop-color="var(--nhan-chu)" stop-opacity="0"/></linearGradient></defs><path fill="url(#mo-lon)" d="${D[0]}"/><path class="net" d="${D[1]}"/><path class="net dut" d="${D[2]}"/></svg><ul>${cacThang(k)}</ul></div></div><p class="phu nho">Nét đứt là tháng 10, chưa hết tháng.</p></div></section>`}
function doiSo(k){const o=$('.tq-lon');if(!o||k==TQ.so)return;chiThang(null);const li=$$('.ve-duong li',o),tu=li.map(l=>parseFloat(l.style.getPropertyValue('--y'))),den=caoDiem(k),so=$('.so-lon b',o),a=+so.textContent.replace(/\D/g,''),b=SOTHANG[k].at(-1);TQ.so=k;cancelAnimationFrame(hUon);
 $$('[data-so]',o).forEach(x=>x.setAttribute('aria-pressed',x.dataset.so==k));$('.so-lon span',o).textContent=SOCHU[k][1]+' trong tháng 10, tính tới ngày 22';$('.truc',o).innerHTML=chuTruc(k);$('.ve-duong',o).setAttribute('aria-label',SOCHU[k][0]+' theo tháng, dùng phím mũi tên để xem từng tháng');$('.ve-duong ul',o).innerHTML=cacThang(k);
 const L=$$('.ve-duong li',o),P=$$('.ve-duong path',o),dat=e=>{const Y=den.map((y,i)=>tu[i]+(y-tu[i])*e);hinhDuong(Y).forEach((d,i)=>P[i].setAttribute('d',d));L.forEach((l,i)=>l.style.setProperty('--y',Y[i]+'%'));so.textContent=soVN(Math.round(a+(b-a)*e))};
 if(!coDong())return dat(1);const t0=performance.now(),buoc=t=>{const p=Math.min(1,Math.max(0,t-t0)/700);dat(1-(1-p)**4);if(p<1&&o.isConnected)hUon=requestAnimationFrame(buoc)};dat(0);hUon=requestAnimationFrame(buoc)}

/* 2. Màu loang ra từ đúng điểm bấm. Dùng cho ô số liệu ở Tổng quan và ô trạng thái ở Bài của tôi. */
function loang(o,e){if(!coDong()||!o)return;const r=o.getBoundingClientRect(),chuot=e.clientX||e.clientY,x=chuot?e.clientX-r.left:r.width/2,y=chuot?e.clientY-r.top:r.height/2,R=Math.hypot(Math.max(x,r.width-x),Math.max(y,r.height-y));$$('.loang',o).forEach(i=>i.remove());
 const i=document.createElement('i');i.className='loang';i.setAttribute('aria-hidden',true);o.append(i);o.classList.add('dang-loang');const xong=()=>{if(!i.isConnected)return;i.remove();o.classList.remove('dang-loang')};
 i.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${R}px at ${x}px ${y}px)`}],{duration:520,easing:'cubic-bezier(.3,.6,.3,1)'}).finished.then(xong,xong)}
document.addEventListener('click',e=>{if(!laDong())return;const s=e.target.closest?.('[data-so]'),l=e.target.closest?.('.tk-bai [data-loc]');
 if(s&&s.dataset.so!=TQ.so){loang(s,e);doiSo(s.dataset.so)}else if(l&&l.getAttribute('aria-pressed')!='true')loang($('b',l),e)},true);

/* 3. Thanh menu: vệt vàng chạy theo mục đang trỏ; cuộn xuống thì thanh thấp lại (bù bằng lề dưới nên nội dung không nhảy). */
function vetMenu(a){const d=$('.dau'),n=a||$('.dau nav [aria-current]');let v=$('.vet-menu',d);if(!v){if(!n)return;v=document.createElement('i');v.className='vet-menu';v.setAttribute('aria-hidden',true);d.append(v)}
 const r=n?.getBoundingClientRect();if(!r?.width)return v.classList.remove('hien');const w=Math.max(44,r.width-14);if(!v.classList.contains('hien')){v.style.transition='none';v.style.transform=`translateX(${r.left+(r.width-w)/2}px)`;v.style.width=w+'px';void v.offsetWidth;v.style.transition=''}
 v.style.transform=`translateX(${r.left+(r.width-w)/2}px)`;v.style.width=w+'px';v.classList.add('hien')}
['pointerover','focusin'].forEach(k=>document.addEventListener(k,e=>{if(!laDong()||!$('.dau')||e.pointerType=='touch')return;const a=e.target.closest?.('.dau nav a');if(a)vetMenu(a);else if($('.vet-menu'))vetMenu()}));
function gonDau(){const d=$('.dau');if(d&&laDong())d.classList.toggle('thu-gon',scrollY>(d.classList.contains('thu-gon')?40:120))}
addEventListener('scroll',gonDau,{passive:true});addEventListener('resize',()=>{if(laDong()&&$('.vet-menu'))vetMenu()});

/* 4. Trang chủ: chuỗi bài là bốn thẻ xếp lớp. Ảnh bìa là ảnh tĩnh của từng bài; chỉ thẻ trên cùng mở được. */
const BAICHUOI=[['Tìm đỉnh parabol bằng chức năng Table','Đọc đỉnh và trục đối xứng ngay trên bảng giá trị.',()=>HINH.parabol()],
 ['Chọn bước nhảy để không bỏ sót đỉnh','Thu nhỏ bước nhảy quanh chỗ hàm số đổi chiều.',()=>svg(XAM,net('M36 150H290',DEN,2)+net('M70 26C110 178 210 178 250 26',DEN,2,'stroke-dasharray="3 8"')+[[79,58],[112,113],[160,140],[208,113],[241,58]].map(([x,y],i)=>net(`M${x} ${y}V150`,DEN,1,'stroke-dasharray="3 4"')+cham(x,y,i==2?10:7,i==2?DO:DEN)).join(''),'Năm điểm cách đều trên parabol')],
 ['Đọc dấu tam thức bậc hai từ bảng','Từ cột f(x) sang bảng xét dấu và nghiệm.',()=>svg(XAM,`<rect x="36" y="42" width="248" height="96" rx="12" fill="${TR}" stroke="${DEN}" stroke-width="2"/>`+net('M36 82H284M92 42V138',DEN,1.5)+net('M158 82V138M218 82V138',DO,2)+[['x',64,69],['1',158,69],['3',218,69],['f(x)',64,117],['+',125,119],['−',188,119],['+',251,119]].map(([t,x,y])=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Plus Jakarta Sans,Arial,sans-serif" font-size="20" font-weight="700" fill="${DEN}">${t}</text>`).join(''),'Bảng xét dấu có hai nghiệm 1 và 3')],
 ['Ước lượng nghiệm rồi giải chính xác','Khoanh khoảng chứa nghiệm trên bảng, rồi dùng SOLVE.',()=>svg(XAM,net('M36 104H284',DEN,2)+net('M52 156C130 146 176 70 268 30',DEN,3)+`<rect x="120" y="66" width="72" height="72" rx="36" fill="none" stroke="${DO}" stroke-width="3"/>`+cham(157,104,8,DO),'Khoanh khoảng chứa nghiệm trên đồ thị')]];
let xepI=0;
const xepThe=()=>`<section class="chuoi-moi co-xep" data-hien style="--i:1"><h2>Hàm số qua bảng giá trị</h2><p>Chuỗi bốn bài lớp 10, đi từ parabol tới bất phương trình bằng cùng một chức năng của máy tính.</p><ol class="xep">${BAICHUOI.map(([t,m,h],i)=>`<li style="--v:${(i-xepI+4)%4}" ${i==xepI?'':'inert'}><span class="hinh-xep" aria-hidden="true">${h()}</span><div><h3><a href="${i?'#':'#bai-viet'}" ${i?'data-a="chua"':''}>${t}</a></h3><p>${m}</p></div></li>`).join('')}</ol><div class="xep-nut"><button type="button" class="nut nho" data-xep="-1">Bài trước</button><span aria-live="polite">Bài ${xepI+1} / 4</span><button type="button" class="nut nho" data-xep="1">Bài tiếp</button></div></section>`;
function doiXep(k){const L=$$('.xep>li');if(!L.length)return;const cu=xepI;xepI=(xepI+k+4)%4;const bay=L[k>0?cu:xepI];L.forEach((l,i)=>{l.style.setProperty('--v',(i-xepI+4)%4);l.inert=i!=xepI});$('.xep-nut span').textContent=`Bài ${xepI+1} / 4`;if(!coDong())return;
 const vt=v=>`translate(${v*22}px,${v*14}px)`,ra={transform:'translate(-58%,-4%) rotate(-9deg)',opacity:0},F=[{transform:vt(0),opacity:1,zIndex:9},{...ra,zIndex:9,offset:.5},{transform:vt(3),opacity:0,zIndex:0,offset:.51},{transform:vt(3),opacity:1,zIndex:0}];
 bay.getAnimations().forEach(a=>a.cancel());bay.animate(k>0?F:[{transform:vt(3),opacity:1,zIndex:0},{transform:vt(3),opacity:0,zIndex:0,offset:.3},{...ra,zIndex:9,offset:.31},{transform:vt(0),opacity:1,zIndex:9}],{duration:620,easing:'ease-in-out'})}
let xepX=null;
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-xep]');if(b)return doiXep(+b.dataset.xep);if(e.target.matches?.('.xep'))doiXep(1)});
document.addEventListener('pointerdown',e=>{xepX=e.pointerType!='mouse'&&e.target.closest?.('.xep')?e.clientX:null});
document.addEventListener('pointerup',e=>{if(xepX==null)return;const d=e.clientX-xepX;xepX=null;if(Math.abs(d)>45)doiXep(d<0?1:-1)});

/* 5. Nút tải ảnh: đầy dần theo tiến độ, xong thì thu lại thành "Đã tải lên". Mockup không có máy chủ nên tiến độ là mô phỏng; ảnh là tệp thật vừa chọn. */
function nutTai(b,f,xong){const doc=new FileReader;doc.onerror=()=>bao('Không đọc được tệp ảnh này.');doc.onload=()=>{if(!laDong()||!b?.isConnected)return xong(doc.result);if(b.classList.contains('dang-tai'))return bao('Ảnh trước đang tải lên.');
  const cu=b.innerHTML,w=Math.max(b.offsetWidth,148);b.classList.remove('xong-tai');b.classList.add('dang-tai');b.style.width=w+'px';b.innerHTML='<i class="day" aria-hidden="true"></i><span role="status"></span>';const s=$('span',b),t0=performance.now(),het=itDong()?300:1300;
  const buoc=()=>{if(!b.isConnected)return;const p=Math.min(1,(performance.now()-t0)/het);b.style.setProperty('--p',p);s.textContent=`Đang tải ${Math.round(p*100)}%`;if(p<1)return requestAnimationFrame(buoc);
   b.classList.replace('dang-tai','xong-tai');b.style.width='128px';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M5 12.500l4.500 4.500L19 7.500"/></svg><span role="status">Đã tải lên</span>';xong(doc.result);setTimeout(()=>{if(!b.classList.contains('xong-tai'))return;b.classList.remove('xong-tai');b.style.width='';b.innerHTML=cu},1800)};buoc()};doc.readAsDataURL(f)}
const dangTaiAnh=()=>!!$('.dang-tai')&&(bao('Chờ ảnh tải xong rồi bấm lại.'),true);
document.addEventListener('submit',e=>{if(/^(tk-sua|dd-bai)$/.test(e.target.dataset.f)&&dangTaiAnh()){e.preventDefault();e.stopPropagation()}},true);
/* Nút Ảnh trong Studio: chọn tệp rồi chèn thành khối ảnh tại con trỏ. */
function chonAnhST(b){const i=document.createElement('input');i.type='file';i.accept='image/png,image/jpeg,image/webp';i.onchange=()=>{const f=i.files[0];if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type))return bao('Chọn ảnh PNG, JPG hoặc WebP.');nutTai(b,f,src=>{if(!$('#cackhoi')||ST.gui)return;const n=them({t:'anh',src});moiVao($(`[data-k="${ST.tro}"]`));return n})};i.click()}

/* 6. Biểu tượng: tim đập và tỏa một vòng, dấu lưu rơi xuống rồi đầy màu, chuông lắc. */
const lacChuong=o=>{const s=$('svg',o);if(!coDong()||!s||s.getAnimations().length)return;s.style.transformOrigin='50% 12%';s.animate([0,17,-14,10,-7,4,-2,0].map(r=>({transform:`rotate(${r}deg)`})),{duration:950,easing:'ease-in-out'})};
const timDap=b=>{const s=$('svg',b);if(!coDong()||!s)return;const co=b.getAttribute('aria-pressed')=='true';s.animate((co?[1,.65,1.35,.92,1.06,1]:[1,.8,1]).map(x=>({transform:`scale(${x})`})),{duration:co?620:260,easing:'ease-out'});if(!co)return;
 const i=document.createElement('i');i.className='toa';i.setAttribute('aria-hidden',true);const r=s.getBoundingClientRect(),R=b.getBoundingClientRect();i.style.left=r.left-R.left+r.width/2-b.clientLeft+'px';i.style.top=r.top-R.top+r.height/2-b.clientTop+'px';b.append(i);const x=()=>i.remove();i.animate([{transform:'scale(.3)',opacity:.9,borderWidth:'9px'},{transform:'scale(1.5)',opacity:0,borderWidth:'0px'}],{duration:560,delay:120,easing:'ease-out',fill:'backwards'}).finished.then(x,x)};
const luuRoi=b=>{const s=b&&$('svg',b);if(!coDong()||!s)return;if(b.getAttribute('aria-pressed')!='true')return void s.animate([{transform:'none'},{transform:'translateY(-5px)'},{transform:'none'}],{duration:300,easing:'ease-out'});
 s.animate([{transform:'translateY(-9px)',fillOpacity:0,easing:'cubic-bezier(.5,0,.9,.5)'},{transform:'translateY(2px) scaleY(.86)',fillOpacity:0,offset:.42},{transform:'translateY(0) scaleY(1.06)',fillOpacity:.6,offset:.68},{transform:'none',fillOpacity:1}],{duration:560})};
let soChuong={};
document.addEventListener('pointerover',e=>{const o=e.pointerType=='mouse'&&laDong()&&e.target.closest?.('.chuong');if(o&&!o.contains(e.relatedTarget))lacChuong(o)});
function xemChuong(moi){const o=$('.chuong');if(!o)return;const n=chuaDoc(),k=PHIEN;if(k in soChuong&&n>soChuong[k]||moi&&ten()=='thong-bao')sauVe(()=>lacChuong($('.chuong')));soChuong[k]=n}

/* 7. Trang sự kiện: thẻ đeo dây. Chỉ để trang trí, mọi thông tin đều có ở cột bên nên trình đọc màn hình bỏ qua. Sự kiện đã qua hoặc đã huỷ thì thẻ đứng yên. */
const theDeo=(s,ngay)=>`<div class="the-deo ${s.huy||daQua(s)?'yen':''}" aria-hidden="true"><i class="day-deo"></i><i class="moc-deo"></i><div class="tam"><p class="tam-dau">${LOAISK[s.loai]}</p>${ngay}<p class="tam-noi">${s.huy?'Đã huỷ':`<b>${gioSK(s)}</b>${s.noi?esc(s.noi):'Trực tuyến'}`}</p></div></div>`;
const dungDua=(o,goc=9)=>o?.animate([1,-.74,.5,-.32,.18,-.08,0].map(k=>({transform:`rotate(${goc*k}deg)`,easing:'ease-in-out'})),{duration:2400});
let keo=null;
document.addEventListener('pointerdown',e=>{const o=e.target.closest?.('.the-deo:not(.yen)');if(!o||!coDong())return;o.getAnimations().forEach(a=>a.cancel());keo={o,x:e.clientX,g:0}});
addEventListener('pointermove',e=>{if(!keo)return;keo.g=Math.max(-24,Math.min(24,(keo.x-e.clientX)/7));keo.o.style.transform=`rotate(${keo.g}deg)`});
['pointerup','pointercancel'].forEach(k=>addEventListener(k,()=>{if(!keo)return;const {o,g}=keo;keo=null;o.style.transform='';dungDua(o,Math.abs(g)>2?g:7)}));

document.fonts?.ready.then(()=>{if(laDong()&&$('.vet-menu'))vetMenu()});

/* Gọi sau mỗi lần vẽ trang. */
function nangCap(moi){if(!laDong())return;gonDau();if($('.dau nav [aria-current]'))vetMenu();xemChuong(moi);if(moi&&ten()=='su-kien'&&coDong())sauVe(()=>dungDua($('.the-deo:not(.yen)')))}

/* Ghi chú thiết kế */
Object.entries({'tong-quan':'Ba số liệu theo tháng dùng chung một biểu đồ lớn: bấm ô nào thì màu loang ra từ điểm bấm và đường uốn sang số liệu đó. Biên tập viên chỉ xem lượt đọc nên giữ một biểu đồ.',studio:'Ô trạng thái loang màu từ điểm bấm. Nút Ảnh chọn được tệp, đầy dần theo tiến độ rồi thu thành "Đã tải lên". Tiến độ trong mockup là mô phỏng.','tai-khoan':'Nút Chọn ảnh đầy dần theo tiến độ rồi thu thành "Đã tải lên". Tiến độ trong mockup là mô phỏng.','dang-dd':'Nút Ảnh đầy dần theo tiến độ rồi thu thành "Đã tải lên". Tiến độ trong mockup là mô phỏng.','trang-chu':'Chuỗi bốn bài thành bốn thẻ xếp lớp, bấm Bài tiếp hoặc vuốt để đưa bài sau lên trước. Vệt vàng dưới thanh menu chạy theo mục đang trỏ; cuộn xuống thì thanh thấp lại.','bai-viet':'Thích thì tim tỏa một vòng, Lưu bài thì dấu lưu rơi xuống rồi đầy màu, chuông lắc khi trỏ vào hoặc khi có thông báo mới.','su-kien':'Thẻ đeo dây mang ngày, giờ, nơi tổ chức, đung đưa một lần khi mở trang, kéo thử được. Đây là hình trang trí, không phải thẻ đăng ký. Sự kiện đã qua hoặc đã huỷ thì thẻ đứng yên.'}).forEach(([k,t])=>GHICHU[k]?.push(['An Yênnn chọn','30/12/2026: '+t+' Chi tiết hiệu ứng là đề xuất.','dong']));
