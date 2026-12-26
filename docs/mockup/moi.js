// Trang chủ của phiên bản "Cam tươi" và toàn bộ chuyển động của phiên bản này.
const sac=()=>document.documentElement.dataset.sac||'';
const laCam=()=>document.documentElement.dataset.mau=='cam',dong=()=>laCam()&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
// Thư viện bài viết: số bài là ví dụ; số chủ đề và tên chủ đề lấy từ References/danh-muc-chu-de-theo-mon-lop.md.
const THUVIEN=[['toan',41,'Lớp 1 đến 12. 102 chủ đề và 9 chuyên đề học tập.',[['Đường tròn',9],['Hàm số và đồ thị',10],['Đạo hàm',11]]],
 ['ly',19,'Lớp 10 đến 12. 15 chủ đề và 9 chuyên đề học tập.',[['Động học',10],['Dao động',11],['Vật lý nhiệt',12]]],
 ['hoa',14,'Lớp 10 đến 12. 22 chủ đề và 9 chuyên đề học tập.',[['Phản ứng oxi hoá – khử',10],['Cân bằng hoá học',11],['Pin điện và điện phân',12]]],
 ['sinh',8,'Lớp 10 đến 12. 35 chủ đề và 9 chuyên đề học tập.',[['Cấu trúc tế bào',10],['Cảm ứng ở sinh vật',11],['Di truyền quần thể',12]]],
 ['khtn',10,'Lớp 6 đến 9. 71 chủ đề.',[['Các phép đo',6],['Ánh sáng',7],['Hệ sinh thái',8]]],
 ['khac',6,'Lớp 1 đến 12. Chuyên đề do Admin tạo.',[['Dựng hình động để dạy phép quay'],['Bảng tính lớp học']]]];
// Số bài theo lớp: số ví dụ, cộng lại đúng bằng số bài của môn.
const THEOLOP={toan:[1,1,2,2,2,4,4,4,5,7,5,4],ly:[7,7,5],hoa:[5,5,4],sinh:[3,2,3],khtn:[3,2,3,2],khac:[0,1,0,1,1,0,1,0,1,0,1,0]};
// Hình 3D dựng riêng cho tạp chí, xuất thành ảnh nền trong suốt.
const bieu=k=>`<img class="bieu" src="assets/mon/${sac()?sac()+'/':''}${k}.webp" width="720" height="720" alt="">`,LAT='<svg class="lat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5"/></svg>';
const theoLop=k=>{const S=THEOLOP[k],m=Math.max(...S),d=CAY[k]?+Object.keys(CAY[k])[0]:1;return `<div class="theo-lop" role="group" aria-label="Số bài ${MON[k]} theo lớp"><b>Số bài theo lớp</b><div>${S.map((n,i)=>`<button type="button" data-ds="${k}|${d+i}|" aria-label="Lớp ${d+i}: ${n} bài"><span>${n}</span><i style="--c:${n/m}"></i><small>${d+i}</small></button>`).join('')}</div></div>`};
function trangChuMoi(){const Xx=v=>50+v*85,Yy=v=>352-v*82,bai=(b,i)=>`<li data-hien style="--i:${i%3}"><div data-nghieng="7"><a class="bia" href="#" data-a="chua" tabindex="-1" aria-hidden="true">${HINH[b[0]]()}</a></div>${nhan(b[1],b[2])}<h3><a href="#" data-a="chua">${b[3]}</a></h3><p class="phu nho">${tacGia(b[4])}</p></li>`;
 const mon=THUVIEN.map((m,i)=>`<li data-hien data-lat style="--i:${i};--mon:var(--${m[0]});--o:${['var(--noi)','var(--vang)','#ffd3bd','var(--lcd)','#ffe9a8','var(--nhan)'][i]}"><div class="the-lat"><button type="button" class="truoc" aria-expanded="false" aria-label="${MON[m[0]]}, ${m[1]} bài viết. Lật thẻ để xem chủ đề"><span class="ten"><b>${MON[m[0]]}</b><small>${m[1]} bài viết</small></span>${bieu(m[0])}${LAT}</button><div class="sau" inert><div class="hang"><h3>${MON[m[0]]}</h3><button type="button" class="ve-truoc" aria-label="Lật lại mặt trước">${LAT}</button></div><p><b>${m[1]} bài viết</b><span>${m[2]}</span></p>${theoLop(m[0])}<ul>${m[3].map(t=>`<li><span>${t[0]}</span>${t[1]?`<small>Lớp ${t[1]}</small>`:''}</li>`).join('')}</ul><a href="#" data-ds="${m[0]}||">Xem bài ${MON[m[0]]}</a></div></div></li>`).join('');
 const duong=(f,a,b)=>'M'+Array.from({length:41},(_,i)=>{const v=a+i*(b-a)/40;return `${Xx(v).toFixed(1)} ${Yy(f(v)).toFixed(1)}`}).join('L');
 return dau()+`<main><section class="mo-dau"><div class="loi vao">${[`<h1><a href="#bai-viet">Tìm đỉnh parabol bằng chức năng Table</a></h1>`,`<p class="sapo">Bảng giá trị cho học sinh lớp 10 thấy trục đối xứng trước khi học công thức tọa độ đỉnh.</p>`,`<p class="tg"><b>Nguyễn Thị Lan</b>, THPT Lê Quý Đôn, Đà Nẵng</p>`,`<div class="nut-hang"><a class="nut toi" href="#bai-viet">Đọc bài</a><button type="button" class="nut trong" data-a="thu">Bấm thử trên máy</button></div>`].map((h,i)=>h.replace(/^<(\w+)/,`<$1 style="--i:${i}"`)).join('')}</div>
 <div class="san" aria-hidden="true"><div class="khoi3d vao"><svg viewBox="0 0 680 560" preserveAspectRatio="xMinYMid slice">${lap(16,i=>net(`M${Xx(i-1)} -200V760`,'var(--md-luoi,#ff8a57)',1.5))}${lap(9,i=>net(`M-200 ${Yy(i-3)}H900`,'var(--md-luoi,#ff8a57)',1.5))}${net(`M${Xx(2)} -200V760`,'var(--md-net,#fff)',2.5,'stroke-dasharray="9 9"')}<path class="ve-net" pathLength="1" d="${duong(v=>v*v-4*v+3,-.35,4.35)}" fill="none" stroke="var(--md-net,#fff)" stroke-width="11" stroke-linecap="round"/>${[0,1,2,3,4].map((v,i)=>`<circle class="ve-cham" style="--i:${i}" cx="${Xx(v)}" cy="${Yy(v*v-4*v+3)}" r="${v==2?17:12}" fill="${v==2?'var(--md-dinh,#ffcb3d)':'var(--md-cham,#172e24)'}" stroke="#fff" stroke-width="4"/>`).join('')}</svg><div class="the3d a vao" style="--i:0">x = 2<small>Trục đối xứng</small></div><div class="the3d b vao" style="--i:1">(2; −1)<small>Đỉnh parabol</small></div><div class="may"><img src="assets/fx580.webp" alt=""><img class="man" src="${lcd(20)}" alt=""><i class="sang"></i></div></div></div></section>
 <section class="w muc"><h2>Bài mới nhất</h2><ul class="the-moi">${LUOI.map(bai).join('')}</ul></section>
 <section class="w muc lop"><h2>Thư viện bài viết</h2><ul class="o-mon">${mon}</ul></section>
 <div class="w doi-cot"><section class="hot" data-hien><h2>Đọc nhiều tuần này</h2><ol>${['Tìm đỉnh parabol bằng chức năng Table của máy tính','Đề kiểm tra giữa kì Vật lý 11 kèm lời giải','Bốn lỗi bấm máy hay gặp khi tính lượng giác','Tính nồng độ dung dịch không cần nhớ quy tắc tam suất','Bảng tính lớp học: chấm nhanh bài trắc nghiệm'].map((t,i)=>`<li><b>${i+1}</b><a href="${i?'#':'#bai-viet'}" ${i?'data-a="chua"':''}>${t}</a></li>`).join('')}</ol></section>
 <section class="chuoi-moi" data-hien style="--i:1"><h2>Hàm số qua bảng giá trị</h2><p>Chuỗi bốn bài lớp 10, đi từ parabol tới bất phương trình bằng cùng một chức năng của máy tính.</p><ol>${['Tìm đỉnh parabol bằng chức năng Table','Chọn bước nhảy để không bỏ sót đỉnh','Đọc dấu tam thức bậc hai từ bảng','Ước lượng nghiệm rồi giải chính xác'].map((t,i)=>`<li><a href="${i?'#':'#bai-viet'}" ${i?'data-a="chua"':''}><b>${i+1}</b>${t}</a></li>`).join('')}</ol></section></div>
 <section class="cong-dong"><div class="w"><div><h2>Cộng đồng tác giả</h2><dl><div><dt>giáo viên đã đăng ký</dt><dd data-dem="12480">12.480</dd></div><div><dt>tác giả</dt><dd data-dem="32">32</dd></div><div><dt>bài đã đăng</dt><dd data-dem="98">98</dd></div></dl><button type="button" class="nut" data-a="chua">Xem toàn bộ</button></div><ol class="bxh" aria-label="Năm tác giả có nhiều bài nhất">${TOP.map((t,i)=>`<li data-hien style="--i:${i}"><p><span><b>${t[0]}</b><small>${t[1]}</small></span><span class="so" aria-label="${t[2]} bài">${t[2]}</span></p><i style="--p:${t[2]/TOP[0][2]*100}%"></i></li>`).join('')}</ol></div></section>
 ${trangChu().match(/<section class="nhantin[\s\S]*?<\/section>/)[0]}</main>`+chan}

let io,hengio=[];
// Máy tính ở đầu trang tự bấm chuỗi 20 phím thật, 0,23 giây mỗi phím, chạy một lần.
function tuBam(){const may=$('.khoi3d .may');if(!may)return;const m=$('.man',may),s=$('.sang',may);CHUOI.forEach((_,i)=>{new Image().src=lcd(i)});m.src=lcd(0);
 CHUOI.forEach((k,i)=>hengio.push(setTimeout(()=>{const[a,b,w,h]=PHIM[k];s.style.cssText=`left:${a/4.9}%;top:${b/10}%;width:${w/4.9}%;height:${h/10}%;opacity:1;border-radius:${/^(menu|on|shift|alpha)$/.test(k)?'50%':'7px'}`;m.src=lcd(i+1)},1300+i*230)));
 hengio.push(setTimeout(()=>s.style.opacity=0,1300+CHUOI.length*230))}
function demSo(e){const n=+e.dataset.dem,t0=performance.now(),b=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1100));e.textContent=Math.round(n*(1-(1-p)**3)).toLocaleString('vi-VN');if(p<1&&e.isConnected)requestAnimationFrame(b)};requestAnimationFrame(b)}
function chuyenDong(moi){io?.disconnect();hengio.forEach(clearTimeout);hengio=[];if(!laCam())return;
 const d=$('.dau');if(d&&ten()=='bai-viet')d.insertAdjacentHTML('beforeend','<i class="docbar"></i>');
 if(!dong())return;
 if(moi){man.classList.remove('doitrang');void man.offsetWidth;man.classList.add('doitrang')}
 io=new IntersectionObserver(L=>L.forEach(({isIntersecting:v,target:e})=>{if(!v)return;io.unobserve(e);
  if(e.dataset.dem)demSo(e);else if(e.matches('.casio')){$$('.cap',e).forEach((c,i)=>c.style.setProperty('--i',i));e.classList.add('bam')}else if(e.matches('.hinh')){const p=$('path[stroke-width="3.5"]',e);p.setAttribute('pathLength',1);p.classList.add('ve-net')}
  else{e.classList.remove('cho');e.classList.add('da-hien');e.addEventListener('animationend',v=>{if(v.target==e&&v.animationName=='hienlen')e.classList.remove('da-hien')})}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
 $$('[data-hien]',man).forEach(e=>{e.classList.add('cho');io.observe(e)});$$('[data-dem],.ba .casio,.ba .hinh',man).forEach(e=>io.observe(e));tuBam()}
// Nghiêng 3D theo con trỏ: chỉ khi dùng chuột.
let nghieng;const thoi=()=>{nghieng?.style.removeProperty('--rx');nghieng?.style.removeProperty('--ry');nghieng=null};
document.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||!dong())return;const t=e.target.closest?.('[data-nghieng],.mo-dau');if(t!=nghieng&&nghieng)thoi();if(!t)return;
 const h=t.matches('.mo-dau'),r=t.parentElement&&!h?t.parentElement.getBoundingClientRect():t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,q=h?$('.khoi3d',t):t,k=h?24:t.dataset.nghieng*2;
 nghieng=q;q.style.setProperty('--ry',(h?-20:0)+x*k+'deg');q.style.setProperty('--rx',(h?8:0)-y*k+'deg')},{passive:true});
document.documentElement.addEventListener('pointerleave',thoi);
addEventListener('scroll',()=>{const b=$('.docbar'),t=$('.ba .than');if(b&&t){const r=t.getBoundingClientRect();b.style.setProperty('--doc',Math.min(1,Math.max(0,(innerHeight*.5-r.top)/r.height)))}},{passive:true});
// Thẻ môn lật 3D: rê chuột, chạm hoặc bấm phím. Mặt đang khuất không nhận bàn phím và trình đọc màn hình.
function lat(li,mo,tieu){const t=$('.truoc',li),s=$('.sau',li);if(li.classList.contains('lat-mo')==mo)return;li.classList.toggle('lat-mo',mo);t.setAttribute('aria-expanded',mo);t.inert=mo;s.inert=!mo;if(tieu)$(mo?'.ve-truoc':'.truoc',li).focus({preventScroll:true})}
let doiLat;
document.addEventListener('pointerover',e=>{if(e.pointerType!='mouse')return;const li=e.target.closest?.('[data-lat]');if(li==doiLat?.li)return;clearTimeout(doiLat?.t);if(doiLat?.li)lat(doiLat.li,false);doiLat=li?{li,t:setTimeout(()=>lat(li,true),110)}:null});
document.documentElement.addEventListener('pointerleave',()=>{clearTimeout(doiLat?.t);if(doiLat?.li)lat(doiLat.li,false);doiLat=null});
document.addEventListener('click',e=>{const li=e.target.closest('[data-lat]'),phim=e.detail==0;if(!li||e.target.closest('.sau a,.theo-lop button'))return;if(e.target.closest('.truoc')){clearTimeout(doiLat?.t);lat(li,true,phim)}else if(e.target.closest('.ve-truoc')||e.pointerType!='mouse')lat(li,false,phim)});
document.addEventListener('keydown',e=>{const li=e.key=='Escape'&&e.target.closest?.('[data-lat].lat-mo');if(li)lat(li,false,true)});
document.addEventListener('focusout',e=>{const li=e.target.closest?.('[data-lat].lat-mo');if(li&&e.relatedTarget&&!li.contains(e.relatedTarget)&&li!=doiLat?.li)lat(li,false)});
