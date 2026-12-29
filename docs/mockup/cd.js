/* ---- 28/12/2026, chỉ ở bản Titan đồng: chuyển động của Lịch và Diễn đàn (góp ý T1.14 của An Yênnn) ---- */
/* Mỗi hiệu ứng chạy một lần khi đối tượng vào màn hình rồi dừng; tắt hết khi thiết bị yêu cầu giảm chuyển động. */
const MANDD=['lich','su-kien','dien-dan','bai-dd','dang-dd','cho-dd','ql-lich','chuyen-muc'],EM='cubic-bezier(.16,.9,.25,1)';
let ioDD,capTrang=['',''],docCu=0,trangCu='';
const coDong=()=>laDong()&&dong();

/* 1. Tên bài, tên sự kiện và ô ngày bay từ danh sách sang trang riêng, và ngược lại. */
const CAPDD=[['lich','su-kien'],['dien-dan','bai-dd']],laCap=()=>CAPDD.some(c=>c.every(k=>capTrang.includes(k)));
function capDD(){if(!laCap())return [];const k=$('.khung-sk',man);if(k)return [[$('h1',k),'ten-bai'],[$('.ngay-lon',k),'o-sk']];const b=$('.mot-bd h1',man);if(b)return [[b,'ten-bai']];
 const a=$$(capTrang.includes('lich')?`:is(h2,h3) a[data-sk="${SKID}"]`:`h3 a[data-bd="${BDID}"]`,man)[0];if(!a)return [];const g=a.closest('.sk-gan,li');return [[a.parentElement,'ten-bai'],[$('.ngay-lon,.ngay-sk',g),'o-sk']]}

/* 2. Lịch bóc: lật từng tờ từ hôm nay tới ngày của sự kiện, tối đa sáu tờ. */
function bocLich(o,s){if(!o||s.bd<NAY)return;const L=[];for(let i=1;i<=6;i++){const d=new Date(s.bd);d.setDate(d.getDate()-i);if(d<NAY&&!cungNgay(d,NAY))break;L.push(d)}if(!L.length)return;
 const ns=o.lastElementChild.textContent.includes('/')||/, \d{4}/.test(o.lastElementChild.textContent);
 L.forEach((d,i)=>{const t=document.createElement('div');t.className='to-lich';t.setAttribute('aria-hidden',true);t.innerHTML=`<span>${THU[d.getDay()]}</span><b>${d.getDate()}</b><span>Tháng ${d.getMonth()+1}${ns?', '+d.getFullYear():''}</span>`;t.style.zIndex=i+1;o.append(t);
  t.animate([{transform:'none',opacity:1},{transform:'rotateX(62deg)',opacity:1,offset:.6},{transform:'rotateX(100deg)',opacity:0}],{duration:360,delay:420+(L.length-1-i)*150,easing:'cubic-bezier(.5,0,.8,.6)',fill:'both'}).finished.then(()=>t.remove(),()=>t.remove())})}

/* 3. Các đối tượng lần lượt vào khi cuộn tới. */
const veNet=o=>$$('.loai-sk svg *,.dau-hay svg *,.khi svg *',o).forEach(p=>p.setAttribute('pathLength',1));
function vaoDD(moi){ioDD?.disconnect();const t=ten(),lap=trangCu==t;trangCu=t;if(!MANDD.includes(t)&&!VAO[t]||!coDong())return;
 if(t=='cho-dd'&&CD.id!=docCu&&!moi)$$('.hc-dd .doc .trong>*,.hc-dd .ys>div>*').forEach((e,i)=>nhichVao(e,i*35));docCu=CD.id;
 if(!moi||lap)return;veNet(man);const bay=laCap()&&document.documentElement.classList.contains('dang-doi');
 ioDD=new IntersectionObserver(L=>L.forEach(({isIntersecting:v,target:e})=>{if(!v)return;ioDD.unobserve(e);e.classList.remove('cd-cho');e.classList.add('cd-vao');$$('[data-demdd]',e).forEach(b=>{b.dataset.dem=b.dataset.demdd;demSo(b)})}),{threshold:.1,rootMargin:'0px 0px -4% 0px'});
 const cho=(s,kieu='',dau=0)=>{let n=0;$$(s,man).forEach(e=>{if(e.matches('[data-hien],.cd-cho,.chon-mk')||boBay(e))return;const r=e.getBoundingClientRect(),thay=r.top<innerHeight;e.style.setProperty('--d',(dau+(thay?Math.min(n++,9):0)*.07).toFixed(2)+'s');if(kieu)e.classList.add('cd-'+kieu);e.classList.add('cd-cho');ioDD.observe(e)})};
 $$('.dem-bl b,.tk-bai b').forEach(b=>{b.dataset.demdd=b.textContent});
 if(t=='lich'){cho('.dau-dd>*');cho('.sk-gan','khoi',.08);cho('.lich .luoi-lich>div>.ky','',.3);cho('#ds-sk h2','',.34);cho('.ds-sk>li','',.38);cho('.thang','thang',.3);cho('.moi-dk','',.45);if(!bay)bocLich($('.sk-gan .ngay-lon'),skGan())}
 if(t=='su-kien'){cho(`.khung-sk>div:last-child>*${bay?':not(h1)':''}`,'',.12);cho('.mot-sk>.moi-dk','',.3);if(!bay){cho('.khung-sk .ngay-lon');bocLich($('.khung-sk .ngay-lon'),laySK())}}
 if(t=='dien-dan'){cho('.dau-dd>*');cho('.dd>:is(.ky,.moi-dk)','',.1);cho('.loc-dd','',.16);cho('#ds-dd>p,.trong-tv','',.2);cho('.ds-dd>li','',.24)}
 if(t=='bai-dd'){cho(`.mot-bd>:is(.vet,.bang-tt),.bai-dd>:is(${bay?'':'h1,'}.ai-dd),.bai-dd>.than>*,.viec-bd`);cho('.mot-bd .bl>:is(h2,details,form,.moi-dk)','',.1);cho('#ds-bl>article','',.14)}
 if(t=='dang-dd')cho('.dang-dd>*,.dang-dd form>*');
 if(t=='cho-dd'){cho('.hc-dd .ds li','trai');cho('.hc-dd .doc .trong>*','',.14);cho('.hc-dd .ys>div>*','',.24)}
 if(t=='ql-lich'||t=='chuyen-muc'){cho('.ql>.hang>*');cho('.ds-ql>li','',.16)}
 (VAO[t]||[]).forEach(a=>cho(...a));if(t=='bai-viet'&&!document.documentElement.classList.contains('dang-doi'))cho('.baidau>h1');cho('.chan .lh>*')}

/* 4. Phản hồi sau một thao tác. Dùng Web Animations để không để lại lớp CSS trong nội dung bài. */
const nhichVao=(e,tre=0)=>coDong()&&e?.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,delay:tre,easing:EM,fill:'backwards'});
const moiVao=e=>coDong()&&e?.animate([{opacity:0,transform:'translateY(18px) scale(.96)'},{opacity:1,transform:'none'}],{duration:480,easing:EM});
const sangLen=e=>coDong()&&e?.animate([{backgroundColor:'#f6e9df',boxShadow:'0 0 0 12px #f6e9df',borderRadius:'4px',offset:0},{backgroundColor:'#f6e9df',boxShadow:'0 0 0 12px #f6e9df',borderRadius:'4px',offset:.5},{backgroundColor:'transparent',boxShadow:'0 0 0 12px transparent',borderRadius:'4px'}],{duration:1500,easing:'ease-out'});
/* Bình luận trượt tới chỗ mới; câu được chọn hay nhất trượt lên đầu và nét dấu tích được vẽ ra. */
const doiBL=(sau,id)=>chuyenCanh(()=>{veBLdd();if(coDong()){veNet($('#ds-bl'));$('#ds-bl .la-hay')?.classList.add(id==layBD().hay?'cd-net':'x')}sau?.()},()=>$$('#ds-bl>article[id]').map(e=>[e,'v'+e.id]),'doi-ds');
/* Đổi tháng: các ô ngày vào từ phía tháng vừa chọn. */
const doiThang=k=>{if(coDong()){const o=$('#thang .o-ngay');o.style.setProperty('--huong',k>0?1:-1);o.classList.add('cd-doith')}};
const noiHang=id=>{const h=$(`[data-qsua="${id}"]`)?.closest('li');if(!h)return;h.scrollIntoView({block:'nearest'});sangLen(h)};
/* Rê chuột vào một sự kiện thì ô ngày tương ứng trên lịch tháng nổi lên, và ngược lại. */
document.addEventListener('pointerover',e=>{if(e.pointerType!='mouse'||!laDong()||ten()!='lich')return;const g=e.target.closest?.('#ds-sk li,.sk-gan,[data-ngay]'),id=g&&(g.dataset.ngay||g.id.split('-')[1]);$$('.tro').forEach(x=>x.classList.remove('tro'));if(id)[$(`[data-ngay="${id}"]`),$(`#sk-${id} .ngay-sk`)].forEach(x=>x?.classList.add('tro'))});
