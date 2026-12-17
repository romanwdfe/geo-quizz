
// =====================================
// GEO QUIZ - 10 QUIZ SPIELE
// =====================================

let difficulty = "";
let currentQuiz = null;
let questionIndex = 0;
let selectedAnswer = null;
let score = 0;
let correctCount = 0;
let answered = false;

const levels = {
 noob: {points:10, name:"NOOB", hint:true},
 pro: {points:20, name:"PRO", hint:false},
 hacker: {points:30, name:"HACKER", hint:false}
};

// type: mc = ankreuzen
// type: text = selbst schreiben

const quizzes = [
{
 title:"Beleuchtungszonen der Erde",
 icon:"☀️",
 questions:[
  {type:"mc",q:"Wie viele Beleuchtungszonen gibt es auf der Erde?",o:["3","5","7","2"],a:1,h:"Denke an die heiße, die gemäßigten und die kalten Bereiche.",e:"Es gibt fünf Beleuchtungszonen: eine heiße, zwei gemäßigte und zwei kalte Zonen."},
  {type:"text",q:"Wie heißt die Zone rund um den Äquator?",a:["tropenzone","heiße zone","tropen"],h:"Dort steht die Sonne besonders hoch.",e:"Sie heißt Tropenzone oder heiße Zone."},
  {type:"mc",q:"Wo liegen die Polargebiete?",o:["Am Äquator","An den Polen","Am Wendekreis","In der Sahara"],a:1,h:"Denk an Nordpol und Südpol.",e:"Die kalten Beleuchtungszonen liegen rund um Nordpol und Südpol."},
  {type:"text",q:"Wie heißen die beiden Breitenkreise bei 23,5° Nord und Süd?",a:["wendekreise","nördlicher wendekreis und südlicher wendekreis","kreise der wendekreise"],h:"Sie begrenzen die Tropen.",e:"Sie heißen nördlicher und südlicher Wendekreis."}
 ]
},
{
 title:"Die Tropen",
 icon:"🌴",
 questions:[
  {type:"mc",q:"Wo befinden sich die Tropen?",o:["Zwischen den Wendekreisen","Zwischen den Polen","Nur in Europa","Nördlich des Polarkreises"],a:0,h:"Sie liegen rund um den Äquator.",e:"Die Tropen liegen zwischen dem nördlichen und südlichen Wendekreis."},
  {type:"text",q:"Wie heißt die Linie bei 0° geografischer Breite?",a:["äquator","der äquator","0 grad breite"],h:"Sie teilt die Erde in Nord- und Südhalbkugel.",e:"Das ist der Äquator."},
  {type:"mc",q:"Wie ist das Klima in vielen tropischen Gebieten?",o:["Immer eisig","Ganzjährig warm","Immer trocken","Immer schneereich"],a:1,h:"Dort steht die Sonne oft hoch.",e:"In vielen tropischen Gebieten ist es ganzjährig warm."},
  {type:"text",q:"Wie nennt man den Wechsel von Regen- und Trockenzeit?",a:["jahreszeiten der tropen","regen und trockenzeit","wechsel von regenzeit und trockenzeit"],h:"Es gibt eine feuchte und eine trockene Zeit.",e:"Man spricht von Regenzeit und Trockenzeit."}
 ]
},
{
 title:"Klima und Wetter",
 icon:"🌦️",
 questions:[
  {type:"mc",q:"Was beschreibt das Wetter?",o:["Den Zustand der Atmosphäre zu einem bestimmten Zeitpunkt","Das Klima von 100 Jahren","Nur die Temperatur","Die Vegetation"],a:0,h:"Wetter kann sich täglich ändern.",e:"Wetter beschreibt den aktuellen oder kurzfristigen Zustand der Atmosphäre."},
  {type:"text",q:"Wie nennt man den durchschnittlichen Wetterzustand über einen langen Zeitraum?",a:["klima","das klima","klima über einen langen zeitraum"],h:"Es beginnt mit K.",e:"Das nennt man Klima."},
  {type:"mc",q:"Über welchen Zeitraum wird das Klima üblicherweise berechnet?",o:["1 Tag","1 Woche","30 Jahre","1 Monat"],a:2,h:"Es ist ein längerer Zeitraum.",e:"Klimamittelwerte werden üblicherweise über 30 Jahre berechnet."},
  {type:"text",q:"Nenne einen wichtigen Klimafaktor.",a:["breitengrad","höhenlage","meeresnähe","meeresströmung","relief","lage zum meer"],h:"Zum Beispiel: Wie weit ein Ort vom Meer entfernt liegt.",e:"Mögliche Antworten: geografische Breite, Höhenlage, Meeresnähe oder Meeresströmungen."}
 ]
},
{
 title:"Klima- und Vegetationszonen",
 icon:"🌳",
 questions:[
  {type:"mc",q:"Was bedeutet Vegetation?",o:["Die Tierwelt","Die Pflanzenwelt eines Gebietes","Das Wetter","Die Bodenfarbe"],a:1,h:"Es geht um Pflanzen.",e:"Vegetation bezeichnet die Pflanzenwelt eines Gebietes."},
  {type:"text",q:"Wie nennt man Gebiete mit ähnlichen klimatischen Bedingungen?",a:["klimazonen","klimazone","klimatische zonen"],h:"Das Wort steht bereits im Quiznamen.",e:"Das sind Klimazonen."},
  {type:"mc",q:"Welche Vegetation ist typisch für sehr trockene Gebiete?",o:["Regenwald","Mooswald","Wüstenvegetation","Dichter Laubwald"],a:2,h:"Dort wachsen nur wenige Pflanzen.",e:"In Wüsten wachsen nur wenige, an Trockenheit angepasste Pflanzen."},
  {type:"text",q:"Was beeinflusst die Vegetation besonders stark?",a:["klima","temperatur und niederschlag","niederschlag und temperatur","wasser und wärme"],h:"Denke an Wärme und Wasser.",e:"Vor allem Temperatur und Niederschlag beeinflussen die Vegetation."}
 ]
},
{
 title:"Vegetationszonen Afrikas",
 icon:"🦁",
 questions:[
  {type:"mc",q:"Welche Vegetationszone liegt rund um den Äquator in Afrika?",o:["Wüste","Tropischer Regenwald","Tundra","Hartlaubvegetation"],a:1,h:"Dort gibt es viel Regen.",e:"Rund um den Äquator liegt der tropische Regenwald."},
  {type:"text",q:"Wie heißt die große Graslandschaft Afrikas mit einzelnen Bäumen?",a:["savanne","die savanne","tropische savanne"],h:"Dort leben zum Beispiel Giraffen und Zebras.",e:"Sie heißt Savanne."},
  {type:"mc",q:"Welche Wüste liegt im Norden Afrikas?",o:["Gobi","Atacama","Sahara","Kalahari"],a:2,h:"Sie ist eine der größten heißen Wüsten der Erde.",e:"Im Norden Afrikas liegt die Sahara."},
  {type:"text",q:"Nenne eine Vegetationszone südlich der Sahara.",a:["savanne","regenwald","steppe","tropischer regenwald","dornsavanne","trockensavanne","feuchtsavanne"],h:"Dort gibt es Grasland mit Bäumen.",e:"Zum Beispiel die Savanne."}
 ]
},
{
 title:"Der tropische Regenwald",
 icon:"🌧️",
 questions:[
  {type:"mc",q:"Wie ist das Klima im tropischen Regenwald?",o:["Kalt und trocken","Ganzjährig warm und feucht","Heiß und ohne Regen","Sehr wechselhaft mit Schnee"],a:1,h:"Dort regnet es sehr viel.",e:"Es ist ganzjährig warm und feucht."},
  {type:"text",q:"Wie nennt man die obere Schicht eines Regenwaldes?",a:["baumkronenschicht","kronenschicht","obere baumschicht"],h:"Sie besteht aus den Kronen der höchsten Bäume.",e:"Das ist die Baumkronenschicht."},
  {type:"mc",q:"Welche Gefahr bedroht den tropischen Regenwald?",o:["Abholzung","Zu viel Schnee","Frost","Eisberge"],a:0,h:"Menschen fällen viele Bäume.",e:"Eine große Gefahr ist die Abholzung."},
  {type:"text",q:"Wie nennt man die große Vielfalt an Tier- und Pflanzenarten?",a:["biodiversität","artenvielfalt","biologische vielfalt"],h:"Es geht um die Vielfalt der Arten.",e:"Das nennt man Biodiversität oder Artenvielfalt."}
 ]
},
{
 title:"Die Savanne",
 icon:"🦒",
 questions:[
  {type:"mc",q:"Was ist typisch für die Savanne?",o:["Dichter Regenwald überall","Grasflächen mit einzelnen Bäumen","Ewiges Eis","Keine Pflanzen"],a:1,h:"Denk an Gras und vereinzelte Bäume.",e:"Die Savanne ist eine Graslandschaft mit einzelnen Bäumen und Sträuchern."},
  {type:"text",q:"Wie heißt die Savanne mit besonders viel Gras und einigen Bäumen?",a:["feuchtsavanne","feuchte savanne"],h:"Sie bekommt vergleichsweise viel Regen.",e:"Das ist die Feuchtsavanne."},
  {type:"mc",q:"Wann ist in der Savanne häufig Trockenzeit?",o:["Wenn es längere Zeit wenig regnet","Wenn es täglich schneit","Wenn es immer regnet","Nur nachts"],a:0,h:"In dieser Zeit fehlt Regen.",e:"In der Trockenzeit fällt wenig oder kein Regen."},
  {type:"text",q:"Nenne ein typisches Savannentier.",a:["löwe","elefant","giraffe","zebra","antilope","gepard","hyäne"],h:"Zum Beispiel ein Tier mit langen Beinen und Hals.",e:"Zum Beispiel Löwe, Elefant, Giraffe oder Zebra."}
 ]
},
{
 title:"Die Wüste",
 icon:"🏜️",
 questions:[
  {type:"mc",q:"Was ist das wichtigste Merkmal einer Wüste?",o:["Sehr wenig Niederschlag","Immer Schnee","Sehr viele Flüsse","Täglicher Starkregen"],a:0,h:"Es geht vor allem um fehlendes Wasser.",e:"Wüsten erhalten sehr wenig Niederschlag."},
  {type:"text",q:"Wie nennt man Pflanzen, die an große Trockenheit angepasst sind?",a:["xerophyten","trockenpflanzen","trockenheitsangepasste pflanzen"],h:"Der Fachbegriff beginnt mit X.",e:"Sie heißen Xerophyten."},
  {type:"mc",q:"Welche Anpassung hilft Kamelen in trockenen Gebieten?",o:["Sie brauchen ständig Wasser","Sie können mit Wassermangel gut umgehen","Sie leben im Eis","Sie können fliegen"],a:1,h:"Sie sind an das Leben in der Wüste angepasst.",e:"Kamele sind gut an Trockenheit und große Temperaturschwankungen angepasst."},
  {type:"text",q:"Wie nennt man eine fruchtbare Stelle in einer Wüste mit Wasser?",a:["oase","die oase"],h:"Dort kann man Pflanzen anbauen.",e:"Das ist eine Oase."}
 ]
},
{
 title:"Tageszeitenklima",
 icon:"🌞",
 questions:[
  {type:"mc",q:"Was ist typisch für das Tageszeitenklima?",o:["Unterschiede zwischen Tag und Nacht sind groß","Nur Sommer und Winter unterscheiden sich","Es schneit jeden Tag","Es gibt keine Temperaturunterschiede"],a:0,h:"Hier sind die Unterschiede innerhalb eines Tages wichtig.",e:"Beim Tageszeitenklima sind die Unterschiede zwischen Tag und Nacht besonders wichtig."},
  {type:"text",q:"In welcher Klimazone ist das Tageszeitenklima typisch?",a:["tropen","tropische zone","tropenzone"],h:"Dort ist es das ganze Jahr warm.",e:"Das Tageszeitenklima ist typisch für die Tropen."},
  {type:"mc",q:"Was ist in vielen tropischen Gebieten größer?",o:["Der Unterschied zwischen Tag und Nacht","Der Unterschied zwischen Sommer und Winter","Der Unterschied zwischen zwei Jahrhunderten","Kein Unterschied"],a:0,h:"Vergleiche Tag und Nacht mit den Jahreszeiten.",e:"Oft sind die täglichen Temperaturschwankungen größer als die jährlichen."},
  {type:"text",q:"Wie heißt das Klima, bei dem die Jahreszeiten besonders wichtig sind?",a:["jahreszeitenklima","jahreszeitliches klima"],h:"Es ist das Gegenstück zum Tageszeitenklima.",e:"Das nennt man Jahreszeitenklima."}
 ]
},
{
 title:"Großes Geografie-Finale",
 icon:"🏆",
 questions:[
  {type:"mc",q:"Welche Zone liegt zwischen den beiden Wendekreisen?",o:["Kalte Zone","Tropische Zone","Gemäßigte Zone","Polarzone"],a:1,h:"Sie liegt rund um den Äquator.",e:"Die Tropen liegen zwischen den Wendekreisen."},
  {type:"text",q:"Wie heißt die größte Wüste Afrikas?",a:["sahara","die sahara"],h:"Sie liegt im Norden Afrikas.",e:"Die Sahara."},
  {type:"mc",q:"Was ist der Unterschied zwischen Wetter und Klima?",o:["Es gibt keinen","Wetter ist kurzfristig, Klima langfristig","Klima ist nur Regen","Wetter dauert 30 Jahre"],a:1,h:"Ein Begriff beschreibt den heutigen Zustand, der andere einen langen Zeitraum.",e:"Wetter ist kurzfristig, Klima beschreibt durchschnittliche Bedingungen über einen langen Zeitraum."},
  {type:"text",q:"Welche Vegetationszone ist besonders artenreich und liegt am Äquator?",a:["tropischer regenwald","regenwald","tropenwald","tropischer tropenwald"],h:"Dort ist es warm und feucht.",e:"Der tropische Regenwald."}
 ]
}
];

// =====================================
// AUSWAHL
// =====================================

function chooseLevel(level,button){
 difficulty=level;
 document.querySelectorAll(".level").forEach(b=>b.classList.remove("selected"));
 button.classList.add("selected");

 const descriptions={
  noob:"Du bekommst Tipps und 10 Punkte pro richtiger Antwort.",
  pro:"Keine Tipps und 20 Punkte pro richtiger Antwort.",
  hacker:"Keine Tipps, strengere Textprüfung und 30 Punkte pro richtiger Antwort."
 };

 document.getElementById("levelInfo").textContent=descriptions[level];
 document.getElementById("continueBtn").disabled=false;
}

function showQuizzes(){
 if(!difficulty)return;
 hideAll();
 document.getElementById("selection").classList.remove("hidden");

 const list=document.getElementById("quizList");
 list.innerHTML="";

 quizzes.forEach((quiz,index)=>{
  const button=document.createElement("button");
  button.className="quizcard";
  button.innerHTML=`${quiz.icon} ${index+1}. ${quiz.title}<span>${quiz.questions.length} Fragen · ${levels[difficulty].name}</span>`;
  button.onclick=()=>startQuiz(index);
  list.appendChild(button);
 });
}

// =====================================
// QUIZ STARTEN
// =====================================

function startQuiz(index){
 currentQuiz=quizzes[index];
 questionIndex=0;
 score=0;
 correctCount=0;
 hideAll();
 document.getElementById("game").classList.remove("hidden");
 showQuestion();
}

function showQuestion(){
 const q=currentQuiz.questions[questionIndex];
 selectedAnswer=null;
 answered=false;

 document.getElementById("quizTitle").textContent=currentQuiz.title;
 document.getElementById("questionNumber").textContent=
  `Frage ${questionIndex+1}/${currentQuiz.questions.length}`;
 document.getElementById("points").textContent=`⭐ ${score} Punkte`;
 document.getElementById("questionText").textContent=q.q;

 const percent=(questionIndex/currentQuiz.questions.length)*100;
 document.getElementById("progressBar").style.width=percent+"%";

 const hint=document.getElementById("questionHint");
 hint.textContent=(levels[difficulty].hint && q.h)?"💡 Tipp: "+q.h:"";

 const area=document.getElementById("answerArea");
 area.innerHTML="";

 if(q.type==="mc"){
  q.o.forEach((option,index)=>{
   const button=document.createElement("button");
   button.className="answer";
   button.textContent=String.fromCharCode(65+index)+") "+option;
   button.onclick=()=>{
    if(answered)return;
    selectedAnswer=index;
    area.querySelectorAll("button").forEach(b=>b.classList.remove("chosen"));
    button.classList.add("chosen");
   };
   area.appendChild(button);
  });
 }else{
  const input=document.createElement("input");
  input.type="text";
  input.id="writtenAnswer";
  input.placeholder="Deine Antwort hier eingeben ...";
  input.autocomplete="off";
  area.appendChild(input);
 }

 document.getElementById("feedback").classList.add("hidden");
 document.getElementById("checkBtn").classList.remove("hidden");
 document.getElementById("nextBtn").classList.add("hidden");
}

// =====================================
// ANTWORT PRÜFEN
// =====================================

function normalize(text){
 return text.toLowerCase()
  .trim()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"")
  .replace(/[.,!?;:]/g,"")
  .replace(/\s+/g," ");
}

function checkAnswer(){
 if(answered)return;

 const q=currentQuiz.questions[questionIndex];
 let correct=false;
 let given="";

 if(q.type==="mc"){
  if(selectedAnswer===null){
   alert("Bitte wähle zuerst eine Antwort aus!");
   return;
  }
  correct=selectedAnswer===q.a;
  given=q.o[selectedAnswer];
 }else{
  given=document.getElementById("writtenAnswer").value.trim();
  if(!given){
   alert("Bitte schreibe zuerst eine Antwort!");
   return;
  }

  const user=normalize(given);
  correct=q.a.some(answer=>{
   const accepted=normalize(answer);
   if(difficulty==="hacker")return user===accepted;
   if(difficulty==="pro")return user===accepted || (accepted.length>4 && user.includes(accepted));
   return user===accepted || (accepted.length>3 && user.includes(accepted)) || (user.length>4 && accepted.includes(user));
  });
 }

 answered=true;

 if(correct){
  correctCount++;
  score+=levels[difficulty].points;
 }

 const feedback=document.getElementById("feedback");
 feedback.classList.remove("hidden","good","bad");
 feedback.classList.add(correct?"good":"bad");

 feedback.innerHTML=`
  <strong>${correct?"✅ RICHTIG!":"❌ LEIDER FALSCH!"}</strong><br>
  ${correct?"Sehr gut! Du hast die Frage richtig beantwortet.":"Deine Antwort: "+escapeHTML(given)}
  <br><br><strong>Erklärung:</strong><br>${escapeHTML(q.e)}
 `;

 document.getElementById("points").textContent=`⭐ ${score} Punkte`;
 document.getElementById("checkBtn").classList.add("hidden");
 document.getElementById("nextBtn").classList.remove("hidden");

 if(questionIndex===currentQuiz.questions.length-1){
  document.getElementById("nextBtn").textContent="Ergebnis anzeigen 🏆";
 }
}

function escapeHTML(text){
 return String(text).replace(/[&<>"']/g,char=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
 }[char]));
}

// =====================================
// NÄCHSTE FRAGE
// =====================================

function nextQuestion(){
 if(!answered)return;

 questionIndex++;

 if(questionIndex>=currentQuiz.questions.length){
  showResult();
 }else{
  document.getElementById("nextBtn").textContent="Weiter →";
  showQuestion();
 }
}

// =====================================
// ERGEBNIS
// =====================================

function showResult(){
 hideAll();
 document.getElementById("result").classList.remove("hidden");

 const total=currentQuiz.questions.length;
 const percent=Math.round(correctCount/total*100);

 document.getElementById("finalScore").textContent=score+" Punkte";

 let message="";
 if(percent===100)message="PERFEKT! Du bist ein echter Geografie-Profi! 🏆";
 else if(percent>=75)message="Richtig stark! Du kennst dich super aus! 🔥";
 else if(percent>=50)message="Gut gemacht! Da geht noch mehr! 💪";
 else message="Übung macht den Meister. Versuch es nochmal! 📚";

 document.getElementById("finalText").textContent=message;
 document.getElementById("finalDetails").textContent=
  `${correctCount} von ${total} Fragen richtig · ${percent}% · ${levels[difficulty].name}`;
 document.getElementById("progressBar").style.width="100%";
}

function restartQuiz(){
 const index=quizzes.indexOf(currentQuiz);
 startQuiz(index);
}

function backToQuizzes(){
 hideAll();
 document.getElementById("selection").classList.remove("hidden");
 document.getElementById("nextBtn").textContent="Weiter →";
}

function hideAll(){
 ["start","selection","game","result"].forEach(id=>{
  document.getElementById(id).classList.add("hidden");
 });
}

// =====================================
// ENDE
// =====================================
