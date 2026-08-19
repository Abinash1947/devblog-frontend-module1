const defaultBlogs = [
  {title:"Getting Started with Web Development",content:"Learn the fundamentals of HTML, CSS and JavaScript and start building responsive websites.",author:"DevBlog Team"},
  {title:"Why Responsive Design Matters",content:"A modern website should provide a great experience on mobile, tablet and desktop devices.",author:"DevBlog Team"},
  {title:"My Journey into Full Stack Development",content:"A practical roadmap for learning frontend, backend, databases and deployment.",author:"DevBlog Team"}
];

function getBlogs(){return JSON.parse(localStorage.getItem("devblog_blogs")) || defaultBlogs}
function saveBlogs(blogs){localStorage.setItem("devblog_blogs",JSON.stringify(blogs))}
function currentUser(){return JSON.parse(localStorage.getItem("devblog_user"))}
function card(blog){
  return `<article class="card"><span class="badge">Technology</span><h3>${escapeHtml(blog.title)}</h3><p>${escapeHtml(blog.content)}</p><div class="meta">By ${escapeHtml(blog.author || "DevBlog User")}</div></article>`
}
function escapeHtml(text){return String(text).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}

const blogList=document.getElementById("blogList");
if(blogList) blogList.innerHTML=getBlogs().map(card).join("");

const reg=document.getElementById("registerForm");
if(reg) reg.addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("regName").value.trim();
  const email=document.getElementById("regEmail").value.trim();
  const password=document.getElementById("regPassword").value;
  const confirm=document.getElementById("regConfirm").value;
  const msg=document.getElementById("registerMessage");
  if(password!==confirm){msg.textContent="Passwords do not match.";return}
  localStorage.setItem("devblog_user",JSON.stringify({name,email,password}));
  msg.textContent="Registration successful! Redirecting to login...";
  setTimeout(()=>location.href="login.html",800);
});

const login=document.getElementById("loginForm");
if(login) login.addEventListener("submit",e=>{
  e.preventDefault();
  const saved=currentUser(), email=document.getElementById("loginEmail").value, password=document.getElementById("loginPassword").value;
  const msg=document.getElementById("loginMessage");
  if(saved && saved.email===email && saved.password===password){
    localStorage.setItem("devblog_loggedIn","true");
    msg.textContent="Login successful! Redirecting...";
    setTimeout(()=>location.href="dashboard.html",700);
  }else msg.textContent="Invalid credentials. Please register first.";
});

const blogForm=document.getElementById("blogForm");
if(blogForm) blogForm.addEventListener("submit",e=>{
  e.preventDefault();
  const user=currentUser();
  const blogs=getBlogs();
  blogs.unshift({title:document.getElementById("blogTitle").value.trim(),content:document.getElementById("blogContent").value.trim(),author:user?.name || "Guest"});
  saveBlogs(blogs);
  document.getElementById("blogMessage").textContent="Blog published successfully!";
  blogForm.reset();
  setTimeout(()=>location.href="dashboard.html",700);
});

const dashboard=document.getElementById("dashboardBlogs");
if(dashboard){
  const user=currentUser();
  document.getElementById("welcomeUser").textContent=`Welcome, ${user?.name || "Developer"}!`;
  dashboard.innerHTML=getBlogs().map(card).join("");
}

const logout=document.getElementById("logoutBtn");
if(logout) logout.addEventListener("click",()=>{localStorage.removeItem("devblog_loggedIn");location.href="index.html"});
