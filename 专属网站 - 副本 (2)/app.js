const TOKEN_KEY = "site_token";
const ADMIN_ID = "admin001";
const BAN_WORDS = ["违规","脏话","敏感","政治","暴力","色情","赌博","毒品","weigui","wēiguī"];

// 本地存储数据
let db = JSON.parse(localStorage.getItem("site_db")) || {
  users: {},
  posts: [],
  guestbook: [],
  reports: [],
  appeals: []
};
function saveDB() {
  localStorage.setItem("site_db", JSON.stringify(db));
}

// 粒子
particlesJS("particles",{
  particles:{number:{value:80},color:{value:["#00f0ff","#7b42f5"]},shape:{type:"circle"},opacity:{value:0.5},size:{value:3},line_linked:{enable:true,color:"#7b42f5",opacity:0.2},move:{enable:true,speed:2}},
  interactivity:{onhover:{enable:true,mode:"grab"}},retina_detect:true
});

// 违禁词检测
function hasBan(text) {
  if (!text) return false;
  const lower = text.toLowerCase();
  return BAN_WORDS.some(w => lower.includes(w));
}

// 登录状态
async function checkLogin(){
  const token = localStorage.getItem(TOKEN_KEY);
  const loginBtn = document.getElementById("loginBtn");
  const userInfo = document.getElementById("userInfo");
  const nickEl = document.getElementById("nick");
  const adminLink = document.getElementById("adminLink");
  if(!token){
    loginBtn.style.display="inline";userInfo.style.display="none";adminLink.style.display="none";return;
  }
  const user = db.users[token];
  if(user){
    loginBtn.style.display="none";userInfo.style.display="inline";nickEl.textContent=user.nick;
    if(user.uid===ADMIN_ID) adminLink.style.display="inline";
  }else{
    localStorage.removeItem(TOKEN_KEY);
  }
}

// 留言提交
document.getElementById("guestbookForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const name=document.getElementById("gbName").value;
  const msg=document.getElementById("gbMsg").value;
  if(hasBan(msg)) return alert("含违规内容，无法提交");
  db.guestbook.push({name,msg,time:new Date().toLocaleString()});
  saveDB();
  alert("留言成功");
  e.target.reset();
});

// 登录弹窗
document.getElementById("loginBtn").addEventListener("click",()=>document.getElementById("loginModal").style.display="flex");
document.getElementById("closeLogin").addEventListener("click",()=>document.getElementById("loginModal").style.display="none");

// 发验证码（本地模拟）
document.getElementById("sendCodeBtn").addEventListener("click",async()=>{
  const phone=document.getElementById("phone").value.trim();
  if(!/^1\d{10}$/.test(phone)) return alert("手机号格式不对");
  alert("验证码：123456");
});

// 登录/注册（本地存储）
document.getElementById("loginSubmit").addEventListener("click",async()=>{
  const phone=document.getElementById("phone").value.trim();
  const code=document.getElementById("code").value.trim();
  if(!phone||!code) return alert("请填手机号和验证码");
  if(code!=="123456") return alert("验证码错误");
  const uid=phone==="13800138000"?ADMIN_ID:"u"+Date.now();
  const token=uid;
  if(!db.users[token]){
    db.users[token]={uid,phone,nick:"用户"+uid.slice(-4),status:"normal",banUntil:0};
    saveDB();
  }
  localStorage.setItem(TOKEN_KEY,token);
  alert("登录成功");
  document.getElementById("loginModal").style.display="none";
  checkLogin();
});

checkLogin();