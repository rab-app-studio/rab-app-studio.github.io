"use strict";
const el = id => document.getElementById(id);
const scenes = [
  ["beach","η θάλασσα","das Meer","Griechischer Strand mit blau-weißem Sonnenschirm"],
  ["market","η αγορά","der Markt","Obst und Gemüse auf dem Wochenmarkt"],
  ["taverna","η ταβέρνα","die Taverne","Ein gedeckter Tisch in einer Taverne am Meer"]
];
let slide=0;
function move(direction){
  slide=(slide+direction+scenes.length)%scenes.length;
  const [photo,word,meaning,description]=scenes[slide];
  el("scene").src=""+photo+".jpg";
  el("scene").alt=description;
  el("word").textContent=word;
  el("meaning").textContent=meaning;
}
el("prev").onclick=()=>move(-1);
el("forward").onclick=()=>move(1);
const tasks=[
  [1,"die Gurke",["η ντομάτα","το αγγούρι","το λεμόνι"],["die Tomate","die Gurke","die Zitrone"]],
  [0,"der Ball",["η μπάλα","η ομπρέλα","το βιβλίο"],["der Ball","der Schirm","das Buch"]],
  [2,"der Kaffee",["το ψωμί","το νερό","ο καφές"],["das Brot","das Wasser","der Kaffee"]]
];
let current=0;
function show(){
  const [photo,goal,options,translations]=tasks[current];
  el("step").textContent="Sprachprobe · "+(current+1)+" von "+tasks.length;
  el("quizpic").src=""+scenes[photo][0]+".jpg";
  el("quizpic").alt=scenes[photo][3];
  el("question").textContent="Was heißt „"+goal+"“?";
  el("choices").replaceChildren();
  el("feedback").textContent="";
  el("next").hidden=true;
  options.forEach((word,index)=>{
    const choice=document.createElement("button");
    const number=document.createElement("b");
    number.textContent="ABC"[index];number.setAttribute("aria-hidden","true");
    choice.lang="el";choice.append(number,word);
    choice.onclick=()=>{
      const correct=translations[index]===goal;
      choice.className=correct?"good":"bad";
      choice.disabled=true;
      el("feedback").textContent=(correct?"Richtig! ":"")+word+" heißt „"+translations[index]+"“."+(correct?"":" Versuch es noch einmal.");
      if(correct){
        for(const b of el("choices").children)b.disabled=true;
        el("next").textContent=current===tasks.length-1?"Noch einmal spielen ↻":"Nächste Frage →";
        el("next").hidden=false;
        el("next").focus({preventScroll:true});
      }else{
        el("choices").querySelector("button:enabled").focus({preventScroll:true});
      }
    };
    el("choices").append(choice);
  });
}
el("next").onclick=()=>{current=(current+1)%tasks.length;show();el("choices").firstChild.focus({preventScroll:true})};
show();
