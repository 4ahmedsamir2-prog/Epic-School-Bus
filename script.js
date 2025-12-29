// =============== GLOBAL DATA =================
let students = JSON.parse(localStorage.getItem("students")) || [];
let drivers = JSON.parse(localStorage.getItem("drivers")) || [];

// =============== LOADING PAGE =================
window.addEventListener("load", ()=>{
    setTimeout(()=>{
        document.getElementById("loadingPage").style.display="none";
        document.getElementById("loginForm").style.display="flex";
    },2000);
});

// =============== DARK MODE =================
const darkBtn = document.getElementById("darkModeBtn");
darkBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
    const popup = document.getElementById("darkPopup");
    popup.innerText = document.body.classList.contains("dark-mode") ? "🌙 Dark Mode Activated" : "☀️ Light Mode Activated";
    popup.classList.add("show");
    setTimeout(()=>{ popup.classList.remove("show"); },2000);
});

// =============== EYE ANIMATION =================
const pupils = document.querySelectorAll(".pupil");
document.addEventListener("mousemove", e=>{
    pupils.forEach(pupil=>{
        const eye = pupil.parentElement;
        const rect = eye.getBoundingClientRect();
        const eyeX = rect.left+rect.width/2;
        const eyeY = rect.top+rect.height/2;
        const dx = e.clientX-eyeX;
        const dy = e.clientY-eyeY;
        const angle = Math.atan2(dy, dx);
        const radius = 12;
        pupil.style.transform=`translate(${Math.cos(angle)*radius}px, ${Math.sin(angle)*radius}px)`;
    });
});

// =============== LOGIN =================
function submitFullForm(){
    document.querySelector('.form-container').classList.add('slide-up');
    setTimeout(()=>{
        document.getElementById("loginForm").style.display="none";
        document.getElementById("rolePage").style.display="flex";
    },1000);
}

// =============== NAVIGATION =================
function hideAll(){
    document.getElementById("studentsSection").style.display="none";
    document.getElementById("driversSection").style.display="none";
    document.getElementById("creatorSection").style.display="none";
    document.getElementById("finalDashboard").style.display="none";
}

function openSection(role){
    hideAll();
    document.getElementById("rolePage").style.display="none";
    if(role==="student") document.getElementById("studentsSection").style.display="block";
    if(role==="driver") document.getElementById("driversSection").style.display="block";
    if(role==="creator") document.getElementById("creatorSection").style.display="block";
}

function backToRolePage(){
    hideAll();
    document.getElementById("rolePage").style.display="flex";
    document.getElementById("rolePage").scrollIntoView({behavior:"smooth"});
}

// =============== ADD STUDENT =================
function addStudent(btn){
    const name = document.getElementById("studentName").value;
    const phone = document.getElementById("studentPhone").value;
    const grade = document.getElementById("studentGrade").value;
    const email = document.getElementById("studentEmail").value;
    const location = document.getElementById("studentLocation").value;
    if(!name||!phone||!grade||!location){ alert("املأ كل بيانات الطالب"); return; }
    let student = {name, phone, grade, email, location, bus:"", driver:""};
    const driver = drivers.find(d=>d.location===location);
    if(driver){ student.driver=driver.name; student.bus=driver.bus; driver.students.push(name);}
    students.push(student);
    saveData();
    clearStudentForm();
    playAddAnimation(btn,"studentSaved");
    showDashboard();
}

// =============== ADD DRIVER =================
function addDriver(btn){
    const name = document.getElementById("driverName").value;
    const phone = document.getElementById("driverPhone").value;
    const bus = document.getElementById("busNumber").value;
    const location = document.getElementById("driverLocation").value;
    if(!name||!phone||!bus||!location){ alert("املأ كل بيانات السواق"); return; }
    let driver = {name, phone, bus, location, students:[]};
    drivers.push(driver);
    students.forEach(s=>{
        if(s.location===location&&!s.driver){ s.driver=name; s.bus=bus; driver.students.push(s.name); }
    });
    saveData();
    clearDriverForm();
    playAddAnimation(btn,"driverSaved");
    showDashboard();
}

// =============== DASHBOARD =================
function showDashboard(){
    hideAll();
    document.getElementById("finalDashboard").style.display="block";
    updateDashboard();
    document.getElementById("finalDashboard").scrollIntoView({behavior:"smooth"});
}

function updateDashboard(){
    document.getElementById("totalStudents").innerText = students.length;
    document.getElementById("totalDrivers").innerText = drivers.length;

    const dashboardStudentsBody=document.getElementById("dashboardStudentsBody");
    dashboardStudentsBody.innerHTML="";
    students.forEach((s,i)=>{
        dashboardStudentsBody.innerHTML+=`<tr onclick="openProfile(${i},'student')">
        <td>${s.name}</td><td>${s.grade}</td><td>${s.bus||'—'}</td><td>${s.driver||'—'}</td></tr>`;
    });

    const dashboardDriversBody=document.getElementById("dashboardDriversBody");
    dashboardDriversBody.innerHTML="";
    drivers.forEach((d,i)=>{
        dashboardDriversBody.innerHTML+=`<tr onclick="openProfile(${i},'driver')">
        <td>${d.name}</td><td>${d.bus}</td><td>${d.students.join(", ")||'—'}</td></tr>`;
    });
}

// =============== PROFILE POPUP =================
function openProfile(index,type){
    const popup=document.getElementById("profilePopup");
    popup.classList.add("show");
    let profile = type==="student"?students[index]:drivers[index];
    document.getElementById("profileName").innerText=profile.name;
    document.getElementById("profilePhone").innerText="Phone: "+profile.phone;
    document.getElementById("profileEmail").innerText=profile.email? "Email: "+profile.email:"";
    document.getElementById("profileGrade").innerText=profile.grade? "Grade: "+profile.grade:"";
    document.getElementById("profileBus").innerText=profile.bus? "Bus: "+profile.bus:"";
    document.getElementById("profileDriver").innerText=profile.driver? "Driver: "+profile.driver:"";
}
function closeProfilePopup(){ document.getElementById("profilePopup").classList.remove("show"); }

// =============== ADD ANIMATION =================
function playAddAnimation(button,savedId){
    button.classList.add("add-success");
    const check=document.createElement("div"); check.className="success-check"; check.innerText="✔";
    button.parentElement.appendChild(check);
    setTimeout(()=>{ button.classList.remove("add-success"); check.remove(); },800);
    showSavedMessage(savedId);
}
function showSavedMessage(id){ const el=document.getElementById(id); el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),1500); }

// =============== HELPERS =================
function clearStudentForm(){
    document.getElementById("studentName").value="";
    document.getElementById("studentPhone").value="";
    document.getElementById("studentGrade").value="";
    document.getElementById("studentEmail").value="";
    document.getElementById("studentLocation").value="";
}
function clearDriverForm(){
    document.getElementById("driverName").value="";
    document.getElementById("driverPhone").value="";
    document.getElementById("busNumber").value="";
    document.getElementById("driverLocation").value="";
}
function saveData(){
    localStorage.setItem("students",JSON.stringify(students));
    localStorage.setItem("drivers",JSON.stringify(drivers));
}

// =============== INIT =================
updateDashboard();
