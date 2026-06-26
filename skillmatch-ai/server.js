const express =
require(
"express"
);

const cors =
require(
"cors"
);

const app =
express();

app.use(
cors()
);

app.use(
express.json()
);

app.use(
express.static(
"./"
)
);

/* HEALTH */

app.get(
"/api/status",

(req,res)=>{

res.json({

app:
"SkillMatch AI",

version:
"V24",

status:
"running"

});

}
);

/* ANALYZE */

app.post(
"/api/analyze",

(req,res)=>{

const text =
req.body
?.resume
||
"";

const db=[

"html",
"css",
"javascript",
"react",
"python",
"java",
"sql"

];

const skills =
db.filter(
s=>

text
.toLowerCase()
.includes(
s
)

);

let jobs =
[
"General Role"
];

if(
skills.includes(
"react"
)
){

jobs=[
"Frontend Developer"
];

}

if(
skills.includes(
"python"
)
){

jobs=[
"Python Developer"
];

}

res.json({

skills,

jobs,

score:
Math.min(
skills.length*20,
100
)

});

}

);

const PORT =
3000;

app.listen(
PORT,

()=>{

console.log(

`Server Running:
http://localhost:${PORT}`

);

}
);