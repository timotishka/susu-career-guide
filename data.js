// ===== DATA (edit here) =====
const SUBJECTS = [
  {id:"rus",name:"Russian",min:40},{id:"math",name:"Math",min:40},{id:"inf",name:"Informatics",min:46},
  {id:"phys",name:"Physics",min:41},{id:"chem",name:"Chemistry",min:40},{id:"bio",name:"Biology",min:40},
  {id:"hist",name:"History",min:40},{id:"soc",name:"Social studies",min:45},{id:"forl",name:"Foreign language",min:40},
  {id:"lit",name:"Literature",min:40},{id:"geo",name:"Geography",min:40}
];
const ABIT_URL = "https://abit.susu.ru/";

// req = all needed; groups = need at least ONE from each group
// extra = extra test; check:true = not sure, verify on abit.susu.ru
const DIRECTIONS = [
  // IT
  {code:"09.03.04",name:"Software Engineering",inst:"Higher School of Electronics and Computer Science",cl:"it",req:["rus","math"],groups:[["inf","phys"]]},
  {code:"01.03.02",name:"Applied Mathematics and Computer Science",inst:"Institute of Natural and Exact Sciences",cl:"it",req:["rus","math"],groups:[["inf","phys"]]},
  {code:"09.03.01",name:"Computer Science and Engineering",inst:"Higher School of Electronics and Computer Science",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"10.03.01",name:"Information Security",inst:"Higher School of Electronics and Computer Science",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"10.05.03",name:"Information Security of Automated Systems",inst:"Higher School of Electronics and Computer Science",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"02.03.02",name:"Fundamental Informatics and Information Technology",inst:"Institute of Natural and Exact Sciences",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"01.03.01",name:"Mathematics",inst:"Institute of Natural and Exact Sciences",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"27.03.04",name:"Control in Technical Systems",inst:"Higher School of Electronics and Computer Science",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  // Engineering
  {code:"15.03.02",name:"Technological Machines and Equipment",inst:"Polytechnic Institute",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]]},
  {code:"13.03.02",name:"Electric Power and Electrical Engineering",inst:"Polytechnic Institute",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]]},
  {code:"15.03.01",name:"Mechanical Engineering",inst:"Polytechnic Institute",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"23.03.03",name:"Operation of Transport and Technological Machines and Complexes",inst:"Polytechnic Institute",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"22.03.01",name:"Materials Science and Materials Technology",inst:"Polytechnic Institute",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"18.03.01",name:"Chemical Technology",inst:"Institute of Natural and Exact Sciences",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"11.03.01",name:"Radio Engineering",inst:"Higher School of Electronics and Computer Science",cl:"eng",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"11.03.02",name:"Infocommunication Technologies and Communication Systems",inst:"Higher School of Electronics and Computer Science",cl:"eng",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"12.03.01",name:"Instrument Engineering",inst:"Higher School of Electronics and Computer Science",cl:"eng",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"20.03.01",name:"Technosphere Safety",inst:"Polytechnic Institute",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"03.03.02",name:"Physics",inst:"Institute of Natural and Exact Sciences",cl:"eng",req:["rus","math","phys"],groups:[],check:true},
  // Economics
  {code:"38.03.02",name:"Management",inst:"Higher School of Economics and Management",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]]},
  {code:"38.03.01",name:"Economics",inst:"Higher School of Economics and Management",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"38.03.05",name:"Business Informatics",inst:"Higher School of Economics and Management",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"38.03.03",name:"Human Resources Management",inst:"Higher School of Economics and Management",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"38.03.04",name:"State and Municipal Administration",inst:"Higher School of Economics and Management",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"43.03.02",name:"Tourism",inst:"Institute of Sport, Tourism and Service",cl:"eco",req:["rus"],groups:[["hist","soc","forl","geo"]],check:true},
  // Law
  {code:"40.03.01",name:"Law",inst:"Law Institute",cl:"law",req:["rus"],groups:[["hist","soc","forl"]]},
  {code:"40.05.01",name:"Legal Support of National Security",inst:"Law Institute",cl:"law",req:["rus"],groups:[["hist","soc","forl"]],check:true},
  // Media
  {code:"42.03.02",name:"Journalism",inst:"Institute of Media and Social Sciences and Humanities",cl:"media",req:["rus","lit"],groups:[],extra:"extra test"},
  {code:"42.03.01",name:"Advertising and Public Relations",inst:"Institute of Media and Social Sciences and Humanities",cl:"media",req:["rus"],groups:[["soc","forl","lit","hist"]],check:true},
  {code:"42.03.05",name:"Media Communications",inst:"Institute of Media and Social Sciences and Humanities",cl:"media",req:["rus"],groups:[["soc","forl","lit","hist"]],check:true},
  {code:"54.03.01",name:"Design",inst:"Institute of Media and Social Sciences and Humanities",cl:"media",req:["rus"],groups:[],extra:"creative test",check:true},
  // Languages
  {code:"45.03.02",name:"Linguistics",inst:"Institute of Linguistics and International Communication",cl:"lang",req:["rus"],groups:[["soc","forl","lit","hist"]]},
  {code:"41.03.05",name:"International Relations",inst:"Institute of Linguistics and International Communication",cl:"lang",req:["rus"],groups:[["hist","soc","forl"]],check:true},
  {code:"46.03.01",name:"History",inst:"Institute of Media and Social Sciences and Humanities",cl:"lang",req:["rus","hist"],groups:[["soc","forl","lit"]],check:true},
  {code:"44.03.05",name:"Pedagogical Education (Two Profiles)",inst:"Institute of Media and Social Sciences and Humanities",cl:"lang",req:["rus"],groups:[["soc","forl","lit","hist","math","bio"]],check:true},
  // Life sciences
  {code:"37.05.01",name:"Clinical Psychology",inst:"Higher School of Medicine and Biology",cl:"life",req:["rus","bio"],groups:[["math","chem"]]},
  {code:"31.05.01",name:"General Medicine",inst:"Higher School of Medicine and Biology",cl:"life",req:["rus","chem","bio"],groups:[],check:true},
  {code:"06.03.01",name:"Biology",inst:"Institute of Natural and Exact Sciences",cl:"life",req:["rus","bio"],groups:[["math","chem"]],check:true},
  {code:"04.03.01",name:"Chemistry",inst:"Institute of Natural and Exact Sciences",cl:"life",req:["rus","math","chem"],groups:[],check:true},
  {code:"37.03.01",name:"Psychology",inst:"Higher School of Medicine and Biology",cl:"life",req:["rus","bio"],groups:[["math","chem","soc"]],check:true},
  {code:"05.03.06",name:"Ecology and Environmental Management",inst:"Institute of Natural and Exact Sciences",cl:"life",req:["rus","bio"],groups:[["math","chem","geo"]],check:true},
  {code:"49.03.01",name:"Physical Education",inst:"Institute of Sport, Tourism and Service",cl:"life",req:["rus","bio"],groups:[],extra:"sport test",check:true},
  // Architecture
  {code:"08.05.01",name:"Construction of Unique Buildings and Structures",inst:"Institute of Architecture and Construction",cl:"arch",req:["rus","math"],groups:[["inf","phys","chem"]]},
  {code:"08.03.01",name:"Construction",inst:"Institute of Architecture and Construction",cl:"arch",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"07.03.01",name:"Architecture",inst:"Institute of Architecture and Construction",cl:"arch",req:["rus"],groups:[],extra:"creative test",check:true},
  {code:"07.03.03",name:"Architectural Environment Design",inst:"Institute of Architecture and Construction",cl:"arch",req:["rus"],groups:[],extra:"creative test",check:true}
];

const CLUSTERS = {
  it:{name:"IT and digital technology",
    desc:"You like computers, logic and new tools.",
    inst:["Higher School of Electronics and Computer Science","Institute of Natural and Exact Sciences"],
    dirs:["09.03.04 Software Engineering","09.03.01 Computer Science and Engineering","10.03.01 Information Security"],
    skills:["Logic","Math","Patience","English for work"],
    jobs:["Programmer","Web developer","Tester","Data analyst"],
    career:"You can start as a junior. Then you can become a middle specialist. In 5 years you can be a senior."},
  eng:{name:"Engineering",
    desc:"You like machines, power and how things work.",
    inst:["Polytechnic Institute","Higher School of Electronics and Computer Science"],
    dirs:["15.03.02 Technological Machines and Equipment","13.03.02 Electric Power and Electrical Engineering","15.03.01 Mechanical Engineering"],
    skills:["Math","Physics","Drawing","Team work"],
    jobs:["Engineer","Technician","Machine designer","Electrician"],
    career:"You can start as an assistant engineer. Then you can lead a small team. In 5 years you can be a chief engineer."},
  eco:{name:"Business and economics",
    desc:"You like money, plans and teams.",
    inst:["Higher School of Economics and Management","Institute of Sport, Tourism and Service"],
    dirs:["38.03.02 Management","38.03.01 Economics","38.03.03 Human Resources Management"],
    skills:["Counting","Talking","Planning","Leading people"],
    jobs:["Manager","Economist","HR specialist","Project assistant"],
    career:"You can start as an assistant. Then you can become a manager. In 5 years you can lead a team or a project."},
  law:{name:"Law",
    desc:"You like rules, fair play and talking.",
    inst:["Law Institute"],
    dirs:["40.03.01 Law","40.05.01 Legal Support of National Security"],
    skills:["Reading","Speaking","Attention","Honesty"],
    jobs:["Lawyer","Legal assistant","Company lawyer","Law adviser"],
    career:"You can start as a legal assistant. Then you can become a lawyer. In 5 years you can be a senior lawyer."},
  media:{name:"Media and design",
    desc:"You like stories, pictures and new ideas.",
    inst:["Institute of Media and Social Sciences and Humanities"],
    dirs:["42.03.02 Journalism","42.03.01 Advertising and Public Relations","54.03.01 Design"],
    skills:["Writing","Ideas","Taste","Social media"],
    jobs:["Journalist","Designer","PR specialist","Content maker"],
    career:"You can start as a junior writer or designer. Then you can make your own projects. In 5 years you can be an editor or art lead."},
  lang:{name:"Languages and people",
    desc:"You like other cultures and talking to people.",
    inst:["Institute of Linguistics and International Communication","Institute of Media and Social Sciences and Humanities"],
    dirs:["45.03.02 Linguistics","41.03.05 International Relations","46.03.01 History"],
    skills:["Foreign languages","Listening","Culture","Teaching"],
    jobs:["Translator","Teacher","Guide","International assistant"],
    career:"You can start as a translator or assistant. Then you can work with clients. In 5 years you can lead projects."},
  life:{name:"Life sciences and health",
    desc:"You like people, nature and science.",
    inst:["Higher School of Medicine and Biology","Institute of Natural and Exact Sciences"],
    dirs:["37.05.01 Clinical Psychology","31.05.01 General Medicine","06.03.01 Biology"],
    skills:["Biology","Care","Patience","Lab work"],
    jobs:["Doctor","Psychologist","Biologist","Lab assistant"],
    career:"You can start as a trainee. Then you can work as a specialist. In 5 years you can be an expert in your field."},
  arch:{name:"Architecture and building",
    desc:"You like cities, houses and drawing.",
    inst:["Institute of Architecture and Construction"],
    dirs:["08.05.01 Construction of Unique Buildings and Structures","08.03.01 Construction","07.03.01 Architecture"],
    skills:["Drawing","Math","Space thinking","Care for details"],
    jobs:["Architect","Builder-engineer","Site manager","Interior designer"],
    career:"You can start as a junior designer. Then you can lead a building project. In 5 years you can be a chief designer."}
};

// Each answer gives +2 points to one cluster
const QUIZ = [
  {q:"What do you want to do?",o:[["Work with computers.","it"],["Build and fix things.","eng"],["Help people.","life"],["Draw and design.","arch"]]},
  {q:"What is important for you in a job?",o:[["Good money.","eco"],["Helping people.","life"],["Creative work.","media"],["A stable job.","law"]]},
  {q:"How do you like to work?",o:[["Alone with data.","it"],["In a team.","eng"],["With people.","lang"],["With my hands.","arch"]]},
  {q:"What do you want to make better?",o:[["Technology.","it"],["Business.","eco"],["People's lives.","life"],["Cities and buildings.","arch"]]},
  {q:"What do you like to read?",o:[["News and stories.","media"],["Laws and rules.","law"],["Books in other languages.","lang"],["Science books.","life"]]},
  {q:"What is your strong side?",o:[["I count well.","eco"],["I speak well.","lang"],["I fix machines.","eng"],["I write well.","media"]]},
  {q:"Where do you want to work?",o:[["In an office with a laptop.","it"],["At a factory.","eng"],["In a court or a firm.","law"],["In a hospital or a lab.","life"]]},
  {q:"What project do you like?",o:[["Make an app.","it"],["Plan a company.","eco"],["Make a video or a poster.","media"],["Plan a new house.","arch"]]},
  {q:"What do you do in your free time?",o:[["Play or make games.","it"],["Draw or make models.","arch"],["Talk with new people.","lang"],["Walk in nature or do sport.","life"]]},
  {q:"Which school subject do you like?",o:[["Math and computer science.","it"],["Languages.","lang"],["History and social studies.","law"],["Biology and chemistry.","life"]]},
  {q:"Which problem do you like to solve?",o:[["A machine does not work.","eng"],["Two people have a fight.","law"],["A shop loses money.","eco"],["People do not know the news.","media"]]},
  {q:"What do you want people to say about you?",o:[["He builds good things.","eng"],["She leads a strong team.","eco"],["He is fair and honest.","law"],["She tells great stories.","media"]]}
];

// Last question. No points. Only a tip.
const QUIZ_MODE = {q:"How do you want to study?",o:[
  ["Full-time at university.","Full-time study can fit you. Ask about day programs."],
  ["Part-time or online.","Ask SUSU about part-time or online study."],
  ["I already work and want to change my job.","Ask SUSU about a second degree and short courses."]
]};
