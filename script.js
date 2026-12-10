(()=>{
const C=window.VV,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rs=n=>"Rs. "+n.toLocaleString("en-US"),usd=n=>"$"+(n/C.usdRate).toFixed(2);
$$("[data-pkr]").forEach(e=>{const n=+e.dataset.pkr;e.textContent=rs(n)+" | "+usd(n)});
const form=$("#form"),service=$("#service"),duration=$("#duration"),qty=$("#qty"),msg=$("#msg");
const single={"10 Seconds":200,"30 Seconds":400,"1 Minute":800},pack={"10 Seconds":150,"30 Seconds":350,"1 Minute":750},film={"10 Minutes":15000,"20 Minutes":30000};
const kind=()=>service.value==="Logo Animation"?"logo":service.value==="AI Film Production"?"film":"video";
let last;
function fields(){
  const k=kind();
  if(k!==last){last=k;duration.innerHTML='<option value="">Select Duration</option>'+Object.keys(k==="film"?film:single).map(d=>`<option>${d}</option>`).join("")}
  const person=k!=="logo"&&["Female","Male"].includes($("#ctype").value);
  const on={video:k==="video",film:k==="film",person,voice:k!=="logo"&&$("#voice").value!=="No Voice"};
  $$("[data-for]").forEach(e=>{const show=e.dataset.for.split(" ").some(x=>on[x]);e.hidden=!show;
    [e,...e.querySelectorAll("input,select,textarea")].forEach(i=>{if("disabled" in i)i.disabled=!show});
    e.querySelectorAll("input,select,textarea").forEach(i=>{if(i.closest("[hidden]"))i.disabled=true})});
}
function price(){
  const k=kind(),q=Math.max(0,Math.floor(+qty.value||0)),d=k==="logo"?"":duration.value;
  const packed=k==="video"&&q>=5;
  const rate=!service.value?0:k==="logo"?200:(k==="film"?film:packed?pack:single)[d]||0;
  const urgent=rate&&$("#delivery").value==="Urgent"?200:0,total=rate*q+urgent;
  $("#sS").textContent=service.value||"–";$("#sD").textContent=d||"–";$("#sQ").textContent=q;
  $("#sR").textContent=rate?rs(rate)+(packed?" (package)":""):"–";
  $("#sU").textContent=rs(urgent);$("#sT").textContent=rs(total);$("#sUsd").textContent="≈ "+usd(total);
  return{rate,urgent,total,packed};
}
const update=()=>{fields();price()};
form.addEventListener("input",e=>{e.target.classList.remove("bad");update()});
form.addEventListener("change",e=>{
  const f=e.target;
  if(f.type==="file"){const box=f.closest("label").nextElementSibling;box.innerHTML="";
    [...f.files].forEach(x=>{const i=new Image();i.src=URL.createObjectURL(x);i.alt=x.name;box.append(i)})}
  update();
});
form.addEventListener("submit",e=>e.preventDefault());
const t=new Date();$("#date").min=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$("#send").onclick=()=>{
  const els=[...form.elements].filter(i=>i.name&&!i.matches(":disabled"));
  const bad=els.filter(i=>!i.checkValidity()||(i.required&&!i.value.trim()));
  els.forEach(i=>i.classList.toggle("bad",bad.includes(i)));
  if(bad.length){msg.textContent="Please check the highlighted fields: "+bad.map(i=>i.name).join(", ")+".";bad[0].focus();return}
  const p=price(),files=[];
  const lines=els.flatMap(i=>{if(i.type==="file"){files.push(...[...i.files].map(f=>f.name));return[]}return i.value.trim()?[`*${i.name}:* ${i.value.trim()}`]:[]});
  const text=["*New order for VIRTUAL VOGUE*","",...lines,"",`*Rate each:* ${rs(p.rate)}${p.packed?" (package)":""}`,`*Urgent charge:* ${rs(p.urgent)}`,`*Total:* ${rs(p.total)} (approx. ${usd(p.total)})`,
    files.length?`\nReference files I will attach in this chat: ${files.join(", ")}`:""].join("\n");
  if(!C.whatsapp){msg.textContent="The business WhatsApp number is not set yet. Your order message:";const a=document.createElement("textarea");a.readOnly=true;a.value=text;msg.append(a);return}
  const url=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  msg.innerHTML="";const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";a.textContent="WhatsApp didn’t open? Tap here, then attach your files.";msg.append(a);
  window.open(url,"_blank","noopener");
};
$$("[data-s]").forEach(a=>a.addEventListener("click",()=>{service.value=a.dataset.s;update()}));
if(C.whatsapp)$("#chat").href="https://wa.me/"+C.whatsapp;
if(C.email){
  $("#mail").textContent = "Email";
  $("#mail").href = "mailto:" + C.email;
}
Object.entries(C.social).forEach(([n,u])=>{const a=document.createElement(u?"a":"span");a.textContent=n;if(u){a.href=u;a.target="_blank";a.rel="noopener"}$("#social").append(a)});
const nav=$("nav"),menu=$("#menu");
const toggle=o=>{nav.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.onclick=()=>toggle(!nav.classList.contains("open"));nav.onclick=()=>toggle(false);
const links=$$("nav a");links[0].classList.add("on");
if("IntersectionObserver" in window){
  document.documentElement.classList.add("js");
  const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}));
  $$(".rv").forEach(e=>rv.observe(e));
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-40% 0px -55%"});
  links.forEach(a=>{const s=$(a.hash);if(s)spy.observe(s)});
}
update();
})();
