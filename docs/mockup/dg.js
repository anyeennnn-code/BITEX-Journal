/* ---- 29/12/2026, chỉ ở bản Titan đồng: chuyển động cho các trang còn lại (An Yênnn yêu cầu; cách làm là đề xuất) ----
   Một kiểu cho mọi trang và mọi vai (An Yênnn góp ý 29/12/2026): đổi mục, bộ lọc, mốc hay vai thì nội dung mới đi lên lần lượt (doiDS ở bv.js);
   chỉ dòng thật sự đổi chỗ mới trượt (xepLai); vào trang thì chữ đi lên, hình tròn nảy, ảnh bìa mở ra; bấm là thấy phản hồi;
   số và thanh chạy tới đúng giá trị; chữ trong thân bài đứng yên để đọc. Mỗi hiệu ứng chạy một lần, tắt khi thiết bị yêu cầu giảm chuyển động. */
/* 1. Thứ tự vào trang: [đối tượng, kiểu, trễ]. Kiểu: bia (mở khung ảnh bìa), nay (nảy lên); trai, khoi và để trống đều đi lên. vaoDD ở cd.js đọc bảng này. */
const BIA_DS=[':is(.dsb,.tg-bai) .ds-hinh>li','bia',.16];
const VAO={'trang-chu':[['.vd-tren>*,.vd-duoi dl>div,.vd-duoi>.nut,.lt-tren>*,.lt-duoi>*'],['.nhantin>*,.nhantin .w>*']],
 'bai-viet':[['.baidau>:not(h1)','',.06],['.ba>aside:first-child .dinh','trai',.16],['.phai-bai .ml','',.2],['.ba .than>figure,.ba .than>table','bia'],['.phai-bai .cung li,.cung.ngang li','',.24],['.bl>:is(h2,details,form),#dsbl>*']],
 studio:[['.bct>.hang>*'],['.tk-bai>button','nay',.06],['.loc-bai','',.2],['.kq-loc,.hangbai','',.26]],
 'hang-cho':[['.hc .ds li','trai'],['.hc .doc .trong>*','',.14],['.hc .ys>div>*','',.24]],
 'tong-quan':[['.bd>h1,.tq-muc>h2']],
 'danh-sach':[['.dsb>:is(.vet,.hang,.phu)'],['.dsb>.chip-cd>*','',.08],BIA_DS],
 'tai-khoan':[['.tk>h1,.tk>.tk-tab'],['.tk .tk-dau .chan-dung','nay',.1],['.tk .tk-dau>div,.tk .tk-dau>.nut','',.12],['.tk-nd>section,.tkn>section,.tkn>form','',.18],['.hd-so>li,.hd-ln>li','',.2]],
 'dang-ky':[['main h1'],['.chon-vai>*','khoi',.06],['main form .hai-o>*,main form>:not(.hai-o),.chuyen','',.16],['#dk-mau','',.2]],
 'dang-nhap':[['.dng h1'],['.dng form>*,.dng .chuyen','',.08],['.dng>aside','khoi',.06],['.mon-dn>.may-dn','',.12],['.mon-dn>img','nay',.2]],
 'tac-gia':[['.tg-dau .chan-dung','nay'],['.tg-dau .w>div>:not(dl),.tg-dau dl>div','',.08],['.tg-bai>:is(h2,.nut)'],['.tg-bai>.chip-cd>*','',.1],BIA_DS],
 'cong-dong':[['.cg-dau h1,.cg-dau dl>div,.cg-dau .nut'],['.cg-bang>.tk-tab,.dt-h,.dt-diem>div,.cg-bang>.hang>*,.cg-loc>*,#cg-ds>p','',.1],['.xhg>li','trai',.1]],
 'thong-bao':[['.tbg>.hang>*,.tbg>.ky'],['.tbg section>h2','',.1],['.tbg section li','trai',.12]],
 'hoat-dong':[['.ql>.hang>*'],['.ql .tq-the>p,.hd-loc>*','',.08],['#hd-ds','',.16]],
 'da-luu':[['.dsb>h1,#so-luu,.nhac'],BIA_DS]};
/* Tên bài đang bay sang trang mới thì không cho vào lần nữa. */
const boBay=e=>document.documentElement.classList.contains('dang-doi')&&capTrang[0]=='bai-viet'&&!!$('h3 a[href="#bai-viet"]',e);

/* 2. Vẽ lại trong cùng một trang: chỉ phần vừa đổi vào nhẹ. */
let dgCu={};
function doiPhan(moi){const t=ten(),k=PHIEN+{'dien-dan':DDX.tab,'cong-dong':BANG,'tong-quan':TQ.vai,'tai-khoan':TKM.tab+TKM.sua,'hang-cho':HC.id,'dang-ky':DKY.vai+DKY.xong,'dang-nhap':DN.buoc,studio:ST.man}[t],cu=dgCu;dgCu={t,k};if(moi||dangDM||cu.t!=t||cu.k==k)return;
 const s={'dien-dan':'.luoi-dd .loc-dd,#ds-dd>p,.trong-tv,.ds-dd>li','cong-dong':'.cg-bang>:not(.tk-tab,div,ol),.cg-loc>*,.xhg>li','tong-quan':'.bd>h1,.tq-viec>*,.tq-the','thong-bao':'.tbg section>h2,.tbg section li',lich:'.sk-gan,.ds-sk>li','bai-dd':'.bai-dd>*,#ds-bl>article','tai-khoan':'.tk-nd>*','hang-cho':'.hc .doc .trong>*,.hc .ys>div>*','dang-ky':'main form .hai-o>*,#dk-mau>*','dang-nhap':'.dng>div>*',studio:ST.man=='ds'?'.tk-bai>button,.hangbai':'.giay .cc>*,.trang>*,.ben>*'}[t];
 if(s)$$(s,man).filter(trongKhung).slice(0,14).forEach((e,i)=>nhichVao(e,i*35))}
function vaoTrang(moi){if(!laDong())return;mocMuc();if(coDong())doiPhan(moi)}

/* 3. Nền của nút đang chọn trượt từ lựa chọn cũ sang lựa chọn mới. */
const NHOMNUT='.ky,.chip-cd,.tk-tab,.hc .loc',DCHON='[aria-pressed=true],[aria-current]';
const sauVe=f=>document.documentElement.classList.contains('dang-doi')&&chuyenCanh.v?chuyenCanh.v.updateCallbackDone.then(f,f):f();
document.addEventListener('click',e=>{const g=coDong()&&e.target.closest?.(NHOMNUT),b=g&&$(DCHON,g),n=e.target.closest?.('button');if(!b||!n||n==b)return;const r=b.getBoundingClientRect(),i=$$(NHOMNUT).indexOf(g),mau=getComputedStyle(n).color;setTimeout(()=>sauVe(()=>truotNen(i,r,mau)))},true);
function truotNen(i,r,mau){const g=$$(NHOMNUT)[i],n=g&&$(DCHON,g);if(!n)return;const R=n.getBoundingClientRect(),dx=r.left-R.left,dy=r.top-R.top;if(!R.width||Math.abs(dy)>160||!dx&&!dy)return;
 getComputedStyle(n).color;n.getAnimations().forEach(a=>a.finish());const c=getComputedStyle(n),vach=g.matches('.tk-tab'),o=document.createElement('i');o.className='dg-nen'+(vach?' vach':'');o.setAttribute('aria-hidden',true);
 o.style.cssText=`left:${-n.clientLeft}px;top:${-n.clientTop}px;width:${R.width}px;height:${R.height}px;`+(vach?`border-color:${c.borderBottomColor}`:`background:${c.backgroundColor};border-radius:${c.borderRadius}`);
 const T={duration:340,easing:EM},trong={backgroundColor:'transparent',borderColor:'transparent'};n.classList.add('dg-chon');n.append(o);n.animate([{...trong,color:mau},{...trong,color:mau,offset:.08},{...trong,color:c.color,offset:.32},{...trong,color:c.color}],{duration:340});
 const xong=()=>{o.remove();n.classList.remove('dg-chon')};o.animate([{transform:`translate(${dx}px,${dy}px)`,width:r.width+'px'},{transform:'none',width:R.width+'px'}],T).finished.then(xong,xong)}

/* 4. Phản hồi khi bấm: lưu, thích, đánh dấu đã đọc, ô nhập còn sai, khối vừa chèn. */
const nayLen=e=>coDong()&&e?.animate([{transform:'scale(1)'},{transform:'scale(.7)',offset:.25},{transform:'scale(1.28)',offset:.6},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});
document.addEventListener('click',e=>{if(!coDong())return;const c=s=>e.target.closest?.(s);let t;
 if(t=c('[data-luu]')){const k=t.dataset.luu;setTimeout(()=>luuRoi($$('[data-luu]').find(b=>b.dataset.luu==k)))}
 else if(t=c('[data-a=luu],[data-a=thich]')){const s=$('span',t);setTimeout(()=>{(t.dataset.a=='thich'?timDap:luuRoi)(t);if(t.dataset.a=='thich')s.animate([{transform:`translateY(${t.getAttribute('aria-pressed')=='true'?10:-10}px)`,opacity:0},{transform:'none',opacity:1}],{duration:300,easing:EM})})}
 else if(c('[data-tv=dochet]')){const L=$$('.tbg li').map((l,i)=>l.classList.contains('moi')?i:-1);setTimeout(()=>$$('.tbg li').forEach((l,i)=>{if(L[i]>=0)l.animate([{backgroundColor:mauNhat()},{backgroundColor:getComputedStyle(l).backgroundColor}],{duration:500,delay:L[i]*70,fill:'backwards'})}))}
 else if(c('[data-chen],[data-them]')){const cu=new Set($$('[data-k]').map(x=>x.dataset.k));setTimeout(()=>$$('[data-k]').filter(x=>!cu.has(x.dataset.k)).forEach(x=>moiVao(x)))}},true);
document.addEventListener('submit',()=>{if(coDong())setTimeout(()=>$$('.o-dk.sai').forEach(o=>o.animate([0,-6,5,-3,2,0].map(x=>({transform:`translateX(${x}px)`})),{duration:360,easing:'ease-out'})))});

/* 5. Mục lục trang bài: vạch chỉ mục đang đọc trượt theo vị trí đọc. */
function mocMuc(){const m=$('.phai-bai .ml');if(!m)return;const i=document.createElement('i');i.className='moc';i.setAttribute('aria-hidden',true);m.append(i);m.classList.add('co-moc');
 const dat=()=>{const a=$('[aria-current]',m);i.style.opacity=a?1:0;if(a){i.style.transform=`translateY(${a.offsetTop}px)`;i.style.height=a.offsetHeight+'px'}};dat();new MutationObserver(dat).observe(m,{subtree:true,attributeFilter:['aria-current']})}

/* 6. Trang đăng nhập (An Yênnn yêu cầu 29/12/2026): sáu hình môn chuyển động nhẹ, liên tục, không có nút dừng; mỗi hình một kiểu. Đây là chỗ duy nhất
   chuyển động lặp lại. Tắt khi thiết bị yêu cầu giảm chuyển động. Dùng translate, rotate riêng để không đụng hiệu ứng vào trang (transform). */
const MONSONG={ly:[5200,'0 5px',-9,'0 -8px',9],toan:[6000,'0 5px',3,'0 -9px',-4],khtn:[5600,'0 0',-2,'0 -4px',5],hoa:[3800,'0 0',-6,'0 0',6],sinh:[6400,'0 6px',-5,'0 -7px',5],khac:[5000,'0 3px',2,'0 -7px',-3]};
function songMon(){const o=$('.mon-dn');if(!o||itDong())return;
 Object.entries(MONSONG).forEach(([k,[ms,t1,r1,t2,r2]],i)=>{const e=$('.m-'+k,o);if(!e)return;if(k=='hoa'||k=='khtn')e.style.transformOrigin='50% 90%';
  e.animate([{translate:'0 0',rotate:'0deg',easing:'ease-out'},{translate:t2,rotate:r2+'deg',offset:.25,easing:'ease-in-out'},{translate:t1,rotate:r1+'deg',offset:.75,easing:'ease-in'},{translate:'0 0',rotate:'0deg'}],{duration:ms,delay:900+i*140,iterations:Infinity})})}
