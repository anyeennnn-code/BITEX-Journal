/* ---- 29/12/2026, chỉ ở bản Titan đồng: ID tài khoản và ghi nhận hoạt động tham gia (An Yênnn yêu cầu). Quy tắc ở đặc tả TK-12, AD-15. Số liệu là ví dụ. ---- */
MANTV.push('hoat-dong');
/* 1. ID cấp lúc đăng ký, không đổi. Nhân viên BITEX không có ID nên đường dẫn của họ không gắn gì thêm. */
const IDTK={tacgia:'GV7K2M9P',nhantin:'GV4T8R3C'};
/* bl: số bình luận đã có trước khi mở mockup. ln: đường dẫn đã chia sẻ, n là số người truy cập từ đường dẫn đó. */
const HDTK={tacgia:{bl:23,ln:[{k:'bai',t:TDNB,n:126,g:'06/10/2027'},{k:'bai',t:BAIMAU[1][0],n:58,g:'12/10/2027'},{k:'lich',t:SK[0].ten,n:47,g:'19/10/2027'},{k:'bai',t:BAIMAU[2][0],n:31,nt:8,g:'15/09/2027'},{k:'lich',t:SK[4].ten,n:19,g:'20/10/2027'}]},
 nhantin:{bl:5,ln:[{k:'bai',t:TDNB,n:14,g:'08/10/2027'},{k:'lich',t:SK[0].ten,n:9,g:'20/10/2027'},{k:'bai',t:BAIMAU[7][0],n:6,g:'01/10/2027'}]}};
const LOAIHD=[['dd','Bài Diễn đàn','but'],['bl','Bình luận','bl'],['bai','Bài viết đã chia sẻ','bai'],['lich','Lịch đã chia sẻ','lich'],['ng','Người truy cập từ đường dẫn','nguoi']];
const soHD=v=>{const h=HDTK[v],ten=v=='tacgia'?TGLAN:TN.ten,L=k=>h.ln.filter(l=>l.k==k).length;return {dd:BD.filter(b=>b.ng==ten&&b.tt=='hien').length,bl:h.bl,bai:L('bai'),lich:L('lich'),ng:h.ln.reduce((s,l)=>s+l.n,0)}};
const COTHD=[...LOAIHD,['diem','Điểm']];

/* 2. Đường dẫn chia sẻ có gắn ID của người đang đăng nhập */
const ganID=u=>IDTK[PHIEN]?`${u}?gt=${IDTK[PHIEN]}`:u;
const cauLink=()=>`<p class="phu nho cau-ln">${IDTK[PHIEN]?`Đường dẫn có ID <b>${IDTK[PHIEN]}</b> của thầy cô. Người mở trang từ đây được tính vào mục Hoạt động.`:PHIEN?'Tài khoản nhân viên không gắn ID vào đường dẫn.':'Thầy cô <a href="#dang-nhap">đăng nhập</a> trước khi chia sẻ để biết có bao nhiêu người truy cập từ đường dẫn này.'}</p>`;
const ghiBL=()=>{if(HDTK[PHIEN])HDTK[PHIEN].bl++};
function ghiChiaSe(){const h=HDTK[PHIEN];if(!h)return;const lich=ten()=='su-kien',t=lich?laySK().ten:TDNB,k=lich?'lich':'bai';if(!h.ln.some(l=>l.k==k&&l.t==t))h.ln.push({k,t,n:0,g:'Vừa xong'})}

/* 3. Mục Hoạt động trong tài khoản */
const theID=(v,nut=1)=>`<div class="the-id"><div><span>ID tài khoản</span><b>${IDTK[v]}</b></div><p>ID được cấp khi đăng ký và không đổi. ID dùng để ghi nhận hoạt động, không dùng để đăng nhập.</p>${nut?`<button type="button" class="nut nho" data-hd="chep">Sao chép ID</button>`:''}</div>`;
const oHD=s=>`<ul class="hd-so">${LOAIHD.map(([k,t,i])=>`<li class="${k=='ng'?'chinh':''}">${vc(i)}<b>${soVN(s[k])}</b><span>${t}</span></li>`).join('')}</ul>`;
function mucHD(v){const L=[...HDTK[v].ln].sort((a,b)=>b.n-a.n),x=Math.max(1,...L.map(l=>l.n));
 return `<section class="hd">${theID(v)}${oHD(soHD(v))}${theDiem(v)}</section><section class="hd"><h2>Đường dẫn đã chia sẻ</h2><p class="phu">Mỗi thiết bị tính một người cho mỗi đường dẫn. Không tính thầy cô tự mở.</p><ul class="hd-ln">${L.map((l,i)=>`<li style="--i:${i}"><div><span class="loai-sk">${vc(l.k)}${l.k=='bai'?'Bài viết':'Lịch'}</span><h3>${esc(l.t)}</h3><p class="phu nho">Chia sẻ lần đầu: ${l.g=='Vừa xong'?'vừa xong':l.g}</p></div><p class="hd-n"><b>${soVN(l.n)}</b> người truy cập</p><i><u style="width:${l.n/x*100}%"></u></i></li>`).join('')}</ul></section>`}
const tabTK=()=>laDong()?{...TABTK,hd:'Hoạt động'}:TABTK;

/* 4. Trang quản trị: hoạt động theo tài khoản. Chỉ Admin xem. [ID, tên, nhóm, bài Diễn đàn, bình luận, bài đã chia sẻ, lịch đã chia sẻ, người truy cập] */
const HDDS=[['GV9D5X2H','Lê Hoàng Anh','tacgia',6,31,5,1,214],['GV3N8W6J','Võ Minh Khoa','tacgia',4,27,3,2,171],['GVR2C7T5','Phạm Thu Hà','tacgia',5,18,4,0,138],['GV6M4K8Y','Đặng Hải Yến','nhantin',7,22,2,3,96],['GVH5P3D9','Trần Văn Minh','tacgia',3,15,2,1,83],['GV8X6J4N','Dương Nhật Nam','tacgia',4,9,1,1,42],['GVT7Y2R6','Hoàng Bích Ngọc','tacgia',2,12,1,0,27],['GV5C9H3W','Bùi Quốc Huy','tacgia',3,6,0,2,18],['GVK4D8M7','Cao Thị Hạnh','tacgia',1,4,1,0,11],['GV2J6P9X','Lưu Quang Hải','nhantin',2,3,0,0,0]];
let HDQ={q:'',nhom:'',xep:'diem'};
const dsHD=()=>{const D=moiDS('0'),i=COTHD.findIndex(l=>l[0]==HDQ.xep)+3,q=khongDau(HDQ.q);return [...['tacgia','nhantin'].map(v=>{const s=soHD(v);return [IDTK[v],v=='tacgia'?TK.ten:TN.ten,v,s.dd,s.bl,s.bai,s.lich,s.ng]}),...HDDS].map(d=>[...d,D.find(a=>a.ten==(d[0]==IDTK.tacgia?TGLAN:d[1])).diem]).filter(d=>(!HDQ.nhom||d[2]==HDQ.nhom)&&(!q||khongDau(d[0]+' '+d[1]).includes(q))).sort((a,b)=>b[i]-a[i])};
function bangHD(){const D=dsHD(),T=COTHD.map((_,j)=>D.reduce((s,d)=>s+d[j+3],0));return D.length?`<p class="phu nho" aria-live="polite">${D.length} tài khoản mẫu</p><div class="hd-cuon" tabindex="0" role="group" aria-label="Bảng hoạt động, cuộn ngang trên màn hình hẹp"><table class="hd-bang"><thead><tr><th scope="col">Tài khoản</th>${COTHD.map(([k,t])=>`<th scope="col" ${k==HDQ.xep?'aria-sort="descending"':''}><button type="button" data-hdxep="${k}">${k=='ng'?'Người truy cập':t}</button></th>`).join('')}</tr></thead><tbody>${D.map(d=>`<tr><th scope="row"><b>${esc(d[1])}</b><span>${d[0]}, ${d[2]=='tacgia'?'tác giả':'nhận tin'}</span></th>${d.slice(3).map((n,j)=>`<td class="${COTHD[j][0]==HDQ.xep?'xep':''}">${soVN(n)}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">Cộng</th>${T.map(n=>`<td>${soVN(n)}</td>`).join('')}</tr></tfoot></table></div>`:'<div class="trong-tv"><h2>Không có tài khoản nào</h2><p class="phu">Kiểm tra lại ID hoặc tên.</p></div>'}
const qlHD=()=>khungQT('hoat-dong',`<div class="hang"><h1>Hoạt động tài khoản</h1></div><section class="tq-the"><p class="phu">Mỗi tài khoản giáo viên có một ID. Bấm tên cột để xếp từ cao xuống thấp.</p><div class="hd-loc"><div><label for="hd-q">Tìm theo ID hoặc họ tên</label><input id="hd-q" type="search" value="${esc(HDQ.q)}" placeholder="GV7K2M9P" autocomplete="off"></div><div class="ky" role="group" aria-label="Lọc theo nhóm giáo viên">${[['','Tất cả'],['tacgia','Tác giả'],['nhantin','Nhận tin']].map(([k,t])=>`<button type="button" data-hdnhom="${k}" aria-pressed="${k==HDQ.nhom}">${t}</button>`).join('')}</div></div><div id="hd-ds">${bangHD()}</div></section>`);
const veHD=()=>{$('#hd-ds').innerHTML=bangHD()};

document.addEventListener('click',async e=>{const c=s=>e.target.closest(s);let t;
 if(t=c('[data-hdxep]')){HDQ.xep=t.dataset.hdxep;veHD();return $(`[data-hdxep="${HDQ.xep}"]`).focus({preventScroll:true})}
 if(t=c('[data-hdnhom]')){HDQ.nhom=t.dataset.hdnhom;$$('[data-hdnhom]').forEach(b=>b.setAttribute('aria-pressed',b==t));return veHD()}
 if(t=c('[data-hd=chep]')){const id=$('.the-id b').textContent;try{await navigator.clipboard.writeText(id);bao('Đã sao chép ID '+id+'.')}catch{getSelection().selectAllChildren($('.the-id b'));bao('Trình duyệt không cho chép tự động. ID đã được bôi đen, bấm Ctrl+C để chép.')}}});
document.addEventListener('input',e=>{if(e.target.id=='hd-q'){HDQ.q=e.target.value.trim();veHD()}});

GHICHU['hoat-dong']=[['An Yênnn yêu cầu','Mỗi tài khoản khi đăng ký có một ID riêng. ID ghi nhận: bài Diễn đàn, chia sẻ bài viết, bình luận, chia sẻ lịch, số người truy cập từ đường dẫn của người chia sẻ.'],['Claude đề xuất','Chỉ Admin xem trang này, vì Biên tập viên không xem báo cáo Giáo viên. Điểm là tổng toàn thời gian, tính như bảng Đại sứ Lan tỏa.'],['Claude đề xuất','ID gồm GV và 6 ký tự ngẫu nhiên, bỏ các ký tự dễ nhầm như 0, O, 1, I. ID không chứa số điện thoại và không cho biết thứ tự đăng ký.'],['Giới hạn','Mười hai tài khoản và số liệu là ví dụ.']];
GHICHU['tai-khoan'].push(['An Yênnn yêu cầu','ID riêng và số liệu hoạt động tham gia của từng tài khoản.','dong'],['Claude đề xuất','Giáo viên xem được hoạt động của chính mình. Chép cùng một đường dẫn nhiều lần vẫn tính một lần chia sẻ. Bài Diễn đàn chỉ tính bài đang hiện.','dong']);
GHICHU['dang-ky'].push(['An Yênnn yêu cầu','Đăng ký xong thì có ngay một ID riêng.','dong']);
['bai-viet','su-kien'].forEach(k=>GHICHU[k].push(['An Yênnn yêu cầu','Đường dẫn chia sẻ gắn ID của người đang đăng nhập để đếm số người truy cập. Khách chia sẻ thì đường dẫn không có ID.','dong']));
