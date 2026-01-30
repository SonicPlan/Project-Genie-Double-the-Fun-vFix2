const screens={voice, games, end};

function show(id){
  Object.values(screens).forEach(s=>s.classList.remove('active'));
  screens[id].classList.add('active');
}

function goGames(){ show('games'); }
function home(){ show('voice'); }
function absurdica(){
  genieText.innerText='Make up a silly word and Genie will explain it!';
  show('voice');
}
function dinos(){
  genieText.innerText='Dinosaurs are awesome! 🦖 Want to learn more?';
  show('voice');
}
function learn(){
  genieText.innerText='What do you want to learn about? 🧠';
}

let recognition;
if ('webkitSpeechRecognition' in window){
  recognition=new webkitSpeechRecognition();
  recognition.lang='en-US';
  recognition.onresult=e=>{
    userText.innerText=e.results[0][0].transcript;
  };
}

mic.onclick=()=>{
  if(!recognition){
    alert('Voice not supported on this browser.');
    return;
  }
  status.innerText='Listening… 🎧';
  recognition.start();
  recognition.onend=()=>status.innerText='Ready ✨';
};
