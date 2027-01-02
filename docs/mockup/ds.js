/* ---- 29/12/2026, chỉ ở bản Titan đồng: Đại sứ Lan tỏa. An Yênnn yêu cầu tính điểm, xếp hạng theo ID và vinh danh 5 người ở trang chủ; cách tính điểm An Yênnn duyệt 29/12/2026 (đặc tả TK-13). Số liệu là ví dụ. ---- */
/* 1. Cách tính điểm: [mã, điểm, việc, giới hạn] */
const DIEM=[['dd',10,'Bài Diễn đàn','Tính khi bài được duyệt.'],['bl',2,'Bình luận','Tối đa 5 bình luận mỗi ngày.'],['cs',3,'Chia sẻ bài viết hoặc lịch','Tính ngay khi bấm Chia sẻ. Không giới hạn số lượt mỗi ngày; mỗi bài, mỗi sự kiện tính một lần.'],['ng',1,'Người truy cập từ đường dẫn','Mỗi người tính một lần cho mỗi đường dẫn. Không giới hạn số người.']];
const THANGDS='/10/2027',tinhDiem=s=>DIEM.reduce((t,[k,d])=>t+d*s[k],0);
/* Số liệu tháng này của các tài khoản mẫu trong HDDS: [bài Diễn đàn, bình luận, lượt chia sẻ, người truy cập] */
const DSTHANG={'Lê Hoàng Anh':[2,9,3,88],'Võ Minh Khoa':[1,8,2,74],'Phạm Thu Hà':[1,5,1,40],'Đặng Hải Yến':[3,10,3,61],'Trần Văn Minh':[1,4,1,35],'Dương Nhật Nam':[1,3,1,14],'Hoàng Bích Ngọc':[0,4,0,9],'Bùi Quốc Huy':[1,2,1,7],'Cao Thị Hạnh':[0,1,0,3],'Lưu Quang Hải':[1,1,0,0]};
const BLTHANG={tacgia:9,nhantin:2},GOCHD={};['tacgia','nhantin'].forEach(v=>GOCHD[v]={dd:soHD(v).dd,bl:HDTK[v].bl});
/* Tác giả mặc định hiện tên; giáo viên nhận tin chỉ có tên khi tự bật. */
const HIENTEN={tacgia:true,nhantin:false},TINBAT=['Đặng Hải Yến'];
/* k: '0' toàn thời gian, '2' tháng này. s dùng để tính điểm, nguoi là số người truy cập. */
function soDS(v,k){const h=HDTK[v],t=soHD(v),th=k=='2',n=l=>th?(l.nt??l.n):l.n,L=h.ln;
 return {nguoi:L.reduce((s,l)=>s+n(l),0),s:{dd:th?t.dd-GOCHD[v].dd:t.dd,bl:th?BLTHANG[v]+h.bl-GOCHD[v].bl:h.bl,cs:L.filter(l=>!th||l.g=='Vừa xong'||l.g.endsWith(THANGDS)).length,ng:L.reduce((s,l)=>s+n(l),0)}}}
const diemMau=(d,k)=>{const m=DSTHANG[d[1]],a=k=='2'?m:[d[3],d[4],d[5]+d[6],d[7]];return {nguoi:a[3],s:{dd:a[0],bl:a[1],cs:a[2],ng:a[3]}}};
const moiDS=k=>[...['tacgia','nhantin'].map(v=>({v,ten:v=='tacgia'?TGLAN:TN.ten,nhom:v,hien:HIENTEN[v],...soDS(v,k)})),...HDDS.map(d=>({ten:d[1],nhom:d[2],hien:d[2]=='tacgia'||TINBAT.includes(d[1]),...diemMau(d,k)}))].map(a=>({...a,diem:tinhDiem(a.s)}));
/* Bằng điểm thì ai có nhiều người truy cập hơn xếp trên. Người tắt hiện tên không có trên bảng công khai. */
const xepDS=k=>moiDS(k).filter(a=>a.hien&&a.diem).sort((a,b)=>b.diem-a.diem||b.nguoi-a.nguoi);
const ngDS=a=>a.nhom=='tacgia'?(t=>({ten:t.hien,noi:`${t.truong}, ${t.tinh}`,anh:t.anh}))(layTG(a.ten)):{ten:a.ten,noi:'Thành viên cộng đồng',anh:''};
const tenDS=a=>{const p=esc(ngDS(a).ten);return a.nhom=='tacgia'?`<a href="#tac-gia" data-tg="${a.ten}">${p}</a>`:p};

/* 2. Trang chủ: năm người dẫn đầu, hạng 1 ở giữa vòng lan tỏa */
let DSK='2';
const nutKyDS=(k,ten)=>`<div class="ky" role="group" aria-label="Khoảng thời gian">${[['2','Tháng này'],['0','Toàn thời gian']].map(([v,t])=>`<button type="button" data-${ten}="${v}" aria-pressed="${v==k}">${t}</button>`).join('')}</div>`;
const nam5=()=>xepDS(DSK).slice(0,5).map((a,i)=>{const n=ngDS(a);return `<li class="h${i+1}" data-ds="${esc(a.ten)}" data-hien style="--i:${i}"><div class="ds-anh"><span class="chan-dung" aria-hidden="true">${anhTacGia(n.anh)}</span><b><span class="an-chu">Hạng </span>${i+1}</b></div><div class="ds-tt"><h3>${tenDS(a)}</h3><p>${esc(n.noi)}</p></div><p class="ds-so"><b>${soVN(a.diem)}</b> điểm<small>${soVN(a.nguoi)} người truy cập</small></p></li>`}).join('');
const daiSuTC=()=>`<section class="lan-toa"><div class="w"><div class="lt-tren"><div><h2>Đại sứ Lan tỏa</h2><p>Năm thầy cô có điểm chia sẻ và trao đổi cao nhất trên tạp chí.</p></div>${nutKyDS(DSK,'dsk')}</div><div class="lt-than"><div class="lt-vong" data-hien aria-hidden="true"><i></i><i></i><i></i><i></i></div><ol id="ds5">${nam5()}</ol></div><div class="lt-duoi"><p>Bài Diễn đàn, bình luận, chia sẻ và người truy cập từ đường dẫn đều được tính điểm.</p><a class="nut" href="#cong-dong" data-bang="ds">Xem xếp hạng và cách tính điểm</a></div></div></section>`;

/* 3. Trang Cộng đồng: hai bảng xếp hạng */
let BANG='tg',DSKC='2';
const tabBang=()=>`<nav class="tk-tab" aria-label="Bảng xếp hạng">${[['tg','Tác giả'],['ds','Đại sứ Lan tỏa']].map(([k,t])=>`<button type="button" data-bang="${k}" ${k==BANG?'aria-current="page"':''}>${t}</button>`).join('')}</nav>`;
function hangCuaToi(k){if(!HDTK[PHIEN])return '';const t=moiDS(k).find(a=>a.v==PHIEN),i=xepDS(k).findIndex(a=>a.v==PHIEN);return `<p class="ds-toi">${i>=0?`Thầy cô đang ở <b>hạng ${i+1}</b> với <b>${soVN(t.diem)} điểm</b>.`:t.diem&&!t.hien?`Thầy cô có <b>${soVN(t.diem)} điểm</b> nhưng chưa hiện tên trên bảng. <a href="#tai-khoan" data-tk="hd">Bật hiện tên</a>`:'Thầy cô chưa có điểm trong khoảng thời gian này.'}</p>`}
function bangDS(){const L=xepDS(DSKC),x=L[0]?.diem||1;return `${hangCuaToi(DSKC)}<ol class="xhg xh-ds">${L.map((a,i)=>{const n=ngDS(a);return `<li class="${i<3?'dau3':''}"><span class="hg">${i+1}</span><span class="chan-dung" aria-hidden="true">${anhTacGia(n.anh)}</span><div class="ai"><h3>${tenDS(a)}</h3><p class="phu nho">${esc(n.noi)}</p></div><span class="mon-tg phu nho">${soVN(a.nguoi)} người truy cập</span><i style="--p:${a.diem/x*100}%" aria-hidden="true"></i><span class="so"><b>${soVN(a.diem)}</b> điểm</span></li>`}).join('')}</ol>`}
const mucDS=()=>`<section class="w cg-bang">${tabBang()}<div class="hang"><h2>Đại sứ Lan tỏa</h2>${nutKyDS(DSKC,'dskc')}</div><p class="phu">Điểm tháng tính lại từ ngày 1. Bằng điểm thì ai có nhiều người truy cập hơn xếp trên.</p><div id="ds-bang">${bangDS()}</div><h2 class="dt-h">Cách tính điểm</h2><dl class="dt-diem">${DIEM.map(([,d,t,g])=>`<div><dt>${t}</dt><dd><b>${d}</b> điểm</dd><dd class="phu nho">${g}</dd></div>`).join('')}</dl></section>`;

/* 4. Điểm của mình trong mục Hoạt động, kèm công tắc hiện tên */
const theDiem=v=>`<div class="ds-the" id="ds-the"><div><h2>Đại sứ Lan tỏa</h2><dl>${[['2','Tháng này'],['0','Toàn thời gian']].map(([k,t])=>{const a=moiDS(k).find(q=>q.v==v),i=xepDS(k).findIndex(q=>q.v==v);return `<div><dt>${t}</dt><dd><b>${soVN(a.diem)}</b> điểm${i>=0?`, hạng ${i+1}`:''}</dd></div>`}).join('')}</dl></div><div><label class="tk-bat"><input type="checkbox" data-hienten="${v}" ${HIENTEN[v]?'checked':''}><span>Hiện tên tôi trên bảng Đại sứ Lan tỏa</span></label><p class="phu nho">${v=='tacgia'?'Bảng hiện họ tên, ảnh, trường, tỉnh thành và điểm.':'Bảng chỉ hiện họ tên và điểm. Số điện thoại, email không bao giờ hiện.'}</p><a href="#cong-dong" data-bang="ds">Xem xếp hạng và cách tính điểm</a></div></div>`;

document.addEventListener('click',e=>{if(!laDong())return;const c=s=>e.target.closest(s);let t;
 if(t=c('[data-dsk]')){DSK=t.dataset.dsk;$$('[data-dsk]').forEach(b=>b.setAttribute('aria-pressed',b==t));return doiDS(()=>{$('#ds5').innerHTML=nam5()},'#ds5 li')}
 if(t=c('[data-dskc]')){DSKC=t.dataset.dskc;$$('[data-dskc]').forEach(b=>b.setAttribute('aria-pressed',b==t));return doiDS(()=>{$('#ds-bang').innerHTML=bangDS()},'#ds-bang li')}
 if(t=c('a[href="#cong-dong"],[data-bang]')){const b=t.dataset.bang||'tg';if(t.matches('button')){if(b==BANG)return;BANG=b;ve();$('.cg-bang [aria-current]').focus({preventScroll:true})}else{BANG=b;if(b=='ds')DSKC=ten()=='trang-chu'?DSK:'2';if(ten()=='cong-dong')ve()}}},true);
document.addEventListener('change',e=>{const v=e.target.dataset?.hienten;if(!v)return;HIENTEN[v]=e.target.checked;$('#ds-the').outerHTML=theDiem(v);$('[data-hienten]').focus();bao(HIENTEN[v]?'Tên của thầy cô hiện trên bảng Đại sứ Lan tỏa.':'Đã ẩn tên khỏi bảng Đại sứ Lan tỏa. Điểm vẫn được tính.')});

GHICHU['trang-chu'].push(['An Yênnn yêu cầu','Tính điểm, xếp hạng theo ID và vinh danh 5 người dẫn đầu ở trang chủ, tên Đại sứ Lan tỏa.','dong'],['Claude đề xuất','Bảng mở sẵn Tháng này để người mới cũng có cơ hội. Hạng 1 ở giữa, các vòng tròn lan ra bốn người còn lại.','dong']);
GHICHU['cong-dong'].push(['An Yênnn yêu cầu','Có bảng xếp hạng Đại sứ Lan tỏa.','dong'],['Chốt','29/12/2026: chia sẻ tính điểm ngay khi bấm, không giới hạn số lượt mỗi ngày.','dong'],['Chốt','29/12/2026: bài Diễn đàn 10 điểm, bình luận 2 điểm, chia sẻ 3 điểm, mỗi người truy cập 1 điểm. Bình luận có giới hạn mỗi ngày để không ai tăng điểm bằng cách bình luận dồn.','dong'],['Chốt','02/01/2027: không giới hạn số người truy cập được tính điểm cho một đường dẫn.','dong'],['Claude đề xuất','Bài đăng trên tạp chí không tính, vì đã có bảng Tác giả.','dong'],['Claude đề xuất','Giáo viên nhận tin chỉ có tên trên bảng khi tự bật. Tác giả hiện sẵn, tắt được.','dong'],['Giới hạn','Bảng Đại sứ dùng 12 tài khoản ví dụ.','dong']);
