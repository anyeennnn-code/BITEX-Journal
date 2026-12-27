/* ---- Đề xuất 27/12/2026: bài viết sống động hơn và chuyển trang liền mạch ---- */
/* An Yênnn yêu cầu 27/12/2026: từ đây chỉ sửa bản Titan đồng. Mọi thứ trong tệp này chỉ chạy ở bản đó. */
const laDong=()=>sac()=='dong';
const itDong=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,soPhay=n=>String(+n.toFixed(2)).replace('.',',').replace('-','−');

/* 1. Tua từng phím trong khối CASIO. Ảnh LCD là ảnh thật của giả lập sau mỗi phím. */
let hTua;
function gioTua(n){const o=$('.ba .casio');if(!o)return;const C=$$('.cap',o),g=NHOM.find(([i,j])=>n>i&&n<=j);o.dataset.n=n;$('.manhinh img',o).src=lcd(n);$('.manhinh img',o).alt=`Màn hình máy tính sau ${n} phím`;
 C.forEach((c,i)=>{c.classList.toggle('dang',i==n-1);c.classList.toggle('chua',i>=n)});$('.tua input',o).value=n;$('.tua input',o).style.setProperty('--p',n/CHUOI.length*100+'%');
 $('.tua input',o).setAttribute('aria-valuetext',n?`Phím ${n}, ${PHIM[CHUOI[n-1]][4]}`:'Chưa bấm phím nào');$('.tua p',o).innerHTML=`<b>${n} / ${CHUOI.length} phím</b>${n?g[2]:'Chưa bấm phím nào'}`}
function dungTua(){clearTimeout(hTua);hTua=0;const b=$('.tua .chay');if(b){b.setAttribute('aria-label','Chạy từng phím');b.classList.remove('dang-chay')}}
function chayTua(){const o=$('.ba .casio');if(hTua)return dungTua();let n=+o.dataset.n;if(n>=CHUOI.length)n=0;const b=$('.tua .chay');b.setAttribute('aria-label','Dừng');b.classList.add('dang-chay');gioTua(n);
 const tiep=()=>{if(!o.isConnected)return dungTua();gioTua(++n);if(n>=CHUOI.length)return dungTua();hTua=setTimeout(tiep,NHOM.some(g=>g[1]==n)?1150:520)};hTua=setTimeout(tiep,500)}
const NUTTUA=`<div class="tua"><button type="button" class="chay" aria-label="Chạy từng phím"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ph" d="M8 5v14l11-7z"/><path class="du" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button><input type="range" min="0" max="${CHUOI.length}" step="1" aria-label="Tua tới phím"><p></p></div>`;

/* 2. Bảng giá trị, đồ thị và màn hình máy cùng chỉ một giá trị x. f(x) = x² − 4x + 3. */
const FX=x=>x*x-4*x+3,GX=x=>40+x*100,GY=y=>172-y*42;
function lienKet(){const d='M'+lap(49,i=>{const x=-.3+i*.0958;return (i?'L':'')+GX(x).toFixed(1)+' '+GY(FX(x)).toFixed(1)});
 return `<div class="lk"><svg viewBox="0 0 480 236" role="img" aria-label="Đồ thị f(x) với điểm đang chọn và điểm đối xứng của nó qua đường thẳng x = 2">${lap(5,i=>net(`M${GX(i)} 14V226`,'var(--hv-ke)',1))}${lap(5,i=>net(`M8 ${GY(i-1)}H472`,'var(--hv-ke)',1))}${net(`M8 ${GY(0)}H472M${GX(0)} 14V226`,'var(--chu)',1.5)}${net(`M${GX(2)} 14V226`,'var(--nhan-chu)',1.5,'stroke-dasharray="6 6"')}<path d="${d}" fill="none" stroke="var(--chu)" stroke-width="3"/><path class="lk-n" fill="none" stroke="var(--nhan-chu)" stroke-width="2.5"/><path class="lk-d" fill="none" stroke="var(--nhan-chu)" stroke-width="1.5" stroke-dasharray="3 5"/>${lap(5,i=>`<circle cx="${GX(i)}" cy="${GY(FX(i))}" r="4.5" fill="var(--chu)"/><text x="${GX(i)+11}" y="${GY(0)+24}">${i}</text>`)}<circle class="lk-b" r="8"/><circle class="lk-a" r="9"/></svg><div class="lk-chu"><label for="lk-x">Kéo để đổi x</label><input id="lk-x" type="range" min="0" max="4" step="0.1" value="2"><p></p></div></div>`}
let xNay=2,hLK;
function veLK(x){xNay=x;const o=$('.lk');if(!o)return;const y=FX(x),q=4-x,X=GX(x),Y=GY(y),Q=GX(q);$('.lk-a',o).setAttribute('cx',X);$('.lk-a',o).setAttribute('cy',Y);$('.lk-b',o).setAttribute('cx',Q);$('.lk-b',o).setAttribute('cy',Y);$('.lk-n',o).setAttribute('d',`M${X} ${Y}H${Q}`);$('.lk-d',o).setAttribute('d',`M${X} ${Y}V${GY(0)}M${Q} ${Y}V${GY(0)}`)}
function chotLK(x){const o=$('.lk');if(!o)return;x=Math.round(x*10)/10;const y=soPhay(FX(x)),q=Math.round((4-x)*10)/10,r=$('input',o),nguyen=Number.isInteger(x);r.value=x;r.style.setProperty('--p',x/4*100+'%');r.setAttribute('aria-valuetext',`x = ${soPhay(x)}, f(x) = ${y}`);
 $('p',o).innerHTML=x==2?`<b>f(2) = −1</b>Hai điểm chập làm một, đó là đỉnh (2; −1).`:`<b>f(${soPhay(x)}) = f(${soPhay(q)}) = ${y}</b>Hai điểm cùng cách đường thẳng x = 2 một khoảng ${soPhay(Math.abs(x-2))}.`;
 $$('.bang-lk [data-x]').forEach(b=>{b.setAttribute('aria-pressed',nguyen&&b.dataset.x==x);b.classList.toggle('doi-xung',nguyen&&x!=2&&b.dataset.x==q)});
 if(nguyen&&x<=2&&+$('.ba .casio').dataset.n>=18&&!hTua)gioTua(18+x)}
function toiX(x){cancelAnimationFrame(hLK);chotLK(x);if(itDong())return veLK(x);const a=xNay,t0=performance.now(),b=t=>{const p=Math.min(1,Math.max(0,(t-t0)/520));veLK(a+(x-a)*(1-(1-p)**3));if(p<1&&$('.lk'))hLK=requestAnimationFrame(b)};hLK=requestAnimationFrame(b)}
function songBai(){dungTua();if(!laDong())return;const o=$('.ba .casio'),t=$('.ba .than table');if(!o||!t)return;$('.manhinh',o).insertAdjacentHTML('afterend',NUTTUA);gioTua(CHUOI.length);CHUOI.forEach((_,i)=>{new Image().src=lcd(i)});
 t.classList.add('bang-lk');[...t.rows[0].cells].slice(1).forEach((c,x)=>{c.innerHTML=`<button type="button" data-x="${x}" aria-label="x = ${x}, f(x) = ${soPhay(FX(x))}. Xem trên đồ thị">${x}</button>`;c.classList.remove('dinhp');t.rows[1].cells[x+1].dataset.x=x;t.rows[1].cells[x+1].classList.remove('dinhp')});
 t.insertAdjacentHTML('afterend',lienKet());xNay=2;veLK(2);chotLK(2)}
document.addEventListener('click',e=>{const c=s=>e.target.closest(s);let t;if(c('.tua .chay'))return chayTua();if(t=c('.bang-lk [data-x]'))return toiX(+t.dataset.x);
 if(t=c('.ba .casio .cap')){dungTua();gioTua($$('.ba .casio .cap').indexOf(t)+1)}});
document.addEventListener('input',e=>{const t=e.target;if(t.matches('.tua input')){dungTua();gioTua(+t.value)}else if(t.id=='lk-x'){cancelAnimationFrame(hLK);veLK(+t.value);chotLK(+t.value)}});

/* 3. Chuyển cảnh liền mạch (View Transitions). Trình duyệt chưa hỗ trợ thì đổi trang như cũ. */
const maVT=s=>'v'+[...s].reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,7),trongKhung=e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width};
function chuyenCanh(lam,dat,lop){const H=document.documentElement;if(!document.startViewTransition||itDong()||!laDong())return lam();
 const bo=()=>$$('[data-vt]').forEach(e=>{e.style.viewTransitionName='';delete e.dataset.vt}),ten=()=>{const co=new Set;dat().forEach(([e,n])=>{if(!e||co.has(n)||!trongKhung(e))return;co.add(n);e.style.viewTransitionName=n;e.dataset.vt=1})};
 H.classList.add('dang-doi',lop);ten();const v=document.startViewTransition(()=>{bo();lam();ten()});v.ready.catch(()=>{});v.updateCallbackDone.catch(()=>{});v.finished.catch(()=>{}).finally(()=>{if(v==chuyenCanh.v){bo();H.classList.remove('dang-doi','doi-trang','doi-ds')}});chuyenCanh.v=v}
/* Tên bài bay từ thẻ sang đầu trang bài và ngược lại. */
const tenBai=()=>{const h=$('.baidau h1');return [[h||$$('main :is(h1,h3)',man).find(e=>$('a[href="#bai-viet"]',e)&&trongKhung(e)),'ten-bai']]};
const doiTrang=()=>chuyenCanh(ve,tenBai,'doi-trang');
/* Danh sách: dòng còn lại trượt tới chỗ mới, dòng bị lọc mờ đi. */
const doiDS=(lam,s)=>chuyenCanh(lam,()=>$$(s).slice(0,16).map(e=>[e,maVT($('h3',e).textContent)]),'doi-ds');

/* 4. Trang danh sách: hình bìa và lọc nhanh theo chuyên đề. */
const BIA={'Bốn lỗi bấm máy hay gặp khi tính lượng giác':()=>svg(XAM,net('M50 90H270M160 12V168',DEN,1.5)+`<circle cx="160" cy="90" r="62" fill="none" stroke="${DEN}" stroke-width="3"/>`+net('M160 90L204 46',DO,4)+net('M204 46V90M160 46H204',DEN,1.5,'stroke-dasharray="4 5"')+cham(204,46,8,DO),'Đường tròn lượng giác'),
 'Dựng hình động để dạy phép quay':()=>svg(XAM,lap(4,i=>`<path d="M160 100L246 84L232 128Z" transform="rotate(${-i*34} 160 100)" fill="${i==3?DO:'none'}" stroke="${i==3?DO:DEN}" stroke-width="2.5" stroke-linejoin="round" opacity="${.35+i*.215}"/>`)+cham(160,100,6),'Tam giác quay quanh một điểm')},
 HBIA=['parabol','cot','mach','parabol','cot','conic','','cotco','conlac','mach','binh','tebao','trang'];
const biaDe=()=>svg(XAM,`<rect x="104" y="20" width="112" height="150" rx="5" fill="${TR}" stroke="${DEN}" stroke-width="2.5"/><rect x="120" y="36" width="52" height="8" rx="2" fill="${DO}"/>`+lap(5,i=>net(`M120 ${62+i*20}H${i%2?186:200}`,DEN,2.5))+net('M196 138l7 8 14-18',DO,4),'Tờ đề kèm lời giải');
function biaBai(b){const i=BAIMAU.indexOf(b);if(b[5])return biaDe();if(BIA[b[0]])return BIA[b[0]]();if(HINHCUNG[b[0]])return `<span class="bia-cung">${HINHCUNG[b[0]]}</span>`;return HINH[HBIA[i]||'cot']()}
function chipCD(mon,lop,cd){const B=locBai(mon,lop,''),D=new Map;B.forEach(b=>{if(b[3])D.set(b[3],(D.get(b[3])||0)+1);(b[5]||[]).forEach(l=>D.set('de:'+l,(D.get('de:'+l)||0)+1))});if(!laDong()||!mon||!lop||D.size<2)return '';
 return `<div class="chip-cd" role="group" aria-label="Lọc theo chuyên đề">${[['',B.length],...D].map(([k,n])=>`<button type="button" data-ds="${mon}|${lop}|${esc(k)}" aria-pressed="${k==cd}">${k?tenCD(k):'Tất cả'} <small>${n}</small></button>`).join('')}</div>`}
