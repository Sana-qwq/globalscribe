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
const sizes = {"W2218": [494, 496], "W1324": [598, 344], "W1325": [1671, 941], "W1650": [1671, 941], "W2470": [602, 300], "W2506": [1254, 1254], "W2438": [1792, 878], "W2114": [941, 1672], "W2103": [941, 1671], "W2163": [1254, 1254], "W2150": [1254, 1254], "W0882": [1672, 941]};
const images = [
 ["W2218", "云端飞车", "商品主图", "限时九折", "把九折优惠放在飞车上方，用紧挨标题的横幅说明加赠一个月。右侧礼盒提示还有其他赠品。"],
 ["W2506", "告别熬夜做 PPT", "商品主图", "模板推荐", "从赶工做 PPT 的场景切入，让模板选择界面和一键应用功能同屏出现。底部并列展示四年卡价格与可叠加的优惠券。"],
 ["W2163", "超级会员三年卡", "商品主图", "双十一", "左侧列出常用办公功能，右侧展示三年卡和可选赠品。底栏用大号数字突出到手价，旁边列出平台补贴与京东 E 卡。"],
 ["W2150", "大会员一年卡", "商品主图", "双十一", "沿用双十一系列的价格栏，用紫色卡面区分大会员与超级会员。主标题直接写明年限，卡片下方展示附赠的京东 E 卡。"],
 ["W1324", "云端过山车 · 轨道版", "横版投放图", "两年卡加赠", "左侧依次呈现两年卡价格、加赠时长和活动日期。把九折标识放在轨道正中，和两张会员卡放在一起。"],
 ["W1325", "云端过山车 · 价格版", "横版投放图", "两年卡加赠", "将九折标识移到价格与加赠信息下方，活动日期移至右上角。左侧集中展示优惠，右侧留给两张会员卡。"],
 ["W0882", "阳光会员小铺", "横版投放图", "两年卡加赠", "用小铺柜台展示两年卡，品牌角色站在卡片旁。左侧突出 218 元，再依次列出加赠时长、折扣和活动时间。"],
 ["W1650", "双十一惊喜礼盒", "横版投放图", "联合会员", "三年卡放在礼盒中央，可选的联合会员卡向两侧展开，呼应上方“囤会员，送惊喜好礼”的主题。"],
 ["W2470", "金秋会员礼遇", "横版投放图", "联合会员", "用“买三年会员，送一年联合会员”说明活动规则，左下方列出可选品牌，右侧用打开的礼盒展示会员卡组合。"],
 ["W2438", "格式转换全能专家", "横版投放图", "功能展示", "让 PDF、文档、表格和演示文件图标围绕 WPS 标识排列，直观展示多种格式互转的功能。"],
 ["W2114", "会员购物车 · 紫色版", "竖版投放图", "年卡加赠", "用紫色放射线将视线引向购物车。两张卡片一高一低，分别标出一年卡和加赠的三个月，车身展示平台补贴。"],
 ["W2103", "会员购物车 · 黄色版", "竖版投放图", "年卡加赠", "将购物车放在明黄色的货架之间，用深紫色的卡面突出年限。年卡、赠卡与平台补贴保持在同一视线范围内。"]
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
  grid.dataset.kind=kind;
  const group=document.createElement('div');group.className='paired';
  const mixed=key==='image' && kind==='全部';
  visible.forEach((item,i)=>{
   const b=document.createElement('button');
   b.type='button';b.className='card'+(item.kind==='横版投放图'?' wide':item.kind==='竖版投放图'?' tall':'');
   b.setAttribute('aria-label',(item.film?'播放':'放大查看')+item.name);
   const [width,height]=item.film?[720,1280]:sizes[item.id];
   const poster='<img width="'+width+'" height="'+height+'" loading="'+(item.film&&i<4?'eager':'lazy')+'" decoding="async" src="'+item.cover+'" alt="" style="object-position:'+(item.pos||'center')+'">';
   const overlay=item.film?'<span class="play">'+icon('play')+'</span><span class="duration">'+item.length+'</span>':'<span class="expand">'+icon('zoom')+'</span>';
   b.innerHTML='<span class="thumb">'+poster+overlay+'</span><span class="card-title">'+item.name+'</span><span class="meta">'+item.kind+'<i></i>'+item.tag+'</span>';
   b.addEventListener('click',()=>show(visible,i));
   if(mixed && i>=visible.length-4){
    if(!group.isConnected)grid.append(group);
    group.append(b);
   }else grid.append(b);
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

const toolBox=$('#toolbox'),frame=$('#toolframe');
document.querySelectorAll('[data-tool]').forEach(link=>link.addEventListener('click',ev=>{
 if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||typeof toolBox.showModal!=='function')return;
 ev.preventDefault();
 if(!frame.hasAttribute('src'))frame.src=link.href;
 toolBox.showModal();
}));
$('#backToWorks').onclick=()=>toolBox.close();
toolBox.addEventListener('click',e=>{if(e.target===toolBox)toolBox.close()});

toolBox.addEventListener('close',()=>frame.contentWindow?.postMessage('folio-close',location.origin));
