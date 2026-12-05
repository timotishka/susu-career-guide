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
  {code:"09.03.04",name:"Программная инженерия",inst:"Высшая школа электроники и компьютерных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]]},
  {code:"01.03.02",name:"Прикладная математика и информатика",inst:"Институт естественных и точных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]]},
  {code:"09.03.01",name:"Информатика и вычислительная техника",inst:"Высшая школа электроники и компьютерных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"10.03.01",name:"Информационная безопасность",inst:"Высшая школа электроники и компьютерных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"10.05.03",name:"Информационная безопасность автоматизированных систем",inst:"Высшая школа электроники и компьютерных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"02.03.02",name:"Фундаментальная информатика и информационные технологии",inst:"Институт естественных и точных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"01.03.01",name:"Математика",inst:"Институт естественных и точных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"27.03.04",name:"Управление в технических системах",inst:"Высшая школа электроники и компьютерных наук",cl:"it",req:["rus","math"],groups:[["inf","phys"]],check:true},
  // Engineering
  {code:"15.03.02",name:"Технологические машины и оборудование",inst:"Политехнический институт",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]]},
  {code:"13.03.02",name:"Электроэнергетика и электротехника",inst:"Политехнический институт",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]]},
  {code:"15.03.01",name:"Машиностроение",inst:"Политехнический институт",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"23.03.03",name:"Эксплуатация транспортно-технологических машин и комплексов",inst:"Политехнический институт",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"22.03.01",name:"Материаловедение и технологии материалов",inst:"Политехнический институт",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"18.03.01",name:"Химическая технология",inst:"Институт естественных и точных наук",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"11.03.01",name:"Радиотехника",inst:"Высшая школа электроники и компьютерных наук",cl:"eng",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"11.03.02",name:"Инфокоммуникационные технологии и системы связи",inst:"Высшая школа электроники и компьютерных наук",cl:"eng",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"12.03.01",name:"Приборостроение",inst:"Высшая школа электроники и компьютерных наук",cl:"eng",req:["rus","math"],groups:[["inf","phys"]],check:true},
  {code:"20.03.01",name:"Техносферная безопасность",inst:"Политехнический институт",cl:"eng",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"03.03.02",name:"Физика",inst:"Институт естественных и точных наук",cl:"eng",req:["rus","math","phys"],groups:[],check:true},
  // Economics
  {code:"38.03.02",name:"Менеджмент",inst:"Высшая школа экономики и управления",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]]},
  {code:"38.03.01",name:"Экономика",inst:"Высшая школа экономики и управления",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"38.03.05",name:"Бизнес-информатика",inst:"Высшая школа экономики и управления",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"38.03.03",name:"Управление персоналом",inst:"Высшая школа экономики и управления",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"38.03.04",name:"Государственное и муниципальное управление",inst:"Высшая школа экономики и управления",cl:"eco",req:["rus","math"],groups:[["inf","hist","soc","forl","geo"]],check:true},
  {code:"43.03.02",name:"Туризм",inst:"Институт спорта, туризма и сервиса",cl:"eco",req:["rus"],groups:[["hist","soc","forl","geo"]],check:true},
  // Law
  {code:"40.03.01",name:"Юриспруденция",inst:"Юридический институт",cl:"law",req:["rus"],groups:[["hist","soc","forl"]]},
  {code:"40.05.01",name:"Правовое обеспечение национальной безопасности",inst:"Юридический институт",cl:"law",req:["rus"],groups:[["hist","soc","forl"]],check:true},
  // Media
  {code:"42.03.02",name:"Журналистика",inst:"Институт медиа и социально-гуманитарных наук",cl:"media",req:["rus","lit"],groups:[],extra:"extra test"},
  {code:"42.03.01",name:"Реклама и связи с общественностью",inst:"Институт медиа и социально-гуманитарных наук",cl:"media",req:["rus"],groups:[["soc","forl","lit","hist"]],check:true},
  {code:"42.03.05",name:"Медиакоммуникации",inst:"Институт медиа и социально-гуманитарных наук",cl:"media",req:["rus"],groups:[["soc","forl","lit","hist"]],check:true},
  {code:"54.03.01",name:"Дизайн",inst:"Институт медиа и социально-гуманитарных наук",cl:"media",req:["rus"],groups:[],extra:"creative test",check:true},
  // Languages
  {code:"45.03.02",name:"Лингвистика",inst:"Институт лингвистики и международных коммуникаций",cl:"lang",req:["rus"],groups:[["soc","forl","lit","hist"]]},
  {code:"41.03.05",name:"Международные отношения",inst:"Институт лингвистики и международных коммуникаций",cl:"lang",req:["rus"],groups:[["hist","soc","forl"]],check:true},
  {code:"46.03.01",name:"История",inst:"Институт медиа и социально-гуманитарных наук",cl:"lang",req:["rus","hist"],groups:[["soc","forl","lit"]],check:true},
  {code:"44.03.05",name:"Педагогическое образование (с двумя профилями)",inst:"Институт медиа и социально-гуманитарных наук",cl:"lang",req:["rus"],groups:[["soc","forl","lit","hist","math","bio"]],check:true},
  // Life sciences
  {code:"37.05.01",name:"Клиническая психология",inst:"Высшая медико-биологическая школа",cl:"life",req:["rus","bio"],groups:[["math","chem"]]},
  {code:"31.05.01",name:"Лечебное дело",inst:"Высшая медико-биологическая школа",cl:"life",req:["rus","chem","bio"],groups:[],check:true},
  {code:"06.03.01",name:"Биология",inst:"Институт естественных и точных наук",cl:"life",req:["rus","bio"],groups:[["math","chem"]],check:true},
  {code:"04.03.01",name:"Химия",inst:"Институт естественных и точных наук",cl:"life",req:["rus","math","chem"],groups:[],check:true},
  {code:"37.03.01",name:"Психология",inst:"Высшая медико-биологическая школа",cl:"life",req:["rus","bio"],groups:[["math","chem","soc"]],check:true},
  {code:"05.03.06",name:"Экология и природопользование",inst:"Институт естественных и точных наук",cl:"life",req:["rus","bio"],groups:[["math","chem","geo"]],check:true},
  {code:"49.03.01",name:"Физическая культура",inst:"Институт спорта, туризма и сервиса",cl:"life",req:["rus","bio"],groups:[],extra:"sport test",check:true},
  // Architecture
  {code:"08.05.01",name:"Строительство уникальных зданий и сооружений",inst:"Архитектурно-строительный институт",cl:"arch",req:["rus","math"],groups:[["inf","phys","chem"]]},
  {code:"08.03.01",name:"Строительство",inst:"Архитектурно-строительный институт",cl:"arch",req:["rus","math"],groups:[["inf","phys","chem"]],check:true},
  {code:"07.03.01",name:"Архитектура",inst:"Архитектурно-строительный институт",cl:"arch",req:["rus"],groups:[],extra:"creative test",check:true},
  {code:"07.03.03",name:"Дизайн архитектурной среды",inst:"Архитектурно-строительный институт",cl:"arch",req:["rus"],groups:[],extra:"creative test",check:true}
];

const CLUSTERS = {
  it:{name:"IT and digital technology",
    desc:"You like computers, logic and new tools.",
    inst:["Higher School of Electronics and Computer Science","Institute of Natural and Exact Sciences"],
    dirs:["09.03.04 Программная инженерия","09.03.01 Информатика и вычислительная техника","10.03.01 Информационная безопасность"],
    skills:["Logic","Math","Patience","English for work"],
    jobs:["Programmer","Web developer","Tester","Data analyst"],
    career:"You can start as a junior. Then you can become a middle specialist. In 5 years you can be a senior."},
  eng:{name:"Engineering",
    desc:"You like machines, power and how things work.",
    inst:["Polytechnic Institute","Higher School of Electronics and Computer Science"],
    dirs:["15.03.02 Технологические машины и оборудование","13.03.02 Электроэнергетика и электротехника","15.03.01 Машиностроение"],
    skills:["Math","Physics","Drawing","Team work"],
    jobs:["Engineer","Technician","Machine designer","Electrician"],
    career:"You can start as an assistant engineer. Then you can lead a small team. In 5 years you can be a chief engineer."},
  eco:{name:"Business and economics",
    desc:"You like money, plans and teams.",
    inst:["Higher School of Economics and Management","Institute of Sport, Tourism and Service"],
    dirs:["38.03.02 Менеджмент","38.03.01 Экономика","38.03.03 Управление персоналом"],
    skills:["Counting","Talking","Planning","Leading people"],
    jobs:["Manager","Economist","HR specialist","Project assistant"],
    career:"You can start as an assistant. Then you can become a manager. In 5 years you can lead a team or a project."},
  law:{name:"Law",
    desc:"You like rules, fair play and talking.",
    inst:["Law Institute"],
    dirs:["40.03.01 Юриспруденция","40.05.01 Правовое обеспечение национальной безопасности"],
    skills:["Reading","Speaking","Attention","Honesty"],
    jobs:["Lawyer","Legal assistant","Company lawyer","Law adviser"],
    career:"You can start as a legal assistant. Then you can become a lawyer. In 5 years you can be a senior lawyer."},
  media:{name:"Media and design",
    desc:"You like stories, pictures and new ideas.",
    inst:["Institute of Media and Social Sciences and Humanities"],
    dirs:["42.03.02 Журналистика","42.03.01 Реклама и связи с общественностью","54.03.01 Дизайн"],
    skills:["Writing","Ideas","Taste","Social media"],
    jobs:["Journalist","Designer","PR specialist","Content maker"],
    career:"You can start as a junior writer or designer. Then you can make your own projects. In 5 years you can be an editor or art lead."},
  lang:{name:"Languages and people",
    desc:"You like other cultures and talking to people.",
    inst:["Institute of Linguistics and International Communication","Institute of Media and Social Sciences and Humanities"],
    dirs:["45.03.02 Лингвистика","41.03.05 Международные отношения","46.03.01 История"],
    skills:["Foreign languages","Listening","Culture","Teaching"],
    jobs:["Translator","Teacher","Guide","International assistant"],
    career:"You can start as a translator or assistant. Then you can work with clients. In 5 years you can lead projects."},
  life:{name:"Life sciences and health",
    desc:"You like people, nature and science.",
    inst:["Higher School of Medicine and Biology","Institute of Natural and Exact Sciences"],
    dirs:["37.05.01 Клиническая психология","31.05.01 Лечебное дело","06.03.01 Биология"],
    skills:["Biology","Care","Patience","Lab work"],
    jobs:["Doctor","Psychologist","Biologist","Lab assistant"],
    career:"You can start as a trainee. Then you can work as a specialist. In 5 years you can be an expert in your field."},
  arch:{name:"Architecture and building",
    desc:"You like cities, houses and drawing.",
    inst:["Institute of Architecture and Construction"],
    dirs:["08.05.01 Строительство уникальных зданий и сооружений","08.03.01 Строительство","07.03.01 Архитектура"],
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
