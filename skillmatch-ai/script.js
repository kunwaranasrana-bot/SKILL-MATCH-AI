let totalResumes = 0;

const history = [];

/* TAB */

function openTab(id){

document
.querySelectorAll("section")
.forEach(

s=>s.style.display="none"

);

document
.getElementById(id)
.style.display="block";

}

/* FILE */

document
.getElementById("resumeFile")
?.addEventListener(

"change",

function(){

document
.getElementById(
"fileName"
)
.innerHTML=

this.files[0]
?.name

||

"No file selected";

}

);

/* ANALYZE */

function analyzeResume(){

const output =
document.getElementById(
"output"
);

const file =
document.getElementById(
"resumeFile"
)
.files[0];

const text =
document
.getElementById(
"resumeText"
)
.value
.trim();

if(text){

processResume(
text
);

return;

}

if(file){

const reader =
new FileReader();

reader.onload=
e=>

processResume(
e.target.result
);

reader.readAsText(
file
);

return;

}

output.innerHTML=
"⚠️ Upload ya paste resume";

}

function processResume(text){

totalResumes++;

const skills =
extractSkills(
text
);

const jobs =
suggestJobs(
skills
);

const score =
Math.min(
skills.length*20,
100
);

document
.getElementById(
"resumeCount"
)
.innerHTML=
totalResumes;

document
.getElementById(
"skillCount"
)
.innerHTML=
skills.length;

history.push(
`Resume ${totalResumes}`
);

document
.getElementById(
"historyBox"
)
.innerHTML=
history.join(
"<br>"
);

document
.getElementById(
"output"
)
.innerHTML=

`

<h2>
✅ Analysis Complete
</h2>

<br>

<b>Skills</b>

<br>

${
skills.join(", ")
||
"None"
}

<br><br>

<b>Career</b>

<br>

${jobs.join(", ")}

<br><br>

<b>Score</b>

<br>

${score}/100

`;

}

/* SKILLS */

function extractSkills(text){

const db=[

"html",
"css",
"javascript",
"react",
"node",
"python",
"java",
"c++",
"sql",
"figma",
"excel"

];

return db.filter(

s=>

text
.toLowerCase()
.includes(
s
)

);

}

/* JOB */

function suggestJobs(skills){

if(

skills.includes(
"react"
)

||

skills.includes(
"javascript"
)

){

return[
"Frontend Developer",
"Web Developer"
];

}

if(

skills.includes(
"python"
)

){

return[
"Python Developer",
"AI Engineer"
];

}

if(

skills.includes(
"figma"
)

){

return[
"UI UX Designer"
];

}

return[
"General Candidate"
];

}

/* CHAT */

function askAI(){

const q =

document
.getElementById(
"question"
)
.value;

document
.getElementById(
"output"
)
.innerHTML=

`
💬 Career Advice

<br><br>

Learn projects,
improve resume,
keep practicing.

<br><br>

Question:

${q}
`;

}
