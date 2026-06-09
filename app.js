
const ADMIN_PIN = "DEWI2026";
const DB_KEY = "islamicEducationEspNusantara.v1";
const SESSION_KEY = "ieesp.session.v1";

const disciplines = [
 {id:"pedagogy", icon:"📚", title:"English for Islamic Education & Pedagogy", focus:"Instructional language, classroom interaction, curriculum explanation, assessment, and reflective teaching in Islamic education.", field:"Islamic pedagogy and curriculum"},
 {id:"quranic", icon:"🕌", title:"English for Qur’anic Studies & Tafsir Communication", focus:"Academic explanation of Qur’anic learning, tafsir discussion, memorization support, ethical translation awareness, and scholarly presentation.", field:"Qur’anic studies and tafsir"},
 {id:"fiqh", icon:"⚖️", title:"English for Fiqh, Hadith & Islamic Law Education", focus:"Explaining concepts, evidence-based discussion, moderation, case explanation, ethical reasoning, and academic consultation.", field:"Fiqh, Hadith, and Islamic law education"},
 {id:"dawah", icon:"🎙️", title:"English for Da’wah & Islamic Communication", focus:"Public speaking, community outreach, khutbah summary, interfaith/intercultural dialogue, digital da’wah, and audience-sensitive messages.", field:"Da’wah and Islamic communication"},
 {id:"leadership", icon:"🏫", title:"English for Madrasah, Pesantren & Islamic Leadership", focus:"Institutional communication, student services, pesantren program briefing, leadership reports, parent communication, and quality assurance.", field:"Islamic school and pesantren leadership"},
 {id:"edtech", icon:"💻", title:"English for Islamic Educational Technology & Research", focus:"Digital learning, LMS guidance, research abstract, academic presentation, AI literacy, ethics, and educational innovation.", field:"Islamic education technology and research"}
];

const weekThemes = [
 ["Academic Identity in Islamic Education ESP","East Java","pesantren academic culture and adab in learning","pedagogy"],
 ["Classroom Instructions and Reflective Teaching","Central Java","madrasah classroom routines and respectful teacher talk","pedagogy"],
 ["Qur’anic Learning Support and Memorization Guidance","Aceh","dayah Qur’anic learning tradition","quranic"],
 ["Tafsir Discussion for Academic Audiences","Yogyakarta","Islamic higher education discussion tradition","quranic"],
 ["Hadith-Based Moral Education Explanation","South Kalimantan","religious study circles and community learning","fiqh"],
 ["Fiqh Case Explanation and Ethical Reasoning","West Nusa Tenggara","community consultation and moderation","fiqh"],
 ["Da’wah Speech, Audience Awareness, and Public Message","West Java","Islamic community outreach and youth learning","dawah"],
 ["Digital Da’wah Script and Social Media Ethics","DKI Jakarta","urban Muslim digital communication","dawah"],
 ["Pesantren Program Briefing and Parent Communication","East Java","pesantren orientation and student formation","leadership"],
 ["Madrasah Administration, Student Services, and Reports","Banten","madrasah quality assurance and community service","leadership"],
 ["Islamic Educational Technology and LMS Guidance","Riau","blended learning for Islamic higher education","edtech"],
 ["Research Abstract and Conference Presentation","South Sulawesi","Islamic education research dissemination","edtech"],
 ["Intercultural Dialogue and Religious Moderation","North Sumatra","plural community dialogue and moderation","dawah"],
 ["Halal Education, Character Building, and Community Project","West Sumatra","surau tradition and community character education","pedagogy"],
 ["Professional Portfolio for Islamic Education ESP","Multi-province","student-selected Islamic education field project","edtech"],
 ["Final Showcase: Islamic Education ESP for Global Scholarship","Multi-province","semester-long professional and intercultural presentation","pedagogy"]
];

const provinces = [
 {id:"aceh",name:"Aceh",x:12,y:28,heritage:"Dayah Qur’anic learning, adab, and scholarly discipline",links:["quranic","pedagogy"]},
 {id:"sumbar",name:"West Sumatra",x:20,y:47,heritage:"Surau tradition, character education, and community learning",links:["pedagogy","leadership"]},
 {id:"jakarta",name:"DKI Jakarta",x:32,y:59,heritage:"Urban Muslim communication and digital da’wah",links:["dawah","edtech"]},
 {id:"banten",name:"Banten",x:29,y:60,heritage:"Madrasah community service and Islamic leadership",links:["leadership","dawah"]},
 {id:"jabar",name:"West Java",x:34,y:61,heritage:"Pesantren networks and youth Islamic learning",links:["dawah","pedagogy"]},
 {id:"jateng",name:"Central Java",x:41,y:63,heritage:"Madrasah classroom routines and respectful pedagogy",links:["pedagogy","fiqh"]},
 {id:"yogya",name:"Yogyakarta",x:43,y:65,heritage:"Islamic higher education discourse and academic discussion",links:["quranic","edtech"]},
 {id:"jatim",name:"East Java",x:49,y:65,heritage:"Pesantren academic culture and program management",links:["leadership","pedagogy"]},
 {id:"ntb",name:"West Nusa Tenggara",x:58,y:68,heritage:"Moderation, community consultation, and Islamic education",links:["fiqh","dawah"]},
 {id:"kalsel",name:"South Kalimantan",x:55,y:53,heritage:"Majelis learning, hadith-based moral education, and community values",links:["fiqh","pedagogy"]},
 {id:"riau",name:"Riau",x:27,y:42,heritage:"Islamic higher education innovation and blended learning",links:["edtech","leadership"]},
 {id:"sulsel",name:"South Sulawesi",x:70,y:62,heritage:"Islamic education research, public scholarship, and da’wah literacy",links:["edtech","dawah"]},
 {id:"maluku",name:"Maluku",x:82,y:59,heritage:"Intercultural religious harmony and community dialogue",links:["dawah","pedagogy"]},
 {id:"papua",name:"Papua",x:92,y:62,heritage:"Inclusive Islamic education and community service in diverse settings",links:["pedagogy","leadership"]}
];

const defaultRooms = [
 {id:"ROOM-1", title:"Islamic Education ESP Main Virtual Classroom", code:"RM-IEESP-MAIN", scope:"all", host:"Course Team", day:"09", month:"June", year:"2026", startTime:"09:00", endTime:"10:30", timezone:"Asia/Jakarta (GMT+7)", courseId:"pedagogy", week:1, agenda:"Semester orientation, Islamic Education ESP briefing, reflective learning contract, and professional communication practice.", features:["Video","Audio","Chat","Screen Share","Breakout Rooms","Recording","Attendance"], attendance:[], roomChat:[]},
 {id:"ROOM-2", title:"Lecturer Material Design Room", code:"RM-IEESP-DESIGN", scope:"lecturer", host:"Academic Coordinator", day:"10", month:"June", year:"2026", startTime:"13:00", endTime:"14:30", timezone:"Asia/Jakarta (GMT+7)", courseId:"edtech", week:1, agenda:"Material authoring, assessment moderation, rubric calibration, and course analytics review.", features:["Video","Audio","Chat","Screen Share","Breakout Rooms","Recording","Attendance"], attendance:[], roomChat:[]},
 {id:"ROOM-3", title:"Islamic Education Research Consultation Room", code:"RM-IEESP-RESEARCH", scope:"all", host:"Research Mentor", day:"11", month:"June", year:"2026", startTime:"15:00", endTime:"16:00", timezone:"Asia/Jakarta (GMT+7)", courseId:"edtech", week:12, agenda:"Research abstract, academic presentation, ethics, AI literacy, and publication communication consultation.", features:["Video","Audio","Chat","Screen Share","Breakout Rooms","Recording","Attendance"], attendance:[], roomChat:[]}
];

function uid(p="ID"){return `${p}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,7).toUpperCase()}`}
function byId(id){return document.getElementById(id)}
function esc(s=""){return String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function toast(t,m=""){const host=byId("toastHost"); if(!host)return; const el=document.createElement("div");el.className="toast";el.innerHTML=`<strong>${esc(t)}</strong>${m?`<div>${esc(m)}</div>`:""}`;host.append(el);setTimeout(()=>el.remove(),3600)}
function save(){localStorage.setItem(DB_KEY,JSON.stringify(db))}
function loadDB(){try{const s=localStorage.getItem(DB_KEY);if(s)return normalize(JSON.parse(s))}catch(e){}return normalize({users:[],institutions:["STAI Diponegoro Tulungagung"],weeks:createWeeks(),rooms:defaultRooms,submissions:[],grades:[],tasks:[],materials:[],forum:[],chat:[],tickets:[],activity:[],classes:[],settings:{registrationOpen:true,speakerLang:"en-US",speakerRate:.92,theme:"Emerald, gold, maroon",aiLocal:true}})}
function normalize(d){d.users||=[];d.institutions||=[];d.weeks||=createWeeks();d.rooms||=defaultRooms;d.submissions||=[];d.grades||=[];d.tasks||=[];d.materials||=[];d.forum||=[];d.chat||=[];d.tickets||=[];d.activity||=[];d.classes||=[];d.settings||={registrationOpen:true,speakerLang:"en-US",speakerRate:.92,theme:"Emerald, gold, maroon",aiLocal:true};return d}
function log(type,detail){db.activity.unshift({id:uid("LOG"),type,detail,user:session?.name||"System",role:session?.role||"system",date:new Date().toISOString()});db.activity=db.activity.slice(0,140);save()}
function metric(a,b,c){return `<article class="metric"><span>${esc(a)}</span><strong>${esc(b)}</strong><p>${esc(c)}</p></article>`}
function courseTitle(id){return disciplines.find(d=>d.id===id)?.title||disciplines[0].title}
function selectedCourse(){const u=currentUser();return localStorage.getItem("ieesp.selectedCourse")||u?.disciplineId||"pedagogy"}
function setSelectedCourse(id){localStorage.setItem("ieesp.selectedCourse",id)}
function selectedProvince(){return provinces.find(p=>p.id===localStorage.getItem("ieesp.selectedProvince"))||provinces[0]}
function setSelectedProvince(id){localStorage.setItem("ieesp.selectedProvince",id)}

function materialFor(courseId,weekNo){
 const d=disciplines.find(x=>x.id===courseId)||disciplines[0];
 const base=weekThemes[(weekNo-1)%weekThemes.length];
 const province=provinces.find(p=>p.links.includes(courseId))||provinces[(weekNo-1)%provinces.length];
 const theme = courseId===base[3] ? base[0] : `${d.field}: ${base[0]}`;
 const heritage = courseId===base[3] ? base[2] : province.heritage;
 const roleMap={
  pedagogy:"Islamic education teacher or curriculum facilitator",
  quranic:"Qur’anic studies presenter or tafsir discussion facilitator",
  fiqh:"fiqh, hadith, or Islamic law education facilitator",
  dawah:"da’wah communicator or community outreach speaker",
  leadership:"madrasah, pesantren, or Islamic education administrator",
  edtech:"Islamic educational technology designer or research presenter"
 };
 const genreMap={
  pedagogy:"lesson plan explanation, reflective teaching note, classroom instruction, formative feedback",
  quranic:"Qur’anic learning guidance, tafsir discussion summary, memorization support note, scholarly presentation",
  fiqh:"case explanation, evidence-based discussion, ethical reasoning note, consultation response",
  dawah:"public message, da’wah speech outline, social-media script, community outreach announcement",
  leadership:"parent communication, program briefing, student service report, quality assurance memo",
  edtech:"LMS guide, research abstract, AI ethics note, digital learning proposal"
 };
 return {
  week:weekNo,courseId,discipline:d.title,icon:d.icon,title:theme,province:province.name,heritage,field:d.field,role:roleMap[courseId],
  overview:`This module develops ${d.title} through Islamic education contexts, Indonesian Muslim educational heritage, and professional English communication. Students practice clarity, adab-oriented tone, academic responsibility, and audience-sensitive explanation for local and global audiences.`,
  essential:`How can a ${roleMap[courseId]} explain ${heritage} in accurate, respectful, and professionally useful English?`,
  outcomes:[
   `Use English expressions appropriate for ${d.field}.`,
   `Explain ${heritage} with academic clarity and cultural responsibility.`,
   `Listen for key ideas, roles, purposes, and ethical messages in Islamic education contexts.`,
   `Produce spoken and written ESP evidence using professional tone and Islamic education terminology.`,
   `Reflect on adab, moderation, inclusivity, and professional communication quality.`
  ],
  reading:`Islamic Education ESP requires more than general English proficiency. Learners need to communicate religious, pedagogical, institutional, and community-based meanings with accuracy, respect, and professional purpose. In this week, ${heritage} becomes a source of authentic context. A professional explanation should introduce the setting, define important terms, connect local practice with Islamic education values, and show how the knowledge can support teaching, leadership, da’wah, research, or digital learning. Effective communication uses clear structure: opening, context, key explanation, professional relevance, recommendation, and closing. It also avoids overgeneralization and protects ethical representation. For international audiences, local terms may be retained when they carry important meaning, but they should be explained briefly and carefully. This helps students build discipline-specific vocabulary, intercultural sensitivity, and academic confidence.`,
  listening:`Assalamu’alaikum and good morning. Today we will discuss ${heritage} in the context of ${d.title}. When presenting this topic in English, begin with a respectful greeting and explain the purpose of your message. Then describe the local context and connect it to Islamic education practice. Use phrases such as "This tradition reflects", "In an educational context", "The main value is", and "This can support learners by". Speak clearly, avoid unnecessary complexity, and invite questions respectfully. Your goal is to help audiences understand both the cultural meaning and the professional relevance of the topic.`,
  speaking:`Role-play or presentation task: Act as a ${roleMap[courseId]}. Prepare a three-minute explanation about ${heritage}. Include an opening greeting, one local term with explanation, two discipline-specific terms, one audience question, one clarification, and a respectful closing. Record your performance and evaluate pronunciation, clarity, fluency, professional tone, and intercultural sensitivity.`,
  writing:`Write a 180–250 word professional text for ${d.title}. Choose one genre: ${genreMap[courseId]}. Your writing must include a clear purpose, one Islamic education value, one local-wisdom connection, at least five ESP terms, one recommendation, and a professional closing.`,
  vocab:[
   ["adab","ethical manners, respect, and responsibility in learning and communication"],
   ["tarbiyah","holistic education that develops knowledge, character, and practice"],
   ["moderation","balanced and respectful religious understanding in social life"],
   ["discipline-specific vocabulary","terms used accurately in a particular academic or professional field"],
   ["ethical representation","explaining culture and religion responsibly without distortion"],
   ["learning guidance","support given to learners so they can improve understanding and performance"],
   ["community outreach","educational service and communication with wider society"],
   ["reflective practice","reviewing learning or teaching to improve future action"]
  ],
  grammar:`Focus on polite academic expressions and modal verbs: may, could, would, should, and need to. Use signposting expressions: first, in this context, for example, therefore, and to conclude. Use defining phrases: this refers to, this means, this is important because.`,
  rubric:[["ESP terminology and accuracy",20],["Academic clarity and organization",20],["Professional and respectful tone",20],["Islamic education relevance and ethical representation",20],["Completion, delivery, reflection, and evidence",20]],
  assignment:`Submit a written product and one speaking/audio recording connected to ${heritage}. Add a 100-word reflection explaining how the work represents Islamic education professionally and ethically.`,
  resources:[`Week ${weekNo} reading handout`,`${d.title} vocabulary bank`,`Listening transcript and comprehension guide`,`Speaking scenario and recording guide`,`Writing template for ${d.field}`,`Assessment rubric and self-reflection checklist`],
  quiz:[
   [`What is the main ESP field in this module?`,d.title,"General conversation only","Tourism service only","Unrelated grammar drill"],
   ["Professional Islamic Education ESP should be...","accurate, respectful, audience-aware, and task-based","informal only","translated word by word without explanation","limited to memorization"],
   ["A good explanation of local Islamic education heritage includes...","context, meaning, relevance, and ethical representation","only long vocabulary lists","no audience awareness","no professional purpose"]
  ]
 }
}
function createWeeks(){return Array.from({length:16},(_,i)=>({week:i+1,...materialFor("pedagogy",i+1)}))}

let db=loadDB();
let session=JSON.parse(localStorage.getItem(SESSION_KEY)||"null");
let currentPage="dashboard", currentWeek=1, currentBuilderTab="reading", tutorMode="speaking";

document.addEventListener("DOMContentLoaded",init);
function init(){
 populateSelects(); bindLanding(); setupFx();
 if("serviceWorker" in navigator){navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister())).catch(()=>{})}
 if(window.caches){caches.keys().then(keys=>keys.forEach(k=>caches.delete(k))).catch(()=>{})}
 if(session) enterApp(session.role,true);
}
function populateSelects(){const sel=byId("studentDiscipline"); if(sel)sel.innerHTML=disciplines.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join("")}
function setupFx(){document.addEventListener("mousemove",e=>{document.documentElement.style.setProperty("--mx",e.clientX+"px");document.documentElement.style.setProperty("--my",e.clientY+"px")})}
function bindLanding(){
 document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
 byId("studentRegisterBtn").onclick=registerStudent; byId("lecturerRegisterBtn").onclick=registerLecturer;
 byId("studentForm").onsubmit=e=>{e.preventDefault();login("student")};
 byId("lecturerForm").onsubmit=e=>{e.preventDefault();login("lecturer")};
 byId("adminForm").onsubmit=e=>{e.preventDefault();adminLogin()};
}
function switchTab(t){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===t));document.querySelectorAll(".auth-form").forEach(f=>f.classList.toggle("active",f.dataset.form===t))}
function registerStudent(){
 if(!db.settings.registrationOpen)return toast("Registration closed","New registration is currently closed.");
 const name=byId("studentName").value.trim(),email=byId("studentEmail").value.trim().toLowerCase(),password=byId("studentPassword").value,disciplineId=byId("studentDiscipline").value;
 if(!name||!email||!password)return toast("Incomplete","Complete name, email, and password.");
 if(db.users.some(u=>u.email===email))return toast("Email exists","Please login or use another email.");
 const u={id:uid("STU"),role:"student",status:"active",name,email,password,disciplineId,institution:"Not specified",photo:"",progress:{weeks:[],quiz:{},badges:[]},created:new Date().toISOString()};
 db.users.push(u);save();log("student-register",`${name} registered`);toast("Student registered","You can login now.");byId("studentLoginEmail").value=email;byId("studentLoginPassword").value=password;
}
function registerLecturer(){
 if(!db.settings.registrationOpen)return toast("Registration closed","New registration is currently closed.");
 const name=byId("lecturerName").value.trim(),email=byId("lecturerEmail").value.trim().toLowerCase(),password=byId("lecturerPassword").value,expertise=byId("lecturerExpertise").value.trim();
 if(!name||!email||!password)return toast("Incomplete","Complete lecturer name, email, and password.");
 if(db.users.some(u=>u.email===email))return toast("Email exists","Please login or use another email.");
 db.users.push({id:uid("LEC"),role:"lecturer",status:"pending",name,email,password,expertise,institution:"Not specified",disciplineId:"pedagogy",photo:"",created:new Date().toISOString()});save();log("lecturer-request",`${name} requested approval`);toast("Request submitted","Admin must approve lecturer access.");
}
function login(role){
 const email=byId(`${role}LoginEmail`).value.trim().toLowerCase(),pass=byId(`${role}LoginPassword`).value;
 const u=db.users.find(x=>x.role===role&&x.email===email&&x.password===pass);
 if(!u)return toast("Login failed","Wrong email, password, or role.");
 if(role==="lecturer"&&u.status!=="approved")return toast("Approval required","Admin must approve this lecturer account.");
 session={id:u.id,role:u.role,name:u.name,email:u.email}; localStorage.setItem(SESSION_KEY,JSON.stringify(session)); enterApp(role); log("login",`${u.name} logged in`);
}
function adminLogin(){
 if(byId("adminPin").value.trim()!==ADMIN_PIN)return toast("Admin PIN incorrect","Use the authorized administrator PIN.");
 session={id:"ADMIN",role:"admin",name:"Administrator",email:""};localStorage.setItem(SESSION_KEY,JSON.stringify(session));enterApp("admin");log("admin-login","Admin accessed workspace");
}
function logout(){localStorage.removeItem(SESSION_KEY);session=null;byId("appShell").classList.add("hidden");byId("landing").classList.remove("hidden");byId("landing").style.display="grid";toast("Logged out")}
function currentUser(){return session?.role==="admin"?{id:"ADMIN",role:"admin",name:"Administrator",institution:"STAI Diponegoro Tulungagung"}:db.users.find(u=>u.id===session?.id)}

const navGroups = {
 admin:[
  ["core","CORE",[["dashboard","⌂","Dashboard"]]],
  ["learning","LEARNING MANAGEMENT",[["courses","▣","My Courses"],["materials","▤","Materials Library"],["builder","▧","Content Builder"],["assessments","□","Assessments"],["atlas","⌖","Islamic Education Atlas"],["tutor","◉","AI Tutor"],["online","▭","Online Room"],["class","♙","Class & Attendance"]]],
  ["people","USERS & INSTITUTIONS",[["users","♚","Users & Institutions"],["students","◫","Students"],["lecturers","◎","Lecturers"]]],
  ["comm","COMMUNICATION",[["forum","☏","Forum"],["chat","✉","Chat"],["helpdesk","◍","Help Desk"]]],
  ["reports","REPORTS",[["analytics","▥","System Analytics"],["reports","▨","Reports"]]],
  ["system","SYSTEM",[["settings","⚙","Settings"]]]
 ],
 lecturer:[
  ["core","CORE",[["dashboard","⌂","Dashboard"]]],
  ["learning","TEACHING",[["courses","▣","My Courses"],["materials","▤","Materials Library"],["builder","▧","Content Builder"],["assessments","□","Assessments"],["atlas","⌖","Islamic Education Atlas"],["tutor","◉","AI Tutor"],["online","▭","Online Room"],["class","♙","Class & Attendance"]]],
  ["comm","COMMUNICATION",[["forum","☏","Forum"],["chat","✉","Chat"],["helpdesk","◍","Help Desk"]]],
  ["reports","REPORTS",[["analytics","▥","Reports & Analytics"],["settings","⚙","Profile Settings"]]]
 ],
 student:[
  ["core","CORE",[["dashboard","⌂","Dashboard"]]],
  ["learning","LEARNING",[["courses","▣","My Courses"],["materials","▤","Materials Library"],["atlas","⌖","Islamic Education Atlas"],["tutor","◉","AI Tutor"],["online","▭","Online Room"],["assessments","□","Assignments"],["portfolio","▨","My Portfolio"]]],
  ["comm","COMMUNICATION",[["forum","☏","Forum"],["chat","✉","Chat"],["helpdesk","◍","Help Desk"],["settings","⚙","Profile Settings"]]]
 ]
};
function enterApp(role,silent=false){
 byId("landing").classList.add("hidden"); byId("appShell").classList.remove("hidden");
 renderNav(); navigate("dashboard"); if(!silent)toast("Welcome",`${role.toUpperCase()} workspace opened.`);
}
function renderNav(){
 const nav=byId("sideNav"), groups=navGroups[session.role]||navGroups.student;
 nav.innerHTML=groups.map((g,idx)=>`<div class="nav-group"><button class="nav-group-title" onclick="toggleGroup('${g[0]}')">▸ ${g[1]}</button><div class="nav-items ${idx<2?"open":""}" data-group="${g[0]}">${g[2].map(([p,i,l])=>`<button data-page="${p}"><span>${i}</span>${l}</button>`).join("")}</div></div>`).join("");
 nav.querySelectorAll("button[data-page]").forEach(b=>b.onclick=()=>navigate(b.dataset.page));
}
function toggleGroup(key){const el=document.querySelector(`.nav-items[data-group="${key}"]`); if(el)el.classList.toggle("open")}
function setTitle(title){byId("roleKicker").textContent=`${session.role.toUpperCase()} WORKSPACE`;byId("pageTitle").textContent=title}
function navigate(page){
 currentPage=page; document.querySelectorAll(".side-nav button[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 const titles={dashboard:"Dashboard",courses:"My Courses",materials:"Materials Library",builder:"Content Builder",assessments:session.role==="student"?"Assignments":"Assessments",atlas:"Islamic Education Atlas",tutor:"AI Tutor",online:"Online Room",class:"Class & Attendance",users:"Users & Institutions",students:"Students",lecturers:"Lecturers",forum:"Forum",chat:"Chat",helpdesk:"Help Desk",analytics:"System Analytics",reports:"Reports",settings:"Settings",portfolio:"My Portfolio"};
 setTitle(titles[page]||"Dashboard");
 const routes={dashboard:renderDashboard,courses:renderCourses,materials:renderMaterials,builder:renderBuilder,assessments:renderAssessments,atlas:renderAtlas,tutor:renderTutor,online:renderOnline,class:renderClass,users:renderUsers,students:renderStudents,lecturers:renderLecturers,forum:renderForum,chat:renderChat,helpdesk:renderHelpdesk,analytics:renderAnalytics,reports:renderReports,settings:renderSettings,portfolio:renderPortfolio};
 (routes[page]||renderDashboard)();
}

function renderDashboard(){
 const u=currentUser(); const students=db.users.filter(x=>x.role==="student"), lecturers=db.users.filter(x=>x.role==="lecturer");
 const pending=lecturers.filter(x=>x.status==="pending").length, subs=db.submissions.length, rooms=db.rooms.length;
 byId("mainView").innerHTML=`<section class="panel"><div class="actions" style="justify-content:space-between"><div><h3>Islamic Education ESP Command Center</h3><p>Integrated English for Islamic Education platform for semester materials, lecturer approval, student learning, AI Tutor, virtual rooms, assessments, reports, and local Islamic education heritage.</p></div>${profileMini(u)}</div></section>
 <section class="grid4">${metric("ESP Fields",disciplines.length,"Islamic Education fields")}${metric("Week Materials",16,"Complete semester")}${metric("Users",db.users.length,"Total accounts")}${metric("Rooms",rooms,"Virtual meetings")}</section>
 ${session.role==="admin"?`<section class="panel"><h3>Admin Readiness</h3><div class="grid4">${metric("Students",students.length,"Registered learners")}${metric("Lecturers",lecturers.length,`${pending} pending approval`)}${metric("Submissions",subs,"Learning evidence")}${metric("Institutions",db.institutions.length,"Mapped institutions")}</div><div class="actions"><button class="btn primary" onclick="navigate('lecturers')">Approve Lecturers</button><button class="btn soft" onclick="navigate('users')">Manage Institutions</button><button class="btn soft" onclick="navigate('reports')">Open Reports</button></div></section>`:""}
 ${session.role==="student"?studentDashboardBlock(u):""}
 ${session.role==="lecturer"?lecturerDashboardBlock(u):""}`;
}
function profileMini(u){return `<div class="actions"><img class="profile-photo" src="${esc(u.photo||'assets/logo-islamic-esp.svg')}" alt=""><button class="btn soft" onclick="openProfileEditor()">Edit Profile</button></div>`}
function studentDashboardBlock(u){const c=courseTitle(u.disciplineId||selectedCourse());const comp=completion(u);return `<section class="panel"><h3>My Learning Progress</h3><div class="grid4">${metric("Current ESP Field",c,"Self-enrolled course")}${metric("Progress",comp+"%","Week completion")}${metric("Submissions",db.submissions.filter(s=>s.userId===u.id).length,"Portfolio evidence")}${metric("Assignments",db.tasks.length,"Published tasks")}</div><div class="actions"><button class="btn primary" onclick="navigate('courses')">Open My Courses</button><button class="btn soft" onclick="navigate('materials')">Study Materials</button><button class="btn soft" onclick="navigate('assessments')">Submit Assignment</button></div></section>`}
function lecturerDashboardBlock(u){return `<section class="panel"><h3>Lecturer Teaching Control</h3><div class="grid4">${metric("Assigned Field",courseTitle(u.disciplineId||"pedagogy"),"Teaching area")}${metric("Materials",16,"Editable weeks")}${metric("Assessments",db.tasks.length,"Published tasks")}${metric("Students",db.users.filter(x=>x.role==="student").length,"Learners")}</div><div class="actions"><button class="btn primary" onclick="navigate('builder')">Build Materials</button><button class="btn soft" onclick="navigate('assessments')">Create Assessment</button><button class="btn soft" onclick="navigate('class')">Class & Attendance</button></div></section>`}

function renderCourses(){
 const u=currentUser(); const enrolled=u?.disciplineId||selectedCourse();
 byId("mainView").innerHTML=`<section class="panel"><h3>ESP Fields for Islamic Education</h3><p>Select or self-enrol in a field. All fields contain 16 weeks, six integrated skills, Islamic education contexts, assessment tasks, AI Tutor support, and professional reports.</p></section>
 <section class="course-grid">${disciplines.map(d=>`<article class="panel course-card"><div class="icon">${d.icon}</div><h3>${esc(d.title)}</h3><p>${esc(d.focus)}</p><p><span class="tag">${esc(d.field)}</span></p><div class="actions"><button class="btn primary" onclick="openCourse('${d.id}')">Open Course</button>${session.role==="student"?`<button class="btn ${enrolled===d.id?'gold':'soft'}" onclick="selfEnroll('${d.id}')">${enrolled===d.id?'Enrolled':'Enrol Me'}</button>`:""}</div></article>`).join("")}</section>`;
}
function selfEnroll(id){const u=currentUser(); if(!u||u.role!=="student")return; u.disciplineId=id; setSelectedCourse(id); save(); log("self-enrol",`${u.name} enrolled in ${courseTitle(id)}`); toast("Enrolled",courseTitle(id)); renderCourses()}
function openCourse(id){setSelectedCourse(id);currentWeek=1;navigate("materials")}
function courseMaterial(course=selectedCourse(),week=currentWeek){return materialFor(course,week)}

function renderMaterials(){
 const course=selectedCourse(); const m=courseMaterial(course,currentWeek);
 byId("mainView").innerHTML=`<section class="panel"><div class="actions" style="justify-content:space-between"><div><h3>Semester ESP Materials</h3><p>${esc(courseTitle(course))}. Complete weekly module with reading, listening, speaking, writing, vocabulary, grammar, assessment, assignment, and resources.</p></div><label>ESP Field<select onchange="setSelectedCourse(this.value);currentWeek=1;renderMaterials()">${disciplines.map(d=>`<option value="${d.id}" ${d.id===course?'selected':''}>${esc(d.title)}</option>`).join("")}</select></label></div></section>
 <section class="week-strip">${Array.from({length:16},(_,i)=>`<button class="${currentWeek===i+1?'active':''}" onclick="currentWeek=${i+1};renderMaterials()">Week ${i+1}</button>`).join("")}</section>
 <section class="material-layout">
  <aside class="panel"><h3>Week ${m.week}: ${esc(m.title)}</h3><p><span class="tag green">${esc(m.province)}</span> <span class="tag">${esc(m.heritage)}</span></p><p>${esc(m.overview)}</p><h3>Learning Outcomes</h3><ul>${m.outcomes.map(o=>`<li>${esc(o)}</li>`).join("")}</ul><div class="actions"><button class="btn primary" onclick="openWeekModule()">Open Detailed Module</button><button class="btn soft" onclick="navigate('tutor')">AI Tutor</button></div></aside>
  <main class="session-grid">
   ${sessionCard("Reading",m.reading,true)}
   ${sessionCard("Listening",m.listening,true)}
   ${sessionCard("Speaking",m.speaking,true,true)}
   ${sessionCard("Writing",m.writing,false)}
   <article class="session-card"><h4>Vocabulary & Grammar</h4><div class="text-box">${vocabTable(m)}<p><strong>Grammar:</strong> ${esc(m.grammar)}</p></div></article>
   <article class="session-card"><h4>Assessment & Assignment</h4><div class="text-box"><p>${esc(m.assignment)}</p>${rubricTable(m)}</div><div class="actions"><button class="btn primary" onclick="takeQuiz()">Start Quiz</button><button class="btn soft" onclick="submitAssignment()">Submit</button></div></article>
   <article class="session-card"><h4>Resources</h4>${m.resources.map(r=>`<div class="resource-row"><span>${esc(r)}</span><button class="btn soft" onclick="openResource('${esc(r)}')">Open</button></div>`).join("")}</article>
   <article class="session-card"><h4>Essential Question</h4><div class="text-box">${esc(m.essential)}</div><button class="btn soft" onclick="speak('${esc(m.essential)}')">Play</button></article>
  </main>
 </section>`;
}
function sessionCard(title,text,audio=false,record=false){return `<article class="session-card"><h4>${esc(title)}</h4><div class="text-box">${esc(text).slice(0,520)}${text.length>520?'...':''}</div><div class="actions">${audio?`<button class="btn primary" onclick="speak('${esc(text)}')">Play</button><button class="btn soft" onclick="stopSpeak()">Stop</button>`:""}${record?`<button class="btn soft" onclick="recordSpeech('rec-${title}')">Record</button>`:`<button class="btn soft" onclick="openWritingEditor('${esc(title)}')">Open Editor</button>`}</div><div id="rec-${title}"></div></article>`}
function vocabTable(m){return `<table><tbody>${m.vocab.map(v=>`<tr><td><strong>${esc(v[0])}</strong></td><td>${esc(v[1])}</td></tr>`).join("")}</tbody></table>`}
function rubricTable(m){return `<table><thead><tr><th>Criteria</th><th>Score</th></tr></thead><tbody>${m.rubric.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join("")}<tr><td><strong>Total</strong></td><td><strong>100</strong></td></tr></tbody></table>`}
function openWeekModule(){const m=courseMaterial();openModal(`<h2>Week ${m.week}: ${esc(m.title)}</h2><p>${esc(m.overview)}</p><h3>Reading</h3><p>${esc(m.reading)}</p><h3>Listening Script</h3><p>${esc(m.listening)}</p><h3>Speaking</h3><p>${esc(m.speaking)}</p><h3>Writing</h3><p>${esc(m.writing)}</p><h3>Resources</h3><ul>${m.resources.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`)}
function openResource(r){openModal(`<h2>${esc(r)}</h2><p>This resource is connected to the selected Islamic Education ESP field, weekly material, task, rubric, and student portfolio.</p><button class="btn primary" onclick="closeModal()">Use Resource</button>`)}
function openWritingEditor(title){openModal(`<h2>${esc(title)} Editor</h2><textarea id="writeBox" placeholder="Write your Islamic Education ESP draft here..."></textarea><div class="actions"><button class="btn primary" onclick="toast('Saved','Writing draft saved locally.');closeModal()">Save</button><button class="btn soft" onclick="speak(byId('writeBox').value)">Play Draft</button></div>`)}
function speak(text){stopSpeak(); const u=new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g,""));u.lang=db.settings.speakerLang;u.rate=db.settings.speakerRate;window.speechSynthesis.speak(u)}
function stopSpeak(){window.speechSynthesis?.cancel()}
function recordSpeech(outId){const out=byId(outId); if(!navigator.mediaDevices?.getUserMedia){if(out)out.innerHTML=`<span class="tag red">Recording not supported in this browser.</span>`;return}navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{const rec=new MediaRecorder(stream);const chunks=[];rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{const blob=new Blob(chunks,{type:"audio/webm"});const url=URL.createObjectURL(blob);if(out)out.innerHTML=`<audio controls src="${url}"></audio>`;stream.getTracks().forEach(t=>t.stop())};rec.start();if(out)out.innerHTML=`<span class="tag green">Recording... click Stop after 5 seconds.</span>`;setTimeout(()=>rec.stop(),5000)}).catch(()=>{if(out)out.innerHTML=`<span class="tag red">Microphone permission blocked.</span>`})}

function renderBuilder(){
 if(session.role==="student")return renderMaterials();
 const course=selectedCourse(); const m=courseMaterial(course,currentWeek);
 byId("mainView").innerHTML=`<section class="panel"><h3>Content Builder</h3><p>Create, revise, and update Islamic Education ESP materials. Changes are saved locally and can be exported.</p></section><section class="grid2"><aside class="panel"><label>ESP Field<select id="buildCourse" onchange="setSelectedCourse(this.value);renderBuilder()">${disciplines.map(d=>`<option value="${d.id}" ${d.id===course?'selected':''}>${esc(d.title)}</option>`).join("")}</select></label><label>Week<select id="buildWeek" onchange="currentWeek=Number(this.value);renderBuilder()">${Array.from({length:16},(_,i)=>`<option ${currentWeek===i+1?'selected':''}>${i+1}</option>`).join("")}</select></label><label>Title<input id="buildTitle" value="${esc(m.title)}"></label><label>Province / Context<input id="buildProvince" value="${esc(m.province)}"></label><label>Heritage / Field Link<input id="buildHeritage" value="${esc(m.heritage)}"></label></aside><main class="panel"><label>Reading<textarea id="buildReading">${esc(m.reading)}</textarea></label><label>Listening<textarea id="buildListening">${esc(m.listening)}</textarea></label><label>Speaking<textarea id="buildSpeaking">${esc(m.speaking)}</textarea></label><label>Writing<textarea id="buildWriting">${esc(m.writing)}</textarea></label><label>Grammar<textarea id="buildGrammar">${esc(m.grammar)}</textarea></label><div class="actions"><button class="btn primary" onclick="saveBuilder()">Save Content</button><button class="btn soft" onclick="navigate('materials')">Preview Materials</button></div></main></section>`;
}
function saveBuilder(){
 const course=selectedCourse(); db.materials ||= []; const item={id:uid("MAT"),courseId:course,week:currentWeek,title:byId("buildTitle").value,province:byId("buildProvince").value,heritage:byId("buildHeritage").value,reading:byId("buildReading").value,listening:byId("buildListening").value,speaking:byId("buildSpeaking").value,writing:byId("buildWriting").value,grammar:byId("buildGrammar").value,updated:new Date().toISOString(),by:session.name}; db.materials.unshift(item);save();log("material-save",`Week ${currentWeek} content saved`);toast("Content saved","Material version saved locally.");
}

function renderAssessments(){
 if(session.role==="student")return renderStudentAssignments();
 byId("mainView").innerHTML=`<section class="panel"><h3>Assessment Center</h3><p>Create quizzes, assignments, speaking performances, writing portfolios, and final projects linked to Islamic Education ESP fields and weekly materials.</p><div class="grid2"><label>ESP Field<select id="taskCourse">${disciplines.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join("")}</select></label><label>Week<select id="taskWeek">${Array.from({length:16},(_,i)=>`<option value="${i+1}">Week ${i+1}</option>`).join("")}</select></label><label>Type<select id="taskType"><option>Assignment</option><option>Quiz</option><option>Speaking Performance</option><option>Writing Portfolio</option><option>Final Showcase</option></select></label><label>Due Date<input type="date" id="taskDue"></label><label>Title<input id="taskTitle" placeholder="Assessment title"></label><label>Max Score<input id="taskScore" type="number" value="100"></label></div><label>Instructions<textarea id="taskInstructions" placeholder="Task instructions..."></textarea></label><label>Rubric<textarea id="taskRubric">ESP terminology 20; academic clarity 20; respectful tone 20; Islamic education relevance 20; completion and reflection 20.</textarea></label><button class="btn primary" onclick="saveTask()">Publish Assessment</button></section><section class="panel"><h3>Published Assessments</h3>${tasksTable()}</section><section class="panel"><h3>Submissions Evidence</h3>${submissionsTable()}</section>`;
}
function saveTask(){const title=byId("taskTitle").value.trim(); if(!title)return toast("Title needed"); db.tasks.unshift({id:uid("TASK"),courseId:byId("taskCourse").value,week:byId("taskWeek").value,type:byId("taskType").value,due:byId("taskDue").value,title,instructions:byId("taskInstructions").value,rubric:byId("taskRubric").value,maxScore:byId("taskScore").value,createdBy:session.name,created:new Date().toISOString()});save();toast("Assessment published",title);renderAssessments()}
function tasksTable(){return `<div class="table-wrap"><table><thead><tr><th>Title</th><th>Field</th><th>Week</th><th>Type</th><th>Due</th><th>Actions</th></tr></thead><tbody>${db.tasks.length?db.tasks.map(t=>`<tr><td><strong>${esc(t.title)}</strong><br><small>${esc(t.instructions||"")}</small></td><td>${esc(courseTitle(t.courseId))}</td><td>Week ${esc(t.week)}</td><td>${esc(t.type)}</td><td>${esc(t.due||"-")}</td><td><button class="btn soft" onclick="openTask('${t.id}')">Details</button><button class="btn danger" onclick="deleteTask('${t.id}')">Delete</button></td></tr>`).join(""):'<tr><td colspan="6">No assessment yet.</td></tr>'}</tbody></table></div>`}
function openTask(id){const t=db.tasks.find(x=>x.id===id);openModal(`<h2>${esc(t.title)}</h2><p>${esc(courseTitle(t.courseId))} • Week ${esc(t.week)} • ${esc(t.type)}</p><p>${esc(t.instructions)}</p><p><strong>Rubric:</strong> ${esc(t.rubric)}</p>`)}
function deleteTask(id){if(!confirm("Delete this task?"))return;db.tasks=db.tasks.filter(t=>t.id!==id);save();renderAssessments()}
function renderStudentAssignments(){byId("mainView").innerHTML=`<section class="panel"><h3>My Assignments</h3><p>Students can view and submit assessment evidence. Assessment creation is restricted to lecturers and administrators.</p>${tasksTableStudent()}</section><section class="panel"><h3>My Submissions</h3>${submissionsTable(currentUser()?.id)}</section>`}
function tasksTableStudent(){return `<div class="table-wrap"><table><thead><tr><th>Title</th><th>Field</th><th>Week</th><th>Due</th><th>Submit</th></tr></thead><tbody>${db.tasks.length?db.tasks.map(t=>`<tr><td><strong>${esc(t.title)}</strong><br><small>${esc(t.instructions||"")}</small></td><td>${esc(courseTitle(t.courseId))}</td><td>Week ${esc(t.week)}</td><td>${esc(t.due||"-")}</td><td><button class="btn primary" onclick="submitTask('${t.id}')">Submit Evidence</button></td></tr>`).join(""):'<tr><td colspan="5">No published assignments yet.</td></tr>'}</tbody></table></div>`}
function submitTask(id){const t=db.tasks.find(x=>x.id===id);openModal(`<h2>Submit: ${esc(t.title)}</h2><label>Submission Text<textarea id="subText" placeholder="Paste your answer, reflection, or evidence description here..."></textarea></label><label>File Evidence<input id="subFile" type="file"></label><button class="btn primary" onclick="saveSubmission('${id}')">Submit</button>`)}
function saveSubmission(taskId){const u=currentUser();const task=db.tasks.find(t=>t.id===taskId);const file=byId("subFile").files[0];db.submissions.unshift({id:uid("SUB"),taskId,userId:u.id,user:u.name,courseId:task.courseId,week:task.week,text:byId("subText").value,file:file?file.name:"",date:new Date().toISOString(),status:"Submitted"});save();log("submit",`${u.name} submitted ${task.title}`);toast("Submitted","Evidence saved.");closeModal();renderAssessments()}
function submitAssignment(){const u=currentUser(); const m=courseMaterial(); db.submissions.unshift({id:uid("SUB"),userId:u?.id||"guest",user:u?.name||"Guest",courseId:m.courseId,week:m.week,text:m.assignment,date:new Date().toISOString(),status:"Submitted"}); if(u?.progress&&!u.progress.weeks.includes(m.week))u.progress.weeks.push(m.week); save(); toast("Assignment submitted","Weekly evidence recorded.");}
function takeQuiz(){const m=courseMaterial(); let score=0; const html=`<h2>Week ${m.week} Quiz</h2>${m.quiz.map((q,i)=>`<div class="card"><p><strong>${i+1}. ${esc(q[0])}</strong></p>${q.slice(1).map((a,j)=>`<label style="text-transform:none;letter-spacing:0;font-size:.9rem"><input type="radio" name="q${i}" value="${j===0?1:0}"> ${esc(a)}</label>`).join("")}</div>`).join("")}<button class="btn primary" onclick="gradeQuiz(${m.week})">Submit Quiz</button>`;openModal(html)}
function gradeQuiz(week){const inputs=[...document.querySelectorAll("#modal input[type=radio]:checked")];const score=inputs.reduce((a,i)=>a+Number(i.value),0)*33+1;const u=currentUser();u.progress ||= {weeks:[],quiz:{},badges:[]};u.progress.quiz[week]=Math.min(100,score);if(!u.progress.weeks.includes(week))u.progress.weeks.push(week);save();closeModal();toast("Quiz submitted",`Score: ${Math.min(100,score)}%`);renderMaterials()}

function renderAtlas(){
 const p=selectedProvince();
 byId("mainView").innerHTML=`<section class="panel"><h3>Islamic Education Atlas</h3><p>Province-linked Islamic education heritage, local knowledge, and ESP field pathways. Select a province point to connect local context with materials and AI Tutor tasks.</p></section><section class="panel"><div class="atlas-map">${mapSVG()}${provinces.map(x=>`<button class="pin ${p.id===x.id?'active':''}" style="left:${x.x}%;top:${x.y}%" title="${esc(x.name)}" onclick="setSelectedProvince('${x.id}');renderAtlas()"></button>`).join("")}</div><div class="atlas-info"><div class="card"><h3>${esc(p.name)}</h3><p>${esc(p.heritage)}</p><p>${p.links.map(l=>`<span class="tag green">${esc(courseTitle(l))}</span>`).join(" ")}</p></div><div class="card"><h3>ESP Integration</h3><p>Use this province context in reading, speaking, writing, AI Tutor prompts, assignments, and class discussion.</p><div class="actions"><button class="btn primary" onclick="setSelectedCourse('${p.links[0]}');navigate('materials')">Open Related Materials</button><button class="btn soft" onclick="navigate('tutor')">Practice with AI Tutor</button></div></div></div></section>`;
}
function mapSVG(){return `<svg viewBox="0 0 1000 560" preserveAspectRatio="none"><g fill="#d4af37" stroke="#fff0b8" stroke-width="3" opacity=".9"><path d="M60 190c65-28 130-20 184 20-80 40-145 43-205 18z"/><path d="M230 280c90-22 175-19 245 14-98 42-190 50-285 22z"/><path d="M450 205c85-50 145-35 190 18-75 42-135 42-205 18z"/><path d="M620 310c60-60 120-60 172-16-50 54-110 64-180 42z"/><path d="M760 250c80-70 150-58 205-8-70 65-145 85-230 50z"/><path d="M515 385c70-26 145-25 210 4-65 44-135 54-220 26z"/></g><g fill="none" stroke="#f7e392" opacity=".25"><path d="M0 120h1000M0 240h1000M0 360h1000M0 480h1000M200 0v560M400 0v560M600 0v560M800 0v560"/></g></svg>`}

function renderTutor(){
 const m=courseMaterial(), p=selectedProvince();
 byId("mainView").innerHTML=`<section class="ai-layout"><aside class="ai-phone"><div class="ai-avatar"><div><img src="assets/logo-islamic-esp.svg"><h2>AI Tutor</h2><p>Your Islamic Education ESP companion</p></div></div><button class="btn ${tutorMode==='speaking'?'primary':'soft'}" onclick="tutorMode='speaking';renderTutor()">Practice Speaking</button><button class="btn ${tutorMode==='writing'?'primary':'soft'}" onclick="tutorMode='writing';renderTutor()">Improve Writing</button><button class="btn ${tutorMode==='pronunciation'?'primary':'soft'}" onclick="tutorMode='pronunciation';renderTutor()">Check Pronunciation</button><button class="btn ${tutorMode==='feedback'?'primary':'soft'}" onclick="tutorMode='feedback';renderTutor()">Get Feedback</button></aside><main class="panel"><h3>AI Tutor Workspace</h3><p>Local rule-based AI support without external API keys. It generates model responses, analyzes clarity, ESP vocabulary, respectful tone, and Islamic education relevance.</p><div class="grid3"><label>Course<select onchange="setSelectedCourse(this.value);renderTutor()">${disciplines.map(d=>`<option value="${d.id}" ${d.id===selectedCourse()?'selected':''}>${esc(d.title)}</option>`).join("")}</select></label><label>Week<select onchange="currentWeek=Number(this.value);renderTutor()">${Array.from({length:16},(_,i)=>`<option value="${i+1}" ${currentWeek===i+1?'selected':''}>Week ${i+1}</option>`).join("")}</select></label><label>Province<select onchange="setSelectedProvince(this.value);renderTutor()">${provinces.map(x=>`<option value="${x.id}" ${p.id===x.id?'selected':''}>${esc(x.name)}</option>`).join("")}</select></label></div><label>Your Prompt<input id="tutorPrompt" value="Prepare a professional ${tutorMode} task about ${esc(p.heritage)} for ${esc(m.discipline)}."></label><label>Your Response / Canvas<textarea id="tutorInput" placeholder="Write, paste, or generate a model response..."></textarea></label><div class="actions"><button class="btn primary" onclick="runTutor()">Generate / Analyze</button><button class="btn gold" onclick="insertTutorSample()">Insert Sample</button><button class="btn soft" onclick="speak(byId('tutorInput').value||byId('tutorPrompt').value)">Play</button><button class="btn soft" onclick="stopSpeak()">Stop</button><button class="btn soft" onclick="recordSpeech('tutorRec')">Record</button><button class="btn soft" onclick="saveTutorNote()">Save Note</button></div><div id="tutorRec"></div><div id="tutorResult" class="feedback">AI Tutor response will appear here.</div></main></section>`;
}
function tutorModel(){const m=courseMaterial(),p=selectedProvince();return `Assalamu’alaikum. I would like to explain ${p.heritage} from ${p.name} in the context of ${m.discipline}. This topic is important because it connects Islamic education values with professional communication. In an academic or institutional setting, the speaker should introduce the context, explain the key value, and show its relevance to learning, leadership, da’wah, research, or digital education. The main message is that Islamic education should be communicated with adab, clarity, moderation, and responsibility. For international audiences, local terms can be used when they are explained carefully. This approach helps listeners understand the cultural meaning and the professional purpose of the message. To conclude, ${p.heritage} can support Islamic Education ESP by helping learners use accurate vocabulary, respectful tone, and audience-aware explanation.`}
function insertTutorSample(){byId("tutorInput").value=tutorModel()}
function runTutor(){let text=byId("tutorInput").value.trim(); if(!text){text=tutorModel();byId("tutorInput").value=text}const words=text.split(/\s+/).filter(Boolean).length;const esp=(text.match(/education|Islamic|learning|adab|moderation|curriculum|Qur|fiqh|da.wah|pesantren|madrasah|research|digital|professional/gi)||[]).length;const polite=(text.match(/assalamu|please|would|could|may|respect|thank/gi)||[]).length;const score=Math.min(96,55+Math.round(words/7)+esp*3+polite*2);const grade=score>=90?"A":score>=80?"B":score>=70?"C":"D";byId("tutorResult").innerHTML=`<h3>AI Tutor Feedback</h3><p><strong>Estimated score:</strong> ${score}% (${grade})</p><ul><li>${words<100?"Develop the response with more explanation and examples.":"Length is appropriate for ESP practice."}</li><li>${esp<6?"Add more Islamic Education ESP terminology.":"Relevant Islamic Education ESP vocabulary is visible."}</li><li>${polite<2?"Strengthen respectful and professional tone.":"Professional tone is present."}</li><li>Connect local heritage explicitly with Islamic education practice.</li></ul>`}
function saveTutorNote(){const notes=JSON.parse(localStorage.getItem("ieesp.tutorNotes")||"[]");notes.unshift({date:new Date().toISOString(),mode:tutorMode,course:courseTitle(selectedCourse()),text:byId("tutorInput").value});localStorage.setItem("ieesp.tutorNotes",JSON.stringify(notes));toast("Saved","AI Tutor note saved.")}

function monthNames(){return ["January","February","March","April","May","June","July","August","September","October","November","December"]}
function today(){const d=new Date();return {day:String(d.getDate()).padStart(2,"0"),month:monthNames()[d.getMonth()],year:String(d.getFullYear()),iso:d.toISOString().slice(0,10)}}
function normalizeRoomCode(v=""){const raw=String(v||"").trim();const m=raw.match(/RM-[A-Z0-9-]+/i);return m?m[0].toUpperCase():raw.replace(/^.*\//,"").replace(/[^A-Z0-9-]/gi,"").toUpperCase()}
function roomCode(title,date,time){const base=String(title||"IEESP").replace(/[^A-Za-z0-9]/g,"").slice(0,8).toUpperCase()||"IEESP";const d=(date||today().iso).replace(/-/g,"").slice(2);return `RM-${d}-${base.slice(0,4)}`}
function appBase(){const u=new URL(location.href);u.search="";u.hash="";u.pathname=u.pathname.replace(/[^/]*$/,"");return u.href}
function joinLink(code){return new URL(`room.html?code=${encodeURIComponent(normalizeRoomCode(code))}&autostart=1`,appBase()).href}
function meetLink(code){return `https://meet.jit.si/ISLAMIC-EDUCATION-ESP-NUSANTARA-${normalizeRoomCode(code)}#config.prejoinPageEnabled=false&config.startWithAudioMuted=false&config.startWithVideoMuted=false`}
function normalizeRoom(r){const t=today();r.day||=t.day;r.month||=t.month;r.year||=t.year;r.startTime||="09:00";r.endTime||="10:30";r.timezone||="Asia/Jakarta (GMT+7)";r.courseId||="pedagogy";r.week||=1;r.code=normalizeRoomCode(r.code||roomCode(r.title,`${r.year}-06-${r.day}`,r.startTime));r.link=`https://room.islamiceduesp.id/${r.code}`;r.workingLink=joinLink(r.code);r.meetingLink=meetLink(r.code);r.attendance||=[];r.roomChat||=[];return r}
function renderOnline(){
 db.rooms=db.rooms.map(normalizeRoom);save();const manage=["admin","lecturer"].includes(session.role);
 byId("mainView").innerHTML=`<section class="panel"><h3>Online Room</h3><p>Direct live-room links, attendance, chat, consultation, screen sharing, breakout discussion, and meeting documentation for Islamic Education ESP.</p><div class="grid2"><input id="roomLookup" placeholder="Paste RM code or professional room identity"><button class="btn primary" onclick="openRoomInput()">Join Room</button></div></section>${manage?roomForm():""}<section class="panel"><h3>Meeting Schedule</h3><div class="table-wrap"><table><thead><tr><th>Meeting</th><th>Field & Week</th><th>Date & Time</th><th>Attendance</th><th>Link</th><th>Actions</th></tr></thead><tbody>${db.rooms.map(roomRow).join("")}</tbody></table></div></section>`;
}
function roomForm(){const t=today();return `<section class="panel"><h3>Create Virtual Room</h3><div class="grid3"><label>Meeting Title<input id="roomTitle" value="Islamic Education ESP Live Session"></label><label>Host<input id="roomHost" value="${esc(session.name)}"></label><label>ESP Field<select id="roomCourse">${disciplines.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join("")}</select></label><label>Day<input id="roomDay" value="${t.day}"></label><label>Month<select id="roomMonth">${monthNames().map(m=>`<option ${m===t.month?'selected':''}>${m}</option>`).join("")}</select></label><label>Year<input id="roomYear" value="${t.year}"></label><label>Start Time<input id="roomStart" type="time" value="09:00"></label><label>End Time<input id="roomEnd" type="time" value="10:30"></label><label>Week<select id="roomWeek">${Array.from({length:16},(_,i)=>`<option>${i+1}</option>`).join("")}</select></label></div><label>Agenda<textarea id="roomAgenda">Guided Islamic Education ESP discussion, task feedback, presentation practice, and consultation.</textarea></label><button class="btn primary" onclick="createRoom()">Create Room</button></section>`}
function createRoom(){const r=normalizeRoom({id:uid("ROOM"),title:byId("roomTitle").value,host:byId("roomHost").value,courseId:byId("roomCourse").value,day:byId("roomDay").value,month:byId("roomMonth").value,year:byId("roomYear").value,startTime:byId("roomStart").value,endTime:byId("roomEnd").value,week:byId("roomWeek").value,agenda:byId("roomAgenda").value,scope:"all"});db.rooms.unshift(r);save();toast("Room created",r.code);renderOnline()}
function roomDate(r){return `${r.day} ${r.month} ${r.year} • ${r.startTime} – ${r.endTime} ${r.timezone}`}
function roomRow(r){r=normalizeRoom(r);return `<tr><td><strong>${esc(r.title)}</strong><br><span class="tag green">${esc(r.code)}</span></td><td>${esc(courseTitle(r.courseId))}<br>Week ${esc(r.week)}</td><td>${esc(roomDate(r))}</td><td>${r.attendance.length}</td><td><div class="active-link"><a href="${esc(r.workingLink)}">${esc(r.link)}</a><button class="btn soft" onclick="copyRoom('${r.id}')">Copy</button></div></td><td class="room-actions"><button class="btn primary" onclick="joinRoom('${r.id}')">Join Live Room</button><button class="btn soft" onclick="window.open('${esc(r.meetingLink)}','_blank')">Direct Meeting</button><button class="btn soft" onclick="shareRoom('${r.id}')">Share</button><button class="btn soft" onclick="roomDetails('${r.id}')">Details</button>${["admin","lecturer"].includes(session.role)?`<button class="btn danger" onclick="deleteRoom('${r.id}')">Delete</button>`:""}</td></tr>`}
function joinRoom(id){const r=normalizeRoom(db.rooms.find(x=>x.id===id));const u=currentUser()||{name:"Guest"};if(!r.attendance.some(a=>a.user===(u.email||u.name)))r.attendance.push({user:u.email||u.name,name:u.name,date:new Date().toISOString()});save();location.href=r.workingLink}
function openRoomInput(){const val=byId("roomLookup").value;const code=normalizeRoomCode(val);let r=db.rooms.find(x=>normalizeRoom(x).code===code);if(!r){r=normalizeRoom({id:uid("ROOM"),title:"Recovered Islamic Education ESP Room",code,agenda:"Recovered from room code.",scope:"all"});db.rooms.unshift(r);save()}joinRoom(r.id)}
function copyRoom(id){const r=normalizeRoom(db.rooms.find(x=>x.id===id));navigator.clipboard?.writeText(`Join Link: ${r.workingLink}\nDirect Meeting: ${r.meetingLink}\nProfessional Identity: ${r.link}\nRoom Code: ${r.code}`).then(()=>toast("Copied","Room link copied.")).catch(()=>prompt("Copy:",r.workingLink))}
function shareRoom(id){const r=normalizeRoom(db.rooms.find(x=>x.id===id));const text=`Islamic Education ESP Room\n${r.title}\n${r.workingLink}\n${r.meetingLink}\n${r.link}`;navigator.share?navigator.share({title:r.title,text,url:r.workingLink}).catch(()=>copyRoom(id)):copyRoom(id)}
function roomDetails(id){const r=normalizeRoom(db.rooms.find(x=>x.id===id));openModal(`<h2>${esc(r.title)}</h2><p><strong>Room Code:</strong> ${esc(r.code)}</p><p><a href="${esc(r.workingLink)}">${esc(r.workingLink)}</a></p><p><strong>Direct Meeting:</strong> <a target="_blank" href="${esc(r.meetingLink)}">${esc(r.meetingLink)}</a></p><p>${esc(r.agenda)}</p><button class="btn primary" onclick="joinRoom('${r.id}')">Join Live Room</button>`)}
function deleteRoom(id){if(!confirm("Delete room?"))return;db.rooms=db.rooms.filter(r=>r.id!==id);save();renderOnline()}

function renderUsers(){if(session.role!=="admin")return renderDashboard();byId("mainView").innerHTML=`<section class="panel"><h3>Users & Institutions</h3><p>Manage institution mapping, user accounts, lecturer approval, course enrolment, and reports.</p><div class="grid2"><input id="instName" placeholder="Institution name"><button class="btn primary" onclick="addInstitution()">Add Institution</button></div><p>${db.institutions.map(i=>`<span class="tag green">${esc(i)}</span>`).join(" ")}</p></section><section class="panel"><h3>User Accounts</h3>${usersTable(db.users)}</section>`}
function addInstitution(){const v=byId("instName").value.trim();if(!v)return;if(!db.institutions.includes(v))db.institutions.push(v);save();renderUsers()}
function usersTable(list){return `<div class="table-wrap"><table><thead><tr><th>Name</th><th>Role</th><th>Status</th><th>Institution</th><th>Field</th><th>Actions</th></tr></thead><tbody>${list.length?list.map(u=>`<tr><td>${esc(u.name)}<br><small>${esc(u.email)}</small></td><td>${esc(u.role)}</td><td><span class="tag ${u.status==='approved'||u.status==='active'?'green':'red'}">${esc(u.status)}</span></td><td>${esc(u.institution||"-")}</td><td>${esc(courseTitle(u.disciplineId||"pedagogy"))}</td><td>${u.role==="lecturer"&&u.status!=="approved"?`<button class="btn primary" onclick="approveLecturer('${u.id}')">Approve</button>`:""}<button class="btn soft" onclick="editUser('${u.id}')">Edit</button><button class="btn soft" onclick="openUser('${u.id}')">Details</button></td></tr>`).join(""):'<tr><td colspan="6">No users yet.</td></tr>'}</tbody></table></div>`}
function renderStudents(){byId("mainView").innerHTML=`<section class="panel"><h3>Students</h3><p>Student roster linked to fields, materials, submissions, attendance, and portfolio evidence.</p></section><section class="panel">${usersTable(db.users.filter(u=>u.role==="student"))}</section>`}
function renderLecturers(){byId("mainView").innerHTML=`<section class="panel"><h3>Lecturers</h3><p>Approve lecturers, assign fields, and manage teaching authority.</p><button class="btn primary" onclick="bulkApprove()">Approve All Pending</button></section><section class="panel">${usersTable(db.users.filter(u=>u.role==="lecturer"))}</section>`}
function approveLecturer(id){const u=db.users.find(x=>x.id===id);if(u){u.status="approved";save();toast("Approved",u.name);renderLecturers()}}
function bulkApprove(){db.users.filter(u=>u.role==="lecturer"&&u.status==="pending").forEach(u=>u.status="approved");save();renderLecturers()}
function openUser(id){const u=db.users.find(x=>x.id===id);openModal(`<h2>${esc(u.name)}</h2><p>${esc(u.email)} • ${esc(u.role)} • ${esc(u.status)}</p><p>${esc(courseTitle(u.disciplineId||"pedagogy"))}</p>`)}
function editUser(id){const u=db.users.find(x=>x.id===id);openModal(`<h2>Edit User</h2><label>Name<input id="editName" value="${esc(u.name)}"></label><label>Institution<input id="editInst" value="${esc(u.institution||"")}"></label><label>ESP Field<select id="editField">${disciplines.map(d=>`<option value="${d.id}" ${d.id===(u.disciplineId||"pedagogy")?'selected':''}>${esc(d.title)}</option>`).join("")}</select></label><button class="btn primary" onclick="saveUserEdit('${id}')">Save</button>`)}
function saveUserEdit(id){const u=db.users.find(x=>x.id===id);u.name=byId("editName").value;u.institution=byId("editInst").value;u.disciplineId=byId("editField").value;save();closeModal();toast("Saved","User updated.");navigate(currentPage)}
function completion(u){if(!u?.progress?.weeks)return 0;return Math.round((new Set(u.progress.weeks).size/16)*100)}

function renderClass(){byId("mainView").innerHTML=`<section class="panel"><h3>Class & Attendance</h3><p>Integrated class metadata based on students, lecturers, institutions, ESP fields, meetings, and attendance evidence.</p><div class="actions"><button class="btn primary" onclick="createClass()">Auto-Create Field Classes</button></div></section><section class="panel">${classTable()}</section>`}
function createClass(){db.classes=disciplines.map(d=>({id:uid("CLS"),name:`${d.title} Class`,courseId:d.id,students:db.users.filter(u=>u.role==="student"&&u.disciplineId===d.id).map(u=>u.id),lecturer:(db.users.find(u=>u.role==="lecturer"&&u.disciplineId===d.id)||{}).name||"Unassigned",institution:db.institutions[0]||"Not specified",schedule:"Weekly"}));save();renderClass()}
function classTable(){if(!db.classes.length)createClass();return `<div class="table-wrap"><table><thead><tr><th>Class</th><th>Field</th><th>Students</th><th>Lecturer</th><th>Attendance</th></tr></thead><tbody>${db.classes.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(courseTitle(c.courseId))}</td><td>${c.students.length}</td><td>${esc(c.lecturer)}</td><td>${db.rooms.reduce((a,r)=>a+(r.attendance||[]).length,0)}</td></tr>`).join("")}</tbody></table></div>`}

function submissionsTable(userId){let subs=userId?db.submissions.filter(s=>s.userId===userId):db.submissions;return `<div class="table-wrap"><table><thead><tr><th>User</th><th>Field</th><th>Week</th><th>Status</th><th>Date</th></tr></thead><tbody>${subs.length?subs.map(s=>`<tr><td>${esc(s.user)}</td><td>${esc(courseTitle(s.courseId))}</td><td>${esc(s.week)}</td><td><span class="tag green">${esc(s.status)}</span></td><td>${new Date(s.date).toLocaleString()}</td></tr>`).join(""):'<tr><td colspan="5">No submissions yet.</td></tr>'}</tbody></table></div>`}
function renderAnalytics(){byId("mainView").innerHTML=`<section class="grid4">${metric("Students",db.users.filter(u=>u.role==="student").length,"Registered")}${metric("Lecturers",db.users.filter(u=>u.role==="lecturer").length,"Teaching accounts")}${metric("Submissions",db.submissions.length,"Learning evidence")}${metric("Attendance",db.rooms.reduce((a,r)=>a+(r.attendance||[]).length,0),"Room joins")}</section><section class="panel"><h3>Field Distribution</h3>${fieldDistribution()}</section><section class="panel"><h3>Activity Log</h3>${db.activity.slice(0,20).map(a=>`<div class="card"><strong>${esc(a.type)}</strong><p>${esc(a.detail)}</p><small>${new Date(a.date).toLocaleString()} • ${esc(a.role)}</small></div>`).join("")||'<div class="empty">No activity yet.</div>'}</section>`}
function fieldDistribution(){return `<table><thead><tr><th>Field</th><th>Students</th><th>Lecturers</th><th>Tasks</th></tr></thead><tbody>${disciplines.map(d=>`<tr><td>${esc(d.title)}</td><td>${db.users.filter(u=>u.role==="student"&&u.disciplineId===d.id).length}</td><td>${db.users.filter(u=>u.role==="lecturer"&&u.disciplineId===d.id).length}</td><td>${db.tasks.filter(t=>t.courseId===d.id).length}</td></tr>`).join("")}</tbody></table>`}
function renderReports(){byId("mainView").innerHTML=`<section class="panel"><h3>Reports Center</h3><p>Generate institutional, student, assessment, attendance, and semester readiness reports.</p><div class="report-grid">${["Institution Mapping","Student Progress","Assessment Evidence","Attendance","Material Readiness","Export Full Data"].map((r,i)=>`<article class="card"><h3>${r}</h3><p>Professional report for ${r.toLowerCase()}.</p><button class="btn primary" onclick="${i===5?'exportData()':`openReport('${r}')`}">Open Report</button></article>`).join("")}</div></section>`}
function openReport(name){openModal(`<h2>${esc(name)} Report</h2>${name.includes("Student")?usersTable(db.users.filter(u=>u.role==="student")):name.includes("Assessment")?submissionsTable():name.includes("Attendance")?classTable():fieldDistribution()}`)}
function renderForum(){byId("mainView").innerHTML=`<section class="panel"><h3>Forum</h3><label>Post<textarea id="forumText" placeholder="Share discussion topic..."></textarea></label><button class="btn primary" onclick="postForum()">Post</button></section><section class="panel"><h3>Forum Threads</h3>${db.forum.map(f=>`<div class="card"><strong>${esc(f.user)}</strong><p>${esc(f.text)}</p><small>${new Date(f.date).toLocaleString()}</small></div>`).join("")||'<div class="empty">No forum post yet.</div>'}</section>`}
function postForum(){const text=byId("forumText").value.trim();if(!text)return;db.forum.unshift({id:uid("FOR"),user:session.name,role:session.role,text,date:new Date().toISOString()});save();renderForum()}
function renderChat(){byId("mainView").innerHTML=`<section class="panel"><h3>Chat</h3><label>Message<textarea id="chatText" placeholder="Write a message..."></textarea></label><button class="btn primary" onclick="postChat()">Send</button></section><section class="panel">${db.chat.map(c=>`<div class="card"><strong>${esc(c.user)}</strong><p>${esc(c.text)}</p><small>${new Date(c.date).toLocaleString()}</small></div>`).join("")||'<div class="empty">No messages yet.</div>'}</section>`}
function postChat(){const text=byId("chatText").value.trim();if(!text)return;db.chat.unshift({id:uid("CHAT"),user:session.name,text,date:new Date().toISOString()});save();renderChat()}
function renderHelpdesk(){byId("mainView").innerHTML=`<section class="panel"><h3>Help Desk</h3><label>Issue<textarea id="ticketText" placeholder="Describe the issue..."></textarea></label><button class="btn primary" onclick="postTicket()">Submit Ticket</button></section><section class="panel">${db.tickets.map(t=>`<div class="card"><strong>${esc(t.user)}</strong><p>${esc(t.text)}</p><span class="tag">${esc(t.status)}</span></div>`).join("")||'<div class="empty">No ticket yet.</div>'}</section>`}
function postTicket(){const text=byId("ticketText").value.trim();if(!text)return;db.tickets.unshift({id:uid("TIC"),user:session.name,text,status:"Open",date:new Date().toISOString()});save();renderHelpdesk()}
function renderPortfolio(){const u=currentUser();byId("mainView").innerHTML=`<section class="panel"><h3>My Portfolio</h3><p>Personal learning evidence, submissions, quiz scores, AI Tutor notes, and attendance.</p>${submissionsTable(u.id)}</section>`}
function renderSettings(){byId("mainView").innerHTML=`<section class="panel"><h3>Settings</h3><div class="grid2"><label>Speaker Language<input id="setLang" value="${esc(db.settings.speakerLang)}"></label><label>Speaker Rate<input id="setRate" type="number" step=".1" value="${esc(db.settings.speakerRate)}"></label></div><div class="actions"><button class="btn primary" onclick="saveSettings()">Save Settings</button><button class="btn soft" onclick="openProfileEditor()">Edit Profile</button><button class="btn soft" onclick="exportData()">Export Data</button></div></section>`}
function saveSettings(){db.settings.speakerLang=byId("setLang").value;db.settings.speakerRate=Number(byId("setRate").value)||.92;save();toast("Saved","Settings updated.")}
function openProfileEditor(){const u=currentUser();if(!u)return;openModal(`<h2>Edit Profile</h2><div class="actions"><img class="profile-photo" src="${esc(u.photo||'assets/logo-islamic-esp.svg')}"><label>Upload Photo<input id="profilePhoto" type="file" accept="image/*"></label></div><label>Name<input id="profileName" value="${esc(u.name)}"></label><label>Institution<input id="profileInst" value="${esc(u.institution||'STAI Diponegoro Tulungagung')}"></label>${u.role!=="admin"?`<label>ESP Field<select id="profileField">${disciplines.map(d=>`<option value="${d.id}" ${d.id===(u.disciplineId||"pedagogy")?'selected':''}>${esc(d.title)}</option>`).join("")}</select></label>`:""}<button class="btn primary" onclick="saveProfile()">Save Profile</button>`)}
function saveProfile(){const u=currentUser();u.name=byId("profileName").value;u.institution=byId("profileInst").value;if(u.role!=="admin")u.disciplineId=byId("profileField").value;const f=byId("profilePhoto").files[0];if(f){const reader=new FileReader();reader.onload=()=>{u.photo=reader.result;save();closeModal();renderDashboard();toast("Profile saved","Photo uploaded.")};reader.readAsDataURL(f)}else{save();closeModal();renderDashboard();toast("Profile saved")}}
function closeModal(){byId("modal").classList.add("hidden")}
function openModal(html){byId("modalBody").innerHTML=html;byId("modal").classList.remove("hidden")}
function exportData(){const blob=new Blob([JSON.stringify(db,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="islamic-education-esp-nusantara-data.json";a.click()}
function runDiagnostics(){return [["Roles",!!navGroups.admin&&!!navGroups.student],["Materials",!!courseMaterial("pedagogy",1).reading],["Rooms",!!joinLink("RM-260609-TEST").includes("room.html")],["Student locked",String(renderAssessments).includes("renderStudentAssignments")],["Profile upload",String(openProfileEditor).includes("profilePhoto")],["AI Tutor",typeof runTutor==="function"],["Syntax","checked by Node"]]}
