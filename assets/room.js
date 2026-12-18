/* Draws the room behind the headline in true one-point perspective, from the size of the wall on this screen. */
(function(){
var hero=document.querySelector('.hero'),svg=hero&&hero.querySelector('svg');if(!svg)return;
var wall=hero.querySelector('.wall'),slot=hero.querySelector('.door'),kind=slot?(slot.dataset.k||'balcony'):'';
function draw(){
 var H=hero.getBoundingClientRect(),w=wall.getBoundingClientRect(),d=slot?slot.getBoundingClientRect():null,W=H.width,HT=H.height;
 var L=w.left-H.left,T=w.top-H.top,R=L+w.width,B=T+w.height,small=W<641,vx=W/2,vy=T+(B-T)*.48,Z=1000,N=small?330:290;
 function p(x,y,z){var k=Z/z;return [(vx+(x-vx)*k).toFixed(1),(vy+(y-vy)*k).toFixed(1)]}
 function poly(a,f,c){return '<path d="M'+a.map(function(q){return q.join(' ')}).join('L')+'Z"'+(f?' fill="'+f+'"':'')+(c||'')+'/>'}
 function line(a,b){return '<path d="M'+a.join(' ')+'L'+b.join(' ')+'"/>'}
 function rect(x,y,w,h,f,c){return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+f+'"'+(c||'')+'/>'}
 function grad(id,x2,y2,s){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+x2+'" y2="'+y2+'">'+s.map(function(q){return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'" stop-opacity="'+(q[2]==null?1:q[2])+'"/>'}).join('')+'</linearGradient>'}
 var k='#14110A',defs=grad('gw',1,.25,[[0,'#CFA52E'],[.55,'#D9B23A'],[1,'#E2BF55']])+grad('gl',1,0,[[0,'#A37F22'],[1,'#C0982C']])+grad('gr',1,0,[[0,'#D3AC3B'],[1,'#B08A26']])+grad('gc',0,1,[[0,'#FBF1DB'],[1,'#E3CFA6']])+grad('gs',0,1,[[0,k,.26],[1,k,0]])+grad('gf',0,1,[[0,k,.34],[.12,k,.12],[.3,k,0],[1,k,0]])+grad('gy',0,1,[[0,'#F6D99F'],[.6,'#FFF4DC']])+grad('gp',0,1,[[0,'#FFF1CF',.62],[1,'#FFF1CF',.12]])+grad('gg',1,1,[[0,'#FFFDF5',.85],[.45,'#FFF1CF',.45],[.5,'#FFFDF5',.9],[1,'#FFF1CF',.5]]);
 var paint='',fl='',i,x,z;
 paint+=poly([p(L,T,Z),p(L,T,N),p(L,B,N),p(L,B,Z)],'url(#gl)')+poly([p(R,T,Z),p(R,T,N),p(R,B,N),p(R,B,Z)],'url(#gr)')+poly([p(L,T,Z),p(R,T,Z),p(R,T,N),p(L,T,N)],'url(#gc)');
 var n=small?9:17,bw=(R-L)/n,tone=['#8F602A','#7F5221','#9B6A33','#875922','#7A4D1C'];
 for(i=0;i<n;i++){x=L+i*bw;paint+=poly([p(x,B,Z),p(x+bw,B,Z),p(x+bw,B,N),p(x,B,N)],tone[(i*3)%5]);fl+=line(p(x,B,Z),p(x,B,N));z=[820,610,900,520,700,450,770][i%7];fl+=line(p(x,B,z),p(x+bw,B,z))}
 fl+=line(p(R,B,Z),p(R,B,N));
 paint+=poly([p(L,B,Z),p(R,B,Z),p(R,B,N),p(L,B,N)],'url(#gf)');
 var a=d?d.left-H.left:R,b=d?d.right-H.left:R,c=d?d.top-H.top:B,g=d?d.height:0,dw=b-a,bal=kind==='balcony';
 if(bal)paint+=poly([p(a,B,Z),p(b,B,Z),p(b-dw*.5,B,N+90),p(a-dw*1.05,B,N+90)],'url(#gp)');
 var sk=small?8:14,wp=rect(L,T,R-L,B-T,'url(#gw)')+rect(L,T,R-L,Math.min(46,(B-T)*.13),'url(#gs)');
 wp+=rect(L,B-sk,(bal?a:R)-L,sk,'#F7EBD2')+(bal?rect(b,B-sk,R-b,sk,'#F7EBD2'):'');
 var post='',o='',oi='',cas='',lv='',li='',thin='',q;
 if(bal){
  o+=rect(a,c,dw,g,'url(#gy)');var hy=c+g*.34,hw=dw*.46,cols=['#B9744A','#8F5230','#C58A5B'];
  for(i=-1;i<3;i++){var hx=a+i*hw+dw*.06,top=hy+[14,0,18,6][i+1]*g/330,u=hw/10;
   o+=rect(hx,top,hw,g,cols[(i+3)%3])+rect(hx-u*.3,top-u*.2,hw+u*.6,u*.9,'#4A2A15')+rect(hx,top+u*.7,hw,u*.35,'#6B4026');
   for(var t=0;t<7;t++)o+=rect(hx+u*(.5+t*1.4),top+u*.7,u*.5,u*.8,'#4A2A15');
   for(var r=0;r<3;r++)for(var m=0;m<2;m++){var wx=hx+u*(1.5+m*4.2),wy=top+g*(.08+r*.165),on=(i+r+m)%4===0;
    o+=rect(wx-u*.3,wy-u*.5,u*3.2,u*.5,'#E0BE92')+rect(wx,wy,u*2.6,g*.095,on?'#FFE9B0':'#33251A')+rect(wx-u*.2,wy+g*.095,u*3,u*.35,'#E0BE92')+rect(wx+u*1.2,wy,u*.2,g*.095,'#6B4026')}}
  o+=rect(a,c+g*.93,dw,g*.07,'#D9C9A3')+rect(a,c+g*.93,dw,g*.018,'#A8946A');
  var ry=c+g*.6,bars=small?9:15;oi+=line([a,ry],[b,ry])+line([a,ry+g*.03],[b,ry+g*.03])+line([a,c+g*.92],[b,c+g*.92]);
  for(i=1;i<bars;i++)thin+=line([a+i*dw/bars,ry+g*.03],[a+i*dw/bars,c+g*.92]);
  var cs=small?5:9;cas='<path fill="#F7EBD2" d="M'+(a-cs)+' '+B+'V'+(c-cs)+'H'+(b+cs)+'V'+B+'H'+b+'V'+c+'H'+a+'V'+B+'Z"/>';
  [[a,-1],[b,1]].forEach(function(s){var h=s[0],op=s[1]<0&&W>860?.36:.17,e=h+s[1]*dw*op,zf=Z-dw*(op>.2?.3:.42),sh=s[1]<0?'#E6D3AC':'#F7EBD2';
   function m(u,v){return p(h+(e-h)*u,c+(B-c)*v,Z+(zf-Z)*u)}
   lv+=poly([m(0,0),m(1,0),m(1,1),m(0,1)],sh);li+=poly([m(0,0),m(1,0),m(1,1),m(0,1)]);
   for(var r=0;r<3;r++){var y0=.05+r*.235;q=[m(.14,y0),m(.86,y0),m(.86,y0+.2),m(.14,y0+.2)];lv+=poly(q,'#E9C98F')+poly(q,'url(#gg)');thin+=poly(q)}
   q=[m(.14,.79),m(.86,.79),m(.86,.95),m(.14,.95)];thin+=poly(q)});
 }
 if(kind==='studs'){ /* a wall part-way through: framing and insulation behind the finished board */
  var y1=small?c:T,y2=B,ww=R-a,ns=small?4:6,sw=small?7:13,st=ww/ns;
  o+=rect(a,y1,ww,y2-y1,'#E3D3B0');
  for(i=0;i<ns;i++){var bx=a+i*st+sw,iw=st-sw,ny=y1+(y2-y1)*(i%2?.42:.56);if(!small){o+=rect(bx,ny,iw,sw,'#B98548');thin+=line([bx,ny],[bx+iw,ny])+line([bx,ny+sw],[bx+iw,ny+sw])}}
  for(i=0;i<=ns;i++){var sx=Math.min(a+i*st,R-sw);o+=rect(sx,y1,sw,y2-y1,'#C08C4E')+rect(sx,y1,sw*.3,y2-y1,'#9A6C36');oi+=line([sx,y1],[sx,y2])+line([sx+sw,y1],[sx+sw,y2])}
  if(!small){var X=a+st*2.6,bh2=(y2-y1)*.62,q=[[X,y2-sw],[X+st*2.5,y2-sw],[X+st*2.5+12,y2-sw-bh2],[X+12,y2-sw-bh2]];post=poly(q.map(function(m){return [m[0]+9,m[1]-4]}),'#14110A',' opacity=".22"')+poly(q,'#F7EBD2',' stroke="#14110A" stroke-width="1.1"')}
  o+=rect(a,y2-sw,ww,sw,'#A97840')+(small?rect(a,y1-5,ww,5,'#FBF3E1'):rect(a-8,y1,8,y2-y1,'#FBF3E1')+rect(a,y1,ww,46,'url(#gs)'));oi+=line([a,y2-sw],[R,y2-sw])+(small?line([a,y1-5],[R,y1-5])+line([a,y1],[R,y1]):line([a-8,y1],[a-8,y2]));
 }
 /* beams run from the back wall towards you */
 var fr=small?[.14,.5,.86]:[.08,.29,.5,.71,.92],bwid=(R-L)*(small?.062:.034),bh=Math.min(small?15:24,(vy-T)*.1),bp='',bl='';
 fr.map(function(f,i){return [f,i]}).sort(function(m,n){return Math.abs(n[0]-.5)-Math.abs(m[0]-.5)}).forEach(function(q){
  var x1=L+q[0]*(R-L)-bwid/2,x2=x1+bwid,Y=T+bh,bot=[p(x1,Y,Z),p(x2,Y,Z),p(x2,Y,N),p(x1,Y,N)],sx=q[0]<.49?x2:q[0]>.51?x1:null,side=sx==null?null:[p(sx,T,Z),p(sx,Y,Z),p(sx,Y,N),p(sx,T,N)];
  bp+=(side?poly(side,'#8A5A28'):'')+poly(bot,'#5E3B17');bl+='<g class="bm" style="--i:'+q[1]+'">'+(side?poly(side):'')+poly(bot)+'</g>'});
 var edges=line(p(L,T,Z),p(L,T,N))+line(p(R,T,Z),p(R,T,N))+line(p(L,B,Z),p(L,B,N))+line(p(R,B,Z),p(R,B,N))+'<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'"/>';
 var s=' fill="none" stroke="'+k+'" stroke-linejoin="round" stroke-width="',org=' style="transform-origin:'+vx+'px '+vy+'px"';
 svg.setAttribute('viewBox','0 0 '+W+' '+HT);
 svg.innerHTML='<defs>'+defs+'<clipPath id="o"><rect x="'+a+'" y="'+c+'" width="'+Math.max(0,dw)+'" height="'+g+'"/></clipPath></defs><rect width="'+W+'" height="'+HT+'" fill="#F2E2C3"/><g class="paint">'+paint+wp+'</g>'
 +'<g class="fl"'+org+s+'1" stroke-opacity=".42">'+fl+'</g><g class="fl"'+org+s+'1.2">'+edges+'</g>'
 +'<g class="paint">'+(bal?'<g clip-path="url(#o)">'+o+'</g>'+cas+lv:o)+'</g><g class="dr">'+(d?'<g'+s+'1.1">'+oi+li+(bal?'<path d="M'+a+' '+B+'V'+c+'H'+b+'V'+B+'"/>':'')+'</g><g'+s+'.9">'+thin+'</g>':'')+'</g>'
 +'<g class="paint">'+post+bp+'</g><g'+s+'1" stroke-opacity=".7">'+bl+'</g>';
}
draw();addEventListener('resize',draw);if(document.fonts)document.fonts.ready.then(draw);
var de=document.documentElement;if(de.classList.contains('intro')){
 de.classList.add('build');var end=function(){de.classList.remove('intro','build');off()},t=setTimeout(end,3150),ev=['pointerdown','keydown','wheel','touchmove'];
 function off(){clearTimeout(t);ev.forEach(function(n){removeEventListener(n,end)})}ev.forEach(function(n){addEventListener(n,end,{passive:true})});}
})();
