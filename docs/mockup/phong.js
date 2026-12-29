/* 29/12/2026, chỉ ở bản Titan đồng (An Yênnn yêu cầu): phông nền và tiêu đề các phần ở trang chủ. */
const PHONG=[['cong','Đường cong hàm số'],['oly','Giấy ô ly'],['anh','Ánh đồng'],['tron','Trơn như cũ']];
const datPhong=k=>document.documentElement.dataset.phong=k;datPhong('cong');
document.addEventListener('click',e=>{const t=e.target.closest?.('.chon-mk [data-phongnen]');if(!t)return;datPhong(t.dataset.phongnen);$$('[data-phongnen]').forEach(b=>b.setAttribute('aria-pressed',b==t))});

/* Tiêu đề in hoa: khi cuộn tới, từng chữ cái đi lên và chuyển từ màu đồng sang màu mực, chạy một lần rồi trả lại chữ thường trong mã để trình đọc màn hình đọc liền câu. */
let ioTD;
function chayTD(h){const t=h.textContent,mau=getComputedStyle(h).color,sang=h.closest('.cong-dong')?'#ecbf9d':'#c9713c';let n=0;h.setAttribute('aria-label',t);
 h.innerHTML=t.normalize('NFC').split(' ').map(w=>`<span class="tu">${[...w].map(c=>`<i>${c}</i>`).join('')}</span>`).join(' ');h.classList.remove('td-cho');
 const L=$$('i',h).map(i=>i.animate([{opacity:0,transform:'translateY(.7em) rotate(7deg)',color:sang},{opacity:1,transform:'none',color:sang,offset:.55},{opacity:1,transform:'none',color:mau}],{duration:760,delay:n++*30,easing:EM,fill:'both'}).finished);
 Promise.allSettled(L).then(()=>{h.textContent=t;h.removeAttribute('aria-label')})}
function tieuDeHoa(moi){ioTD?.disconnect();if(!laDong()||ten()!='trang-chu')return;const H=$$('main :is(.muc,.hot,.chuoi-moi,.nhantin) h2,.vd-tren h2,.lt-tren h2');H.forEach(h=>h.classList.add('td-hoa'));
 if(!moi||!coDong())return;ioTD=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){ioTD.unobserve(x.target);chayTD(x.target)}}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});H.forEach(h=>{h.classList.add('td-cho');ioTD.observe(h)})}
