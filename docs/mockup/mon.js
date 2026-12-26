// Nút "Chủ đề" ở đầu trang: chọn môn, lớp, chuyên đề trong một khung rồi mở trang danh sách bài.
let CM={mon:'',lop:'',cd:''},DM={mon:'toan',lop:'10',cd:''};
const LOPMON=m=>!m||m=='khac'?Array.from({length:12},(_,i)=>String(i+1)):Object.keys(CAY[m]),MONLOP=l=>Object.keys(MON).filter(m=>!l||m=='khac'||CAY[m][l]);
// Bài ví dụ: [tên bài, môn, lớp, chuyên đề, tác giả]
const BAIMAU=[['Tìm đỉnh parabol bằng chức năng Table của máy tính','toan','10','Hàm số và đồ thị','Nguyễn Thị Lan'],['Chọn bước nhảy để không bỏ sót đỉnh','toan','10','Hàm số và đồ thị','Nguyễn Thị Lan'],['Đọc dấu tam thức bậc hai từ bảng','toan','10','Hàm số và đồ thị','Nguyễn Thị Lan'],['Chọn trung bình hay trung vị khi số liệu bị lệch','toan','10','Phân tích và xử lí dữ liệu','Nguyễn Thị Lan'],['Ba đường conic nhìn từ một mặt nón','toan','10','10.3 Ba đường conic và ứng dụng','Nguyễn Thị Lan'],['Bốn lỗi bấm máy hay gặp khi tính lượng giác','toan','11','Hàm số lượng giác và phương trình lượng giác','Võ Minh Khoa'],['Ước lượng chiều cao cột cờ bằng thước đo góc tự làm','toan','9','Hệ thức lượng trong tam giác vuông','Võ Minh Khoa'],['Đo gia tốc rơi tự do bằng con lắc và chức năng thống kê','ly','11','Dao động','Lê Hoàng Anh'],['Kiểm tra định luật Ohm bằng hồi quy tuyến tính','ly','11','Dòng điện, mạch điện','Lê Hoàng Anh'],['Cân bằng phương trình bằng hệ bậc nhất nhiều ẩn','hoa','10','Phản ứng oxi hoá – khử','Phạm Thu Hà'],['Tính độ phóng đại của ảnh hiển vi','sinh','10','Cấu trúc tế bào','Đỗ Mai Phương'],['Các pha của Mặt Trăng với quả bóng và đèn pin','khtn','6','Trái Đất và bầu trời','Trần Văn Minh'],['Dựng hình động để dạy phép quay','khac','','','Bùi Quốc Huy']];
const locBai=(m,l,c)=>BAIMAU.filter(b=>(!m||b[1]==m)&&(!l||b[2]==l)&&(!c||b[3]==c)),tenChon=(m,l)=>[m&&MON[m],l&&(m?'lớp ':'Lớp ')+l].filter(Boolean).join(' ');
function ndMon(){const {mon,lop}=CM,L=LOPMON(mon),M=MONLOP(lop),nhom=mon&&lop&&CAY[mon]?.[lop];
 const chon=(k,n,ds,v,moi)=>`<div><label for="cm-${k}">${n}</label><select id="cm-${k}" data-cm="${k}"><option value="">${moi}</option>${ds.map(([g,t])=>`<option value="${g}" ${g==v?'selected':''}>${t}</option>`).join('')}</select></div>`;
 return `<div class="cm-cuon"><div class="cm-w cm"><div class="cm-chon">${chon('mon','Môn',M.map(k=>[k,MON[k]]),mon,'Chọn môn')}${chon('lop','Lớp',L.map(l=>[l,'Lớp '+l]),lop,'Chọn lớp')}</div>
 <section class="cm-cd" aria-live="polite"><h2>Chuyên đề</h2>${nhom?nhom.map(([g,c])=>`<h3>${g}</h3><ul>${c.map(t=>{const n=locBai(mon,lop,t).length;return `<li><button type="button" data-cm-cd="${esc(t)}">${t}${n?`<small>${n} bài</small>`:''}</button></li>`}).join('')}</ul>`).join(''):`<p class="phu">${mon=='khac'?'Môn Khác không theo chương trình. Admin tạo chuyên đề khi cần.':mon?`Chọn lớp để xem chuyên đề ${MON[mon]}.`:lop?`Chọn môn để xem chuyên đề lớp ${lop}.`:'Chọn môn và lớp để xem chuyên đề.'}</p>`}</section></div></div>
 <div class="cm-chan"><div class="cm-w"><button type="button" class="nut chinh" data-cm-xem ${mon||lop?'':'disabled'}>${mon||lop?`Xem bài ${tenChon(mon,lop).replace(/^Lớp/,'lớp')}`:'Xem bài'}</button></div></div>`}
const nutMon=()=>$('.dau .menu'),dangMo=()=>$('.chonmon');
function veMon(giu){const k=dangMo(),y=$('.cm-cuon',k)?.scrollTop||0;k.innerHTML=ndMon();$('.cm-cuon',k).scrollTop=y;if(giu)$(giu,k)?.focus({preventScroll:true})}
function moMon(m,l=''){const d=$('.dau');if(!d)return;$('.otim',d).hidden=true;$('.tim',d).setAttribute('aria-expanded',false);CM={mon:m||'',lop:l||'',cd:''};if(!dangMo())d.insertAdjacentHTML('beforeend','<div class="cm-che" data-cm-dong></div><div class="chonmon" role="group" aria-label="Chọn môn, lớp, chuyên đề"></div>');
 d.style.setProperty('--duoi',Math.round(d.getBoundingClientRect().bottom)+'px');veMon();nutMon().setAttribute('aria-expanded',true)}
function dongMon(tieu){if(!dangMo())return;dangMo().remove();$('.cm-che').remove();nutMon().setAttribute('aria-expanded',false);if(tieu)(goiMon?.isConnected&&goiMon.offsetWidth?goiMon:nutMon()).focus()}
let goiMon;
const moDanhSach=(mon,lop='',cd='')=>{DM={mon,lop,cd};if(ten()=='danh-sach'){ht='';ve()}else location.hash='danh-sach'};
function trangMuc(){const {mon,lop,cd}=DM,L=locBai(mon,lop,cd),khac=L.length?[]:locBai(mon,'','').length?locBai(mon,'',''):BAIMAU.slice(0,4),nhom=cd&&CAY[mon]?.[lop]?.find(g=>g[1].includes(cd))?.[0];
 const dong=b=>`<li>${nhan(b[1],b[2]&&'Lớp '+b[2])}<h3><a href="${b==BAIMAU[0]?'#bai-viet':'#'}" ${b==BAIMAU[0]?'':'data-a="chua"'}>${b[0]}</a></h3><p class="phu nho">${b[4]}${b[3]&&b[3]!=cd?`. Chuyên đề: ${b[3]}`:''}</p></li>`;
 return dau()+`<main class="w dsb"><nav class="vet" aria-label="Đường dẫn"><a href="#trang-chu">Trang chủ</a>${mon?`<button type="button" class="lien" data-ds="${mon}||">${MON[mon]}</button>`:''}${lop?`<button type="button" class="lien" data-ds="${mon}|${lop}|">Lớp ${lop}</button>`:''}${nhom?`<span>${nhom}</span>`:''}</nav>
 <div class="hang"><h1>${cd||tenChon(mon,lop)||'Tất cả bài viết'}</h1><button type="button" class="nut" data-ds-doi>Đổi môn, lớp</button></div>
 ${L.length?`<p class="phu">${L.length} bài ví dụ trong mockup</p><ul>${L.map(dong).join('')}</ul>`:`<p class="sapo">Mục này chưa có bài ví dụ trong mockup.</p><h2>${khac[0][1]==mon?'Bài khác môn '+MON[mon]:'Bài ở môn khác'}</h2><ul>${khac.map(dong).join('')}</ul>`}</main>`+chan}
document.addEventListener('click',e=>{const c=s=>e.target.closest(s);let t;
 if(t=c('[data-mo-mon]')){e.preventDefault();const m=t.dataset.moMon;if(dangMo()&&(t==goiMon))return dongMon(true);goiMon=t;return moMon(m)}
 if(t=c('[data-cm-cd]')){const x=t.dataset.cmCd;dongMon();return moDanhSach(CM.mon,CM.lop,x)}
 if(c('[data-cm-xem]')){dongMon();return moDanhSach(CM.mon,CM.lop)}
 if(t=c('[data-ds]')){const[m,l,d]=t.dataset.ds.split('|');e.preventDefault();return moDanhSach(m,l,d)}
 if(t=c('[data-ds-doi]')){goiMon=t;return moMon(DM.mon,DM.lop)}
 if(dangMo()&&!c('.chonmon')&&t!==undefined&&document.contains(e.target))dongMon()});
document.addEventListener('change',e=>{const k=e.target.dataset?.cm;if(k){CM[k]=e.target.value;veMon('#cm-'+k)}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&dangMo())dongMon(true)});
addEventListener('resize',()=>{const d=$('.dau');if(dangMo())d.style.setProperty('--duoi',Math.round(d.getBoundingClientRect().bottom)+'px')});
// Danh sách sổ xuống chọn được nhiều mục, dùng ở phần nhận tin.
const chuSo=(k,t)=>!t.length?(k=='mon'?'Chọn môn':'Chọn lớp'):k=='mon'?t.join(', '):'Lớp '+t.map(x=>x.replace('Lớp ','')).join(', ');
const soNhieu=(k,n,ds,co)=>`<div class="so-xuong" data-so="${k}"><span class="nhan-o" id="so-${k}">${n}</span><details><summary aria-labelledby="so-${k} so-${k}-gt"><span id="so-${k}-gt">${chuSo(k,ds.filter(d=>co.includes(d[0])).map(d=>d[1]))}</span></summary><div class="so-ds" role="group" aria-labelledby="so-${k}">${ds.map(([g,t])=>`<label><input type="checkbox" name="${k}" value="${g}" ${co.includes(g)?'checked':''}>${t}</label>`).join('')}</div></details></div>`;
const ghiSo=o=>{$('summary span',o).textContent=chuSo(o.dataset.so,$$('input:checked',o).map(i=>i.parentNode.textContent))};
const dongSo=e=>$$('.so-xuong details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false});
document.addEventListener('change',e=>{const o=e.target.closest?.('.so-xuong');if(o)ghiSo(o)});
document.addEventListener('click',dongSo);document.addEventListener('focusin',dongSo);
document.addEventListener('keydown',e=>{const d=e.key=='Escape'&&e.target.closest?.('.so-xuong details[open]');if(d){d.open=false;$('summary',d).focus()}});
