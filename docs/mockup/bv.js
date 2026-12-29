/* ---- Đề xuất 27/12/2026: bài viết sống động hơn và chuyển trang liền mạch ---- */
/* An Yênnn yêu cầu 27/12/2026: từ đây chỉ sửa bản Titan đồng. Mọi thứ trong tệp này chỉ chạy ở bản đó. */
const laDong=()=>sac()=='dong';
const itDong=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* 1. Tua từng phím trong khối CASIO. Ảnh LCD là ảnh thật của giả lập sau mỗi phím. */
let hTua;
function gioTua(n){const o=$('.ba .casio');if(!o)return;const m=layMay(),L=m.chuoi.length,C=$$('.cap',o),g=m.nhom.find(([i,j])=>n>i&&n<=j);o.dataset.n=n;const N=kieuCS=='du'?n:L;$('.manhinh img',o).src=m.man(N);$('.manhinh img',o).alt=N==L?'Màn hình máy tính sau khi bấm xong':`Màn hình máy tính sau ${N} phím`;
 C.forEach((c,i)=>{c.classList.toggle('dang',i==n-1);c.classList.toggle('chua',i>=n)});$('.tua input',o).value=n;$('.tua input',o).style.setProperty('--p',n/L*100+'%');
 $('.tua input',o).setAttribute('aria-valuetext',n?`Phím ${n}, ${tenPhim(m,m.chuoi[n-1])}`:'Chưa bấm phím nào');$('.tua p',o).innerHTML=`<b>${n} / ${L} phím</b>${n?g[2]:'Chưa bấm phím nào'}`}
function dungTua(){clearTimeout(hTua);hTua=0;const b=$('.tua .chay');if(b){b.setAttribute('aria-label','Chạy từng phím');b.classList.remove('dang-chay')}}
function chayTua(){const o=$('.ba .casio'),m=layMay(),L=m.chuoi.length;if(hTua)return dungTua();let n=+o.dataset.n;if(n>=L)n=0;const b=$('.tua .chay');b.setAttribute('aria-label','Dừng');b.classList.add('dang-chay');gioTua(n);
 const tiep=()=>{if(!o.isConnected)return dungTua();gioTua(++n);if(n>=L)return dungTua();hTua=setTimeout(tiep,m.nhom.some(g=>g[1]==n)?1150:520)};hTua=setTimeout(tiep,500)}
const nutTua=()=>`<div class="tua"><button type="button" class="chay" aria-label="Chạy từng phím"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ph" d="M8 5v14l11-7z"/><path class="du" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button><input type="range" min="0" max="${layMay().chuoi.length}" step="1" aria-label="Tua tới phím"><p></p></div>`;

/* Ba mức dữ liệu một bài có thể có (An Yênnn hỏi 27/12/2026: mỗi tác giả, mỗi thiết bị một khác). */
const KCS=[['mot','Chuỗi phím và một ảnh kết quả'],['du','Chuỗi phím và ảnh sau mỗi phím'],['anh','Chỉ có ảnh chụp máy thật']];let kieuCS='mot';
const nutMK=(nhanDe,ds,chon,d)=>`<div class="chon-mk" role="group" aria-label="Mockup: ${nhanDe}"><span>Mockup: ${nhanDe}</span>${ds.map(([k,t])=>`<button type="button" data-${d}="${k}" aria-pressed="${k==chon}">${t}</button>`).join('')}</div>`;
function songBai(){dungTua();if(!laDong())return;const o=$('.ba .casio');if(!o)return;$('.manhinh',o).insertAdjacentHTML('afterend',nutTua());
 o.insertAdjacentHTML('beforebegin',nutMK('đời máy trong bài',Object.values(MAYGL).map(g=>[g.id,g.ten]),mayBai,'mb')+nutMK('khi tác giả cung cấp',KCS,kieuCS,'kcs'));
 o.insertAdjacentHTML('afterend',`<figure class="anh-may"><div>${hinhMay(layMay(),layMay().chuoi.length,{lop:'may-that',altMan:'Ảnh chụp máy tính, màn hình hiện bảng giá trị'})}</div><figcaption>Bảng dừng ở x = 2, f(x) = −1. Ảnh tác giả chụp.</figcaption></figure>`);
 datKCS(kieuCS);if(kieuCS=='du')napLCD()}
const napLCD=()=>{const m=layMay();m.chuoi.forEach((_,i)=>{new Image().src=m.man(i)})};
// Đổi đời máy của khối CASIO trong bài mẫu: chuỗi phím, ảnh màn hình và đoạn hướng dẫn đổi theo máy.
function doiMayBai(id){mayBai=id;const y=scrollY;ve();scrollTo(0,y);$(`[data-mb="${id}"]`)?.focus({preventScroll:true})}
function datKCS(k){kieuCS=k;dungTua();$('.ba .than').dataset.kcs=k;$$('.chon-mk [data-kcs]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kcs==k));gioTua(layMay().chuoi.length);if(k=='du')napLCD()}
document.addEventListener('click',e=>{const c=s=>e.target.closest(s);let t;if(c('.tua .chay'))return chayTua();if(t=c('.chon-mk [data-kcs]'))return datKCS(t.dataset.kcs);if(t=c('.chon-mk [data-mb]'))return doiMayBai(t.dataset.mb);if(t=c('.chon-mk [data-nb]'))return doiNB(t.dataset.nb);
 if(t=c('.ba .casio .cap')){dungTua();gioTua($$('.ba .casio .cap').indexOf(t)+1)}});
document.addEventListener('input',e=>{const t=e.target;if(t.matches('.tua input')){dungTua();gioTua(+t.value)}});

/* 2. Chuyển cảnh liền mạch (View Transitions). Trình duyệt chưa hỗ trợ thì đổi trang như cũ. */
const maVT=s=>'v'+[...s].reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,7),trongKhung=e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width};
function chuyenCanh(lam,dat,lop){const H=document.documentElement;if(!document.startViewTransition||itDong()||!laDong())return lam();
 const bo=()=>$$('[data-vt]').forEach(e=>{e.style.viewTransitionName='';delete e.dataset.vt}),ten=()=>{const co=new Set;dat().forEach(([e,n])=>{if(!e||co.has(n)||!trongKhung(e))return;co.add(n);e.style.viewTransitionName=n;e.dataset.vt=1})};
 H.classList.add('dang-doi',lop);ten();const v=document.startViewTransition(()=>{bo();lam();ten()});v.ready.catch(()=>{});v.updateCallbackDone.catch(()=>{});v.finished.catch(()=>{}).finally(()=>{if(v==chuyenCanh.v){bo();H.classList.remove('dang-doi','doi-trang','doi-ds')}});chuyenCanh.v=v}
/* Tên bài bay từ thẻ sang đầu trang bài và ngược lại. */
const tenBai=()=>{const h=$('.baidau h1');return [[h||$$('main :is(h1,h3)',man).find(e=>$('a[href="#bai-viet"]',e)&&trongKhung(e)),'ten-bai']]};
const doiTrang=()=>{capTrang=[ht,ten()];chuyenCanh(ve,()=>laCap()?capDD():tenBai(),'doi-trang')};
/* Đổi mục, bộ lọc, mốc thời gian, vai: ở mọi trang chỉ một kiểu, nội dung mới đi lên lần lượt, không phụ thuộc hai danh sách có dòng chung hay không. */
let dangDM=false;
const doiDS=(lam,s)=>{dangDM=true;try{lam()}finally{dangDM=false}$$(s,man).filter(trongKhung).slice(0,14).forEach((e,i)=>nhichVao(e,i*35))};
/* Chỉ khi một dòng thật sự đổi chỗ hoặc rời danh sách (duyệt xong, sắp lại thứ tự) thì các dòng còn lại mới trượt tới chỗ mới. */
const xepLai=(lam,s)=>chuyenCanh(lam,()=>$$(s).slice(0,16).map(e=>[e,maVT($('h3',e).textContent)]),'doi-ds');

/* 3. Trang danh sách: hình bìa và lọc nhanh theo chuyên đề. */
const BIA={'Bốn lỗi bấm máy hay gặp khi tính lượng giác':()=>svg(XAM,net('M50 90H270M160 12V168',DEN,1.5)+`<circle cx="160" cy="90" r="62" fill="none" stroke="${DEN}" stroke-width="3"/>`+net('M160 90L204 46',DO,4)+net('M204 46V90M160 46H204',DEN,1.5,'stroke-dasharray="4 5"')+cham(204,46,8,DO),'Đường tròn lượng giác'),
 'Dựng hình động để dạy phép quay':()=>svg(XAM,lap(4,i=>`<path d="M160 100L246 84L232 128Z" transform="rotate(${-i*34} 160 100)" fill="${i==3?DO:'none'}" stroke="${i==3?DO:DEN}" stroke-width="2.5" stroke-linejoin="round" opacity="${.35+i*.215}"/>`)+cham(160,100,6),'Tam giác quay quanh một điểm')},
 HBIA=['parabol','cot','mach','parabol','cot','conic','','cotco','conlac','mach','binh','tebao','trang'];
const biaDe=()=>svg(XAM,`<rect x="104" y="20" width="112" height="150" rx="5" fill="${TR}" stroke="${DEN}" stroke-width="2.5"/><rect x="120" y="36" width="52" height="8" rx="2" fill="${DO}"/>`+lap(5,i=>net(`M120 ${62+i*20}H${i%2?186:200}`,DEN,2.5))+net('M196 138l7 8 14-18',DO,4),'Tờ đề kèm lời giải');
function biaBai(b){const i=BAIMAU.indexOf(b);if(b[5])return biaDe();if(BIA[b[0]])return BIA[b[0]]();if(HINHCUNG[b[0]])return `<span class="bia-cung">${HINHCUNG[b[0]]}</span>`;return HINH[HBIA[i]||'cot']()}
function chipCD(mon,lop,cd){const B=locBai(mon,lop,''),D=new Map;B.forEach(b=>{if(b[3])D.set(b[3],(D.get(b[3])||0)+1);(b[5]||[]).forEach(l=>D.set('de:'+l,(D.get('de:'+l)||0)+1))});if(!laDong()||!mon||!lop||D.size<2)return '';
 return `<div class="chip-cd" role="group" aria-label="Lọc theo chuyên đề">${[['',B.length],...D].map(([k,n])=>`<button type="button" data-ds="${mon}|${lop}|${esc(k)}" aria-pressed="${k==cd}">${k?tenCD(k):'Tất cả'} <small>${n}</small></button>`).join('')}</div>`}

/* 4. Bài nổi bật: dữ liệu chỉ gồm những gì mọi bài đều có (tên, sa-pô, tác giả, ảnh bìa tĩnh). Chuyển động nằm ở khung.
   An Yênnn chốt 27/12/2026: bài có khối CASIO thì máy chạy đúng chuỗi phím đã lưu trong bài; màn hình hiện ảnh kết quả khi bấm xong. */
const TDNB='Tìm đỉnh parabol bằng chức năng Table của máy tính',NB=[['phim','Khối CASIO máy fx-580VN X','','toan','Hàm số bậc hai',TDNB,'Bảng giá trị cho học sinh lớp 10 thấy trục đối xứng trước khi học công thức tọa độ đỉnh.','Nguyễn Thị Lan'],
 ['anh','Toán, không có khối CASIO','cotco','toan','Lượng giác','Ước lượng chiều cao cột cờ bằng thước đo góc tự làm','Một thước đo góc, một sợi dây và một tiết học ngoài sân trường.','Võ Minh Khoa'],
 ['sinh','Sinh học','tebao','sinh','Tế bào','Tính độ phóng đại của ảnh hiển vi','Từ thước tỉ lệ trên ảnh tới kích thước thật của tế bào.','Đỗ Mai Phương'],
 ['khtn','KHTN','trang','khtn','Trái Đất và bầu trời','Các pha của Mặt Trăng với quả bóng và đèn pin','Một quả bóng, một đèn pin và lớp học tắt đèn.','Trần Văn Minh']];
NB.splice(1,0,['phim880','Khối CASIO máy fx-880BTG PLUS',...NB[0].slice(2)]);
let nbDang='phim';
function khungNB(){if(/^phim/.test(nbDang))nbDang=mayBai=='880'?'phim880':'phim';const b=NB.find(q=>q[0]==nbDang),bai=/^phim/.test(b[0]),ld=bai?'href="#bai-viet"':'href="#" data-a="chua"';
 return `<section class="mo-dau nb"><div class="loi vao">${[nhan(b[3],b[4]).replace(/^<(\w+) ?/,'<$1 '),`<h1><a ${ld}>${b[5]}</a></h1>`,`<p class="sapo">${b[6]}</p>`,`<p class="tg">${tacGia(b[7])}</p>`,`<div class="nut-hang"><a class="nut toi" ${ld}>Đọc bài</a>${bai?'<button type="button" class="nut trong" data-a="thu">Bấm thử trên máy</button>':''}</div>`].map((h,i)=>`<div style="--i:${i}">${h}</div>`).join('')}</div>
 <div class="san" aria-hidden="true"><div class="khoi3d vao" data-goc="${b[2]?0:-14}">${b[2]?`<div class="bia-nb">${HINH[b[2]]()}</div>`:hinhMay(layMay(),layMay().chuoi.length,{tt:'data-cuoi',trong:'<i class="sang"></i>'})}</div></div></section>`}
const noiBat=()=>khungNB()+`<div class="w">${nutMK('biên tập viên ghim bài khác',NB.map(b=>[b[0],b[1]]),nbDang,'nb')}${laDong()?nutMK('phông nền cho mọi trang',PHONG,document.documentElement.dataset.phong,'phongnen'):''}</div>`;
function doiNB(k){nbDang=k;if(/^phim/.test(k))mayBai=k=='phim'?'580':'880';hengio.forEach(clearTimeout);hengio=[];const lam=()=>{$('.mo-dau').outerHTML=khungNB();$$('.chon-mk [data-nb]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.nb==k));if(dong())tuBam()};lam()}
