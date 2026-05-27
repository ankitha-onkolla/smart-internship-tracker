// SAVE INTERNSHIP DETAILS
function saveInternship(event) {

event.preventDefault();

let company =
document.getElementById("company").value;

let role =
document.getElementById("role").value;

let date =
document.getElementById("deadline").value;

let time =
document.getElementById("time").value;

let status =
document.getElementById("status").value;

let resume =
document.getElementById("resume").files[0];


// STORE DATA
let internship = {

company: company,
role: role,
date: date,
time: time,
status: status

};

localStorage.setItem(
"internship",
JSON.stringify(internship)
);


// SHOW DATA
document.getElementById("dashboard").innerHTML = `

<div class="card">

<h3>${company}</h3>

<p><b>Role:</b> ${role}</p>

<p><b>Date:</b> ${date}</p>

<p><b>Time:</b> ${time}</p>

<p><b>Status:</b> ${status}</p>

</div>

`;


// RESUME CHECK
if(resume){

document.getElementById(
"resumeStatus"
).innerHTML =

"✅ Resume Uploaded Successfully";

}
else{

document.getElementById(
"resumeStatus"
).innerHTML =

"❌ Please Upload Resume";

}


// AI SUGGESTIONS
let suggestion = "";

if(role.toLowerCase().includes("developer")){

suggestion =
"💡 Learn React JS and build projects.";

}

else if(role.toLowerCase().includes("python")){

suggestion =
"💡 Practice Python and Flask.";

}

else if(role.toLowerCase().includes("data")){

suggestion =
"💡 Learn Power BI and Machine Learning.";

}

else{

suggestion =
"💡 Improve communication and coding skills.";

}

document.getElementById(
"aiSuggestion"
).innerHTML = suggestion;


// NOTIFICATION
showNotification(company,time);


// COUNTDOWN TIMER
startCountdown(date,time);

}



// NOTIFICATION FUNCTION
function showNotification(company,time){

if(Notification.permission==="granted"){

new Notification(
"⏰ Internship Reminder",
{

body:
company + " deadline at " + time,

icon:
"https://cdn-icons-png.flaticon.com/512/1048/1048953.png"

});

}

else if(Notification.permission!=="denied"){

Notification.requestPermission()
.then(permission=>{

if(permission==="granted"){

new Notification(
"⏰ Internship Reminder",
{

body:
company + " deadline at " + time

});

}

});

}

}



// COUNTDOWN TIMER
function startCountdown(date,time){

let countdown =
document.getElementById("countdown");

let targetDate =
new Date(date + " " + time).getTime();

let timer =
setInterval(function(){

let now = new Date().getTime();

let distance =
targetDate - now;

let days =
Math.floor(distance / (1000*60*60*24));

let hours =
Math.floor(
(distance % (1000*60*60*24))
/
(1000*60*60)
);

let minutes =
Math.floor(
(distance % (1000*60*60))
/
(1000*60)
);

let seconds =
Math.floor(
(distance % (1000*60))
/
1000
);

countdown.innerHTML =

"⏳ " +
days + "d " +
hours + "h " +
minutes + "m " +
seconds + "s ";


if(distance < 0){

clearInterval(timer);

countdown.innerHTML =
"🚨 Deadline Reached";

}

},1000);

}



// AI CHATBOT
function sendMessage(){

let input =
document.getElementById("userText")
.value.toLowerCase();

let chatArea =
document.getElementById("chatArea");

chatArea.innerHTML += `

<div class="msg">
<b>You:</b> ${input}
</div>

`;

let reply = "";

if(input.includes("resume")){

reply =
"Add certifications, skills and projects.";

}

else if(input.includes("developer")){

reply =
"Learn HTML CSS JavaScript React.";

}

else if(input.includes("python")){

reply =
"Practice Python Flask and ML.";

}

else if(input.includes("ai")){

reply =
"AI helps improve internship tracking.";

}

else if(input.includes("job")){

reply =
"Improve aptitude and communication.";

}

else if(input.includes("interview")){

reply =
"Prepare technical and HR questions.";

}

else if(input.includes("skills")){

reply =
"Learn DSA and real-time projects.";

}

else if(input.includes("internship")){

reply =
"Apply early and update resume.";

}

else{

let randomReplies = [

"Keep improving your coding skills.",

"Build more real-time projects.",

"Practice aptitude daily.",

"Update LinkedIn profile.",

"Add certifications to resume."

];

reply =
randomReplies[
Math.floor(
Math.random()*randomReplies.length
)
];

}

chatArea.innerHTML += `

<div class="msg">
<b>AI:</b> ${reply}
</div>

`;

document.getElementById("userText").value="";

}



// DARK MODE
function toggleDarkMode(){

document.body.classList.toggle("dark");

}



// SEARCH FUNCTION
function searchInternship(){

let input =
document.getElementById("search")
.value.toLowerCase();

let dashboard =
document.getElementById("dashboard");

if(
dashboard.innerText.toLowerCase()
.includes(input)
){

dashboard.style.display = "block";

}
else{

dashboard.style.display = "none";

}

}



// DELETE DATA
function deleteInternship(){

localStorage.removeItem("internship");

document.getElementById(
"dashboard"
).innerHTML = "";

alert("Deleted Successfully");

}



// LOAD SAVED DATA
window.onload = function(){

let saved =
JSON.parse(
localStorage.getItem("internship")
);

if(saved){

document.getElementById(
"dashboard"
).innerHTML = `

<div class="card">

<h3>${saved.company}</h3>

<p><b>Role:</b> ${saved.role}</p>

<p><b>Date:</b> ${saved.date}</p>

<p><b>Time:</b> ${saved.time}</p>

<p><b>Status:</b> ${saved.status}</p>

</div>

`;

}

}