'use strict';
const films = [
 [7,'打工小咪的上班 Vlog','剧情种草','抖音','00:31','从起床、通勤到被文件夹包围，小咪的上班日常先交代了办公难题。等它拿出会员卡，再讲三年卡价格和赠品，让商品自然进入故事。','desk.jpg','50% 19%'],
 [8,'全城寻找小猫','剧情种草','京东','00:30','橘猫抱走一张 WPS 超级会员三年卡，引出一场屋顶和竹林里的追逐。两位主角争抢卡片时，穿插补贴和到手价，结尾回到一起喝茶的轻松场景。','duo.jpg','50% 22%'],
 [4,'海獭的深海寻宝','剧情种草','联合会员','00:30','让戴潜水镜的海獭穿过水母群，跟着它寻找海底的宝物。两张会员卡在谜底揭晓时一起出现，再切回摄影棚，给故事留一个反转。','4.jpg','50% 14%'],
 [5,'冬日纸飞机','大促营销','节日活动','00:27','小 W 乘纸飞机掠过雪夜小镇。把活动信息安排在飞行路径上，让观众的目光跟着光轨走，从节日氛围过渡到会员促销。','5.jpg','50% 14%'],
 [6,'深夜办公室的救星','功能演示','文档处理','00:26','用趴在桌上的疲惫瞬间交代深夜赶工的处境，再通过小助手与文档界面的互动展示解决办法，最后引出 WPS 大会员。','6.jpg','50% 25%'],
 [1,'办公效率传送门','功能演示','多种文件','00:18','把堆积的文件放到小助手头顶，再借传送门切换办公场景。角色始终不变，文档、表格和演示文件依次登场。','1.jpg','50% 25%'],
 [3,'办公的心动嘉宾','剧情种草','联合会员','00:28','借用恋综里的心动邀约，把选会员拍成选搭档。小 W 打开信封，两张卡同时出现，让联合会员的搭配一目了然。','3.jpg','50% 21%'],
 [2,'高效办公的一天','大促营销','跨设备办公','00:20','从工位上的两张会员卡出发，通过云端连接手机与电脑。跨设备的工作场景结束后，镜头回到 WPS 与 QQ 音乐联合会员活动。','2.jpg','50% 16%']
].map(([id,name,kind,tag,length,note,cover,pos])=>({id,name,kind,tag,length,note,cover,pos,film:true}));
const sizes = {"W0855":[941,1672],"W0998":[1125,552],"W1014":[1077,606],"W1272":[1672,941],"W1550":[941,1672],"W1610":[1024,1536],"W1748":[1672,940],"W1784":[941,1672],"W2187":[800,800],"W2497":[1254,1254],"W2499":[1254,1254],"W2513":[1254,1254]};
const images = [
 ['W2497','会议边说边记','商品主图','会议助手','把开会时的多人讨论和会后纪要放在同一画面，用语音速记、多种场景和一键应用三个图标介绍功能，底部单独保留年限与价格。'],
 ['W2513','解锁 PDF 编辑','商品主图','PDF 工具','用文件图标和转换方向呈现 PDF 与办公格式之间的关系。编辑能力是画面主标题，价格和优惠券放在底栏集中展示。'],
 ['W2499','告别熬夜做 PPT','商品主图','稻壳模板','用“熬夜做 PPT”点出用户困扰，搭配真实的模板选择界面，给出可直接使用的解决办法。'],
 ['W2187','双十一会员组合','商品主图','大促套装','让三年卡和联合会员权益占据上半区，下半区分开呈现平台补贴、赠品和到手价，便于快速核对优惠。'],
 ['W0998','海边电车站','横版投放图','年卡加赠','用车站广告牌放大两年卡价格，再把两年卡与加赠的月卡放进同一辆电车，让两张卡的关系更直观。'],
 ['W1014','冬日会员小铺','横版投放图','年卡加赠','把会员卡摆进雪地小铺，角色在柜台后展示卡面。左侧集中交代价格、加赠时长与活动时间。'],
 ['W1272','古代升职记','横版投放图','功能种草','用古代职场故事串起 AI PPT、公式、PDF 转换与语音速记，底部卷轴单独呈现会员组合和活动价格。'],
 ['W1748','办公与音乐','横版投放图','联合会员','用会员卡代表办公、耳机代表音乐。两件物品共用一个展示台，搭配同一行的品牌标志，强调联合权益。'],
 ['W1610','守护双十一福利','竖版投放图','大促活动','以骑士持剑守护会员卡为主画面，用盾牌集中展示可选的联合会员，底部保留补贴和到手价。'],
 ['W1550','海岛听歌计划','竖版投放图','音乐联名','用耳机与海边吊床表现听歌场景，把超级会员年限和赠送的音乐年卡放在上方，先讲清组合再给出价格。'],
 ['W1784','会员扭蛋机','竖版投放图','音乐联名','将两张会员卡放进同一台扭蛋机，让观众先看清联合权益。到手价集中在机器底座，与上方卡面分层。'],
 ['W0855','复古电脑桌面','竖版投放图','大促活动','把会员卡、联合会员选项和活动价格拆成不同的桌面窗口。复古界面呼应办公软件，也让不同层级的信息各有位置。']
].map(([id,name,kind,tag,note])=>({id,name,kind,tag,note,cover:'images/'+id+'.webp',film:false}));
const $=s=>document.querySelector(s);
const viewer=$('#viewer'),media=$('#media');
let current=[],index=0,touchStart=null;
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
function gallery(items,key,unit) {
 const filters=$('#'+key+'Filters'),grid=$('#'+key+'Grid'),count=$('#'+key+'Count');
 const kinds=['全部',...new Set(items.map(it=>it.kind))];
 function render(kind) {
  const visible=items.filter(it=>kind==='全部'||it.kind===kind);
  for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===kind));
  count.textContent=visible.length+' '+unit;
  grid.replaceChildren();
  visible.forEach((item,i)=>{
   const b=document.createElement('button');
   b.type='button';b.className='card'+(item.kind==='横版投放图'?' wide':'');
   b.setAttribute('aria-label',(item.film?'播放':'放大查看')+item.name);
   const [width,height]=item.film?[720,1280]:sizes[item.id];
   const poster='<img width="'+width+'" height="'+height+'" loading="'+(item.film&&i<4?'eager':'lazy')+'" decoding="async" src="'+item.cover+'" alt="" style="object-position:'+(item.pos||'center')+'">';
   const overlay=item.film?'<span class="play">'+icon('play')+'</span><span class="duration">'+item.length+'</span>':'<span class="expand">'+icon('zoom')+'</span>';
   b.innerHTML='<span class="thumb">'+poster+overlay+'</span><span class="card-title">'+item.name+'</span><span class="meta">'+item.kind+'<i></i>'+item.tag+'</span>';
   b.addEventListener('click',()=>show(visible,i));
   grid.append(b);
  });
 }
 kinds.forEach(kind=>{
  const b=document.createElement('button');b.type='button';b.textContent=kind;
  b.addEventListener('click',()=>{render(kind);$('#notice').textContent=kind+'，共 '+count.textContent});
  filters.append(b)
 });
 render('全部');
}
gallery(films,'film','支');gallery(images,'image','张');
function stop(){
 const v=media.querySelector('video');
 if(v){v.pause();v.removeAttribute('src');v.load()}
 media.replaceChildren()
}
function show(list,n){
 stop();current=list;index=(n+list.length)%list.length;
 const item=current[index],unit=item.film?'支':'张';
 viewer.classList.toggle('still',!item.film);
 $('#viewType').textContent=[item.kind,item.tag,item.length].filter(Boolean).join('  ·  ');
 $('#viewTitle').textContent=item.name;$('#viewNote').textContent=item.note;
 $('#position').textContent=(index+1)+' / '+list.length;
 $('#prev').textContent='上一'+unit;$('#next').textContent='下一'+unit;
 $('#prev').hidden=$('#next').hidden=list.length<2;
 if(item.film){
  const v=document.createElement('video');v.controls=true;v.playsInline=true;v.poster=item.id+'.jpg';
  v.setAttribute('aria-label',item.name);v.src=item.id+'.mp4';media.append(v);
  v.addEventListener('ended',()=>{if(viewer.open&&index<current.length-1&&v.isConnected)show(current,index+1)});
  v.addEventListener('error',()=>{if(!v.isConnected||!v.hasAttribute('src'))return;const a=document.createElement('a');a.href=v.src;a.textContent='单独打开视频';a.className='fallback';a.target='_blank';a.rel='noopener';media.append(a)});
 }else{
  const img=new Image();[img.width,img.height]=sizes[item.id];img.alt=item.name+'，'+item.kind;img.src=item.cover;media.append(img)
 }
 if(!viewer.open)viewer.showModal();
 viewer.scrollTop=0;
 const active=media.querySelector('video');if(active)active.play().catch(()=>{});
}
document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>show(films,films.findIndex(x=>x.id===Number(b.dataset.pick)))));
$('#start').onclick=()=>show(films,0);
$('#next').onclick=()=>show(current,index+1);
$('#prev').onclick=()=>show(current,index-1);
$('.close').onclick=()=>viewer.close();
viewer.addEventListener('close',stop);
viewer.addEventListener('click',e=>{if(e.target!==viewer)return;let r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()});
viewer.addEventListener('keydown',e=>{
 if(e.target.tagName==='VIDEO')return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current,index+(e.key==='ArrowLeft'?-1:1))}
});
media.addEventListener('touchstart',e=>{touchStart=e.touches.length===1&&viewer.classList.contains('still')?e.touches[0]:null},{passive:true});
media.addEventListener('touchend',e=>{if(!touchStart)return;let x=e.changedTouches[0].clientX-touchStart.clientX,y=e.changedTouches[0].clientY-touchStart.clientY;touchStart=null;if(Math.abs(x)>52&&Math.abs(x)>Math.abs(y)*1.4)show(current,index+(x<0?1:-1))},{passive:true});
const nav=[...document.querySelectorAll('.menu a')];
function mark(){
 const sec=nav.findLast(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.32);
 nav.forEach(a=>{a.classList.toggle('active',a===sec);if(a===sec)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
window.addEventListener('scroll',mark,{passive:true});mark();
if(location.hash==='#work')$('#films').scrollIntoView();
