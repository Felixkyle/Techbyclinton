(function(){
var $=function(i){return document.getElementById(i)},S=window.SHOP,BR={},slug=function(t){return t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")};
BRANDS.forEach(function(b){BR[b.key]=b});
var P=PRODUCTS.map(function(r){var im=r[7];return{id:slug(r[0]),n:r[0],b:r[1],k:r[2],c:r[3],p:r[4],s:r[5],sp:r[6].split("|"),im:!im?[]:(typeof im=="string"?[im]:im),cat:r[2]=="lap"?"Laptops":r[2]=="tab"?"Tablets":"Phones"}});
var money=function(n){return "₦"+n.toLocaleString("en-NG")};
/* ---- drawings (used until you add real photos) ---- */
function L(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#0b0b18" stroke="#9a9aa6" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.45+'" fill="#2a2a4a"/>'}
function cam(s){var m={
 ip:'<rect x="10" y="10" width="58" height="58" rx="15" fill="rgba(255,255,255,.2)" stroke="rgba(0,0,0,.15)"/>'+L(27,27,10)+L(27,51,10)+L(51,39,10)+'<circle cx="53" cy="21" r="3.5" fill="#f5e9b8"/><circle cx="53" cy="57" r="3.5" fill="#0b0b18"/>',
 ip2:'<rect x="10" y="10" width="48" height="48" rx="14" fill="rgba(255,255,255,.2)" stroke="rgba(0,0,0,.15)"/>'+L(25,25,9)+L(43,43,9)+'<circle cx="43" cy="21" r="3.5" fill="#f5e9b8"/>',
 sg:L(26,30,8)+L(26,56,8)+L(26,82,8),
 px:'<rect x="0" y="40" width="120" height="30" fill="#0b0b18" opacity=".85"/>'+L(34,55,9)+L(58,55,9),
 rm:'<rect x="12" y="12" width="46" height="46" rx="9" fill="#0b0b18" opacity=".8"/>'+L(27,27,9)+'<circle cx="46" cy="46" r="6" fill="#2a2a4a"/>',
 tc:'<circle cx="60" cy="48" r="26" fill="#0b0b18" opacity=".85"/><circle cx="60" cy="48" r="15" fill="#2a2a4a"/><circle cx="60" cy="48" r="8" fill="#0b0b18"/>',
 ix:'<rect x="14" y="14" width="40" height="52" rx="12" fill="#0b0b18" opacity=".8"/>'+L(34,32,9)+L(34,54,9)};return m[s]||m.ip}
var APL='<g transform="translate(45 128) scale(1.25)" fill="#fff" opacity=".85"><defs><mask id="bite"><rect width="24" height="24" fill="#fff"/><circle cx="21" cy="11" r="4"/></mask></defs><g mask="url(#bite)"><circle cx="8.5" cy="14" r="6.5"/><circle cx="15.5" cy="14" r="6.5"/><path d="M12 8C11.4 4.6 13 2.4 16 1.8c.4 2.8-1.2 5.2-4 6.2z"/></g></g>';
function phone(s,c){return '<svg viewBox="0 0 120 240" aria-hidden="true"><rect x="2" y="2" width="116" height="236" rx="20" fill="'+c+'"/><rect x="2" y="2" width="116" height="236" rx="20" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>'+cam(s)+(s.indexOf("ip")==0?APL:"")+'<clipPath id="pc"><rect x="2" y="2" width="116" height="236" rx="20"/></clipPath><polygon clip-path="url(#pc)" points="60,2 118,2 118,110 2,238 2,200" fill="#fff" opacity=".1"/></svg>'}
function drawn(p){return p.k=="lap"?'<svg viewBox="0 0 260 170" aria-hidden="true"><rect x="40" y="10" width="180" height="116" rx="10" fill="#1a1a2e"/><rect x="48" y="18" width="164" height="100" rx="4" fill="'+p.c+'"/><path d="M14 132h232l-14 22H28z" fill="#c9ccd9"/><rect x="104" y="136" width="52" height="6" rx="3" fill="#9a9db3"/></svg>':p.k=="tab"?'<svg viewBox="0 0 220 160" aria-hidden="true"><rect x="8" y="8" width="204" height="144" rx="16" fill="#c9ccd9"/><rect x="18" y="18" width="184" height="124" rx="6" fill="'+p.c+'"/><circle cx="110" cy="13" r="2" fill="#6b6e86"/></svg>':phone(p.k,p.c)}
function art(p,i){return p.im.length?'<img src="images/'+p.im[i||0]+'" alt="'+p.n+'">':drawn(p)}
/* ---- state + layout ---- */
var st={sort:"featured",q:""},CATS=["Phones","Laptops","Tablets"];
function inB(k){return P.filter(function(p){return p.b==k})}
function inC(k,c){return inB(k).filter(function(p){return c=="All"||p.cat==c})}
function nav(v,k,c){
 var br=BRANDS.map(function(b){var on=k==b.key,s="";
  if(on)s=CATS.filter(function(x){return inC(k,x).length}).map(function(x){return '<a class="sub'+(c==x?" on":"")+'" href="#'+k+'/'+x.toLowerCase()+'">'+x+'<span>'+inC(k,x).length+'</span></a>'}).join("");
  return '<a href="#'+b.key+'" class="'+(on&&!c?"on":"")+'">'+b.label+'<span>'+inB(b.key).length+'</span></a>'+s}).join("");
 $("rail").innerHTML='<a class="logo" href="#all" aria-label="'+S.name+' home"><img src="images/logo.png" alt="'+S.name+'"></a><div class="bsn"><a class="'+(v=="buy"?"on":"")+'" href="#buy">Buy</a><a class="'+(v=="sell"?"on":"")+'" href="#sell">Sell</a><a class="'+(v=="swap"?"on":"")+'" href="#swap">Swap</a></div><small>Brands</small><nav>'+br+'</nav><div class="foot"><a class="sell'+(v=="merchants"?" on":"")+'" href="#merchants">Become a vendor <span class="soon">Coming soon</span></a><a class="btn" href="https://wa.me/'+S.whatsapp+'" target="_blank" rel="noopener">Chat on WhatsApp</a></div>';
 $("mtop").innerHTML='<a class="logo" href="#all"><img src="images/logo.png" alt="'+S.name+'"></a><div class="mchips"><a href="#all" class="'+(v=="home"?"on":"")+'">Home</a>'+BRANDS.map(function(b){return '<a href="#'+b.key+'" class="'+(k==b.key?"on":"")+'">'+b.label+'</a>'}).join("")+'<a href="#buy" class="'+(v=="buy"?"on":"")+'">Buy</a><a href="#sell" class="'+(v=="sell"?"on":"")+'">Sell</a><a href="#swap" class="'+(v=="swap"?"on":"")+'">Swap</a><a href="#merchants" class="'+(v=="merchants"?"on":"")+'">Sell with us</a></div>';
}
function cards(l){return l.length?l.map(function(p){return '<button type="button" class="card" data-open="'+p.id+'"><div class="pic"><span class="tag">'+p.s+'</span>'+art(p)+'</div><div class="m"><small>'+BR[p.b].label+' · '+p.cat+'</small><h3>'+p.n+'</h3><b>'+money(p.p)+'</b></div></button>'}).join(""):'<p class="empty">No devices match your search.</p>'}
function sorted(l){l=l.slice();if(st.sort=="low")l.sort(function(a,b){return a.p-b.p});if(st.sort=="high")l.sort(function(a,b){return b.p-a.p});return l}
function panel(k){
 var l=inB(k).slice().sort(function(a,b){return(a.cat=="Phones"?0:1)-(b.cat=="Phones"?0:1)}).slice(0,3);
 $("panel").innerHTML='<div class="pn">'+['a','b','c'].map(function(c,i){return l[i==1?0:i==0?1:2]?'<div class="pi '+c+'">'+art(l[i==1?0:i==0?1:2])+'</div>':''}).join("")+'</div><div class="pl"><b>'+BR[k].label+'</b><span>'+inB(k).length+' devices</span></div>';
}
function home(){
 return '<div class="home"><div><h1>Find your next device.</h1><p class="lead">Buy, sell or swap verified phones, laptops and tablets.</p><div class="bss"><a href="#buy"><b>Buy</b><span>Verified devices</span></a><a href="#sell"><b>Sell</b><span>Get an offer</span></a><a href="#swap"><b>Swap</b><span>Trade up</span></a></div><p class="lead" style="margin-top:18px">Or start with a brand.</p><div class="dir" id="dir">'+BRANDS.map(function(b){return '<a href="#'+b.key+'" data-b="'+b.key+'"><b>'+b.label+'</b><span>'+inB(b.key).length+' devices</span></a>'}).join("")+'</div><a class="note2" href="#merchants"><span class="soon">Coming soon</span> Sell your gadgets on TechByClinton</a></div><div class="panel" id="panel" aria-hidden="true"></div></div>';
}
function pick(k){
 var cs=CATS.filter(function(c){return inC(k,c).length});
 return '<a class="crumb" href="#all">All brands</a><div class="hd"><div><h1>'+BR[k].label+'</h1><p>'+BR[k].blurb+' Choose a category.</p></div><a class="btn line" href="#'+k+'/all">See all '+inB(k).length+' devices</a></div><div class="cats">'+cs.map(function(c){var l=inC(k,c);return '<a class="cat" href="#'+k+'/'+c.toLowerCase()+'"><div class="art">'+art(l[0])+'</div><div><h3>'+c+'</h3><span>'+l.length+' available</span></div></a>'}).join("")+'</div>';
}
function list(k,c){
 var cs=CATS.filter(function(x){return inC(k,x).length});
 return '<a class="crumb" href="#'+k+'">'+BR[k].label+'</a><div class="hd"><h1>'+(c=="All"?"All devices":c)+'</h1></div><div class="tools"><div class="chips"><a class="chip'+(c=="All"?" on":"")+'" href="#'+k+'/all">All</a>'+cs.map(function(x){return '<a class="chip'+(c==x?" on":"")+'" href="#'+k+'/'+x.toLowerCase()+'">'+x+'</a>'}).join("")+'</div><select class="sort" id="sort" aria-label="Sort"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div><div class="grid" id="grid"></div>';
}
function merchants(){
 return '<div class="mer"><div><span class="soon">Coming soon</span><h1>Sell your gadgets on TechByClinton</h1><p class="lead">We are opening the platform to verified merchants. Phone dealers, laptop sellers and gadget shops will be able to list products and reach more buyers. Join the waitlist and we will contact you first.</p></div><form id="mf"><h3 style="font-size:26px">Join the merchant waitlist</h3><input name="biz" placeholder="Business name" required><input name="contact" placeholder="Phone or email" required><textarea name="what" rows="3" placeholder="What do you sell?"></textarea><button class="btn" type="submit">Join the waitlist</button><p class="note" id="mn" role="status"></p></form></div>';
}

/* ---- Device Commerce additions: passport, BUY / SELL / SWAP ---- */
function did(p){var h=0,i;for(i=0;i<p.id.length;i++)h=(h*31+p.id.charCodeAt(i))%100000;return "TBC-"+("00000"+h).slice(-5)}
function store(p){var m=(p.n+" "+p.sp.join(" ")).match(/(\d+)\s?(GB|TB)/i);return m?m[1]+m[2].toUpperCase():"Not listed"}
function passport(p){
 var v=S.verified!==false,bat=(window.BATTERY||{})[p.id],ph=p.cat=="Phones",
 id=p.cat=="Laptops"?"Serial number checked":"IMEI / serial number checked",
 chk=[id,ph?"Not blacklisted or network-locked":"Activation and account lock checked","Screen and body inspected","Battery tested","All functions tested"],
 rows=[["Device ID",did(p)],["Model",p.n],["Storage",store(p)],["Condition",p.s],["Battery health",bat||"Tested at handover"],["Status",v?"Verified by TBC":"Awaiting verification"]];
 return '<section class="pass"><h4>Device Passport'+(v?'<span class="vf">Verified</span>':'')+'</h4><dl>'+rows.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join("")+'</dl><h5>Inspection checklist</h5><ul class="chk">'+chk.map(function(x){return '<li class="'+(v?"ok":"")+'">'+x+'</li>'}).join("")+'</ul><p class="vend">Sold by <b>'+(S.vendor||S.name)+'</b> · verified vendor on TBC</p></section>';
}
function flow(){
 var st=[["Agree","Customer and vendor agree the price"],["Pay","Customer pays; TBC holds the payment"],["Ship","Vendor hands the device to delivery"],["Deliver","Customer confirms the device"],["Support","TBC helps if anything is wrong"]];
 return '<ol class="flow">'+st.map(function(x,i){return '<li><i>'+(i+1)+'</i><b>'+x[0]+'</b><span>'+x[1]+'</span></li>'}).join("")+'</ol>';
}
function buyView(){return '<div class="hd"><div><h1>Buy a device</h1><p>Every device comes with a Device Passport.</p></div></div><div class="grid">'+cards(sorted(P))+'</div>'+'<h3 class="fh">How a purchase works</h3>'+flow()}
function opts(a){return a.map(function(x){return '<option>'+x+'</option>'}).join("")}
var CON=["Like new","Good","Fair","Cracked or faulty"];
function sellView(){
 return '<div class="mer"><div><span class="soon">SELL</span><h1>Sell your device</h1><p class="lead">Tell us about your phone, laptop or tablet. We verify it, make you an offer, and pay you once the device is confirmed.</p>'+flow()+'</div><form id="sf"><h3 style="font-size:26px">Get an offer</h3><select name="brand" required><option value="">Brand</option>'+opts(BRANDS.map(function(b){return b.label}))+'</select><input name="model" placeholder="Model, e.g. iPhone 13" required><input name="storage" placeholder="Storage, e.g. 128GB"><select name="cond" required><option value="">Condition</option>'+opts(CON)+'</select><input name="who" placeholder="Your name and phone number" required><button class="btn" type="submit">Send on WhatsApp</button><p class="note">We never ask for your passcode. Your IMEI is checked during verification.</p></form></div>';
}
function swapView(){
 var o=P.map(function(p){return '<option>'+p.n+' ('+money(p.p)+')</option>'}).join("");
 return '<div class="mer"><div><span class="soon">SWAP</span><h1>Swap your device</h1><p class="lead">Trade your current device for another one. We value yours, you choose what you want, and you pay or receive the difference.</p>'+flow()+'</div><form id="wf"><h3 style="font-size:26px">Start a swap</h3><input name="mine" placeholder="Your device, e.g. iPhone 12 128GB" required><select name="cond" required><option value="">Condition of your device</option>'+opts(CON)+'</select><select name="want" required><option value="">Device you want</option>'+o+'</select><input name="who" placeholder="Your name and phone number" required><button class="btn" type="submit">Send on WhatsApp</button><p class="note">We reply with a valuation and the difference to pay.</p></form></div>';
}
function wa(t){window.open("https://wa.me/"+S.whatsapp+"?text="+encodeURIComponent(t),"_blank","noopener")}
function fd(f){var o={};[].forEach.call(f.elements,function(e){if(e.name)o[e.name]=e.value});return o}
var cur={v:"home",k:"",c:""};
function render(){
 var h=location.hash.slice(1),a=h.split("/"),k=BR[a[0]]?a[0]:"",c=a[1]=="all"?"All":(CATS.filter(function(x){return x.toLowerCase()==a[1]})[0]||"");
 var v=/^(merchants|buy|sell|swap)$/.test(h)?h:k?(c?"list":"pick"):"home";cur={v:v,k:k,c:c};
 nav(v=="list"||v=="pick"?"brand":v,k,c);var el=$("view");
 if(st.q){results();return}
 if(v=="buy")el.innerHTML=buyView();
 else if(v=="sell"){el.innerHTML=sellView();$("sf").onsubmit=function(e){e.preventDefault();var d=fd(e.target);wa("Hello "+S.name+", I want to SELL my device.\nBrand: "+d.brand+"\nModel: "+d.model+"\nStorage: "+d.storage+"\nCondition: "+d.cond+"\nName/phone: "+d.who)}}
 else if(v=="swap"){el.innerHTML=swapView();$("wf").onsubmit=function(e){e.preventDefault();var d=fd(e.target);wa("Hello "+S.name+", I want to SWAP.\nMy device: "+d.mine+" ("+d.cond+")\nI want: "+d.want+"\nName/phone: "+d.who)}}
 else if(v=="merchants"){el.innerHTML=merchants();$("mf").onsubmit=function(e){e.preventDefault();var f=e.target;location.href="mailto:"+S.email+"?subject="+encodeURIComponent("Merchant waitlist: "+f.biz.value)+"&body="+encodeURIComponent("Business: "+f.biz.value+"\nContact: "+f.contact.value+"\nSells: "+f.what.value);$("mn").textContent="Thank you. Your email app will open so you can send your details."}}
 else if(v=="home"){el.innerHTML=home();panel("iphone");var d=$("dir");d.onmouseover=d.onfocusin=function(e){var t=e.target.closest("[data-b]");if(t)panel(t.getAttribute("data-b"))}}
 else if(v=="pick")el.innerHTML=pick(k);
 else{el.innerHTML=list(k,c);$("sort").value=st.sort;$("grid").innerHTML=cards(sorted(inC(k,c)))}
 window.scrollTo(0,0);
}
function results(){
 var l=P.filter(function(p){return(p.n+" "+BR[p.b].label+" "+p.cat).toLowerCase().indexOf(st.q)>-1});
 $("view").innerHTML='<div class="hd"><h1>Results</h1><p>'+l.length+' device'+(l.length==1?"":"s")+' for "'+st.q.replace(/</g,"")+'"</p></div><div class="grid">'+cards(l)+'</div>';
}
/* ---- device panel ---- */
function open(id){
 var p=P.filter(function(x){return x.id==id})[0];if(!p)return;
 var msg=encodeURIComponent("Hello "+S.name+", I want to order the "+p.n+" ("+money(p.p)+").");
 $("drawer").innerHTML='<button class="x" id="close">Close</button><div class="big" id="big">'+art(p)+'</div>'+(p.im.length>1?'<div class="thumbs">'+p.im.map(function(m,i){return '<button type="button" data-th="'+i+'" aria-pressed="'+(i==0)+'" aria-label="Photo '+(i+1)+'"><img src="images/'+m+'" alt=""></button>'}).join("")+'</div>':'')+'<small style="color:var(--muted)">'+BR[p.b].label+' · '+p.s+'</small><h2>'+p.n+'</h2><div class="pr">'+money(p.p)+'</div><ul>'+p.sp.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>'+passport(p)+'<a class="btn" href="https://wa.me/'+S.whatsapp+'?text='+msg+'" target="_blank" rel="noopener">Order on WhatsApp</a><a class="btn line" href="https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent("Hello, I have a question about the "+p.n)+'" target="_blank" rel="noopener">Ask a question</a>';
 document.body.classList.add("open");$("close").focus();
 [].forEach.call($("drawer").querySelectorAll("[data-th]"),function(b){b.onclick=function(){$("big").innerHTML=art(p,+b.getAttribute("data-th"));[].forEach.call($("drawer").querySelectorAll("[data-th]"),function(o){o.setAttribute("aria-pressed",o==b)})}});
}
function shut(){document.body.classList.remove("open")}
document.addEventListener("click",function(e){
 var t=e.target.closest?e.target.closest("[data-open],#close,#veil"):null;if(!t)return;
 if(t.hasAttribute("data-open"))open(t.getAttribute("data-open"));else shut();
});
document.addEventListener("keydown",function(e){if(e.key=="Escape")shut()});
document.addEventListener("change",function(e){if(e.target.id=="sort"){st.sort=e.target.value;$("grid").innerHTML=cards(sorted(inC(cur.k,cur.c)))}});
$("q").addEventListener("input",function(e){st.q=e.target.value.trim().toLowerCase();render()});
window.addEventListener("hashchange",function(){if(st.q){st.q="";$("q").value=""}render()});render();
})();
