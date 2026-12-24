const words = 'in one good real one not school set they state high life consider on and not come what also for set point can want as while with of order child about school thing never hold find order each too between program work end you home place around while place problem end begin interest while public or where see time those increase interest be give end think seem small as both another a child same eye you between way do who into again good fact than under very head become real possible some write know however late each that with because that place nation only for each change form consider we would interest with world so order or run more open that large write turn never over open each over change still old take hold need give by consider line only leave while what set up number part form want against great problem can because head so first this here would course become help year first end want both fact public long word down also long for without new turn against the because write seem line interest call not if line thing what work people way may old consider leave hold want life between most place may if go who need fact such program where which end off child down change to from people high during people find to however into small new general it do that could old for last get another hand much eye great no work and with but good there last think can around use like number never since world need what we around part show new come seem while some and since still small these you general which seem will place come order form how about just also they with state late use both early too lead general seem there point take general seem few out like might under if ask while such interest feel word right again how about system such between late want fact up problem stand new say move a lead small however large public out by eye here over so be way use like say people work for since interest so face order school good not most run problem group run she late other problem real form what just high no man do under would to each too end point give number child through so this large see get form also all those course to work during about he plan still so like down he look down where course at who plan way so since come against he all who at world because while so few last these mean take house who old way large no first too now off would in this course present order home public school back own little about he develop of do over help day house stand present another by few come that down last or use say take would each even govern play around back under some line think she even when from do real problem between long as there school do as mean to all on other good may from might call world thing life turn of he look last problem after get show want need thing old other during be again develop come from consider the now number say life interest to system only group world same state school one problem between for turn run at very against eye must go both still all a as so after play eye little be those should out after which these both much house become both school this he real and may mean time by real number other as feel at end ask plan come turn by all head increase he present increase use stand after see order lead than system here ask in of look point little too without each for both but right we come world much own set we right off long those stand go both but under now must real general then before with much those at no of we only back these person plan from run new as own take early just increase only look open follow get that on system the mean plan man over it possible if most late line would first without real hand say turn point small set at in system however to be home show new again come under because about show face child know person large program how over could thing from out world while nation stand part run have look what many system order some one program you great could write day do he any also where child late face eye run still again on by as call high the must by late little mean never another seem to leave because for day against public long number word about after much need open change also'.split(' ');
let gameTime = 30;
let defaultTime = 30;
this.Sounds = [];
const Type1 = new Audio("../sound/Type1.wav");
const Type2 = new Audio("../sound/Type2.wav");
Type1.Volume = 0.2;
Type2.Volume = 0.2;
let gameOver2 = false;
const wordCount = words.length;
let MTabOpen = false;
let soundIndex = 1;
let playing = false;
window.gameStart = null;
window.timer = null;
let settingsOpen = false;
const digits_only = string => [...string].every(c => '0123456789'.includes(c));
window.onload = document.getElementById("song").volume = (document.getElementById("Volume").value/100);
let allowedLetters = 15;
let devMode = false;
function randomWord() {
    const randomWordIndex = Math.ceil(Math.random() * wordCount);
    return words[randomWordIndex - 1];
}

function Restart2() {
    document.getElementById("incorrectWarn").style.animation = "fadeoutincorrectWarn 0.2s ease-in-out forwards";
    setTimeout(function() {
        document.getElementById("incorrectWarn").style.display = "none";
    },100)
    document.getElementById("backdrop").style.animation = "fadeincorrectWarn 0.2s ease-in-out forwards";
    setTimeout(function() {
        document.getElementById("backdrop").style.display = "none";
    },100)
        const words = document.getElementById('words')
        const margin = parseInt(words.style.marginTop || '0px');
        words.style.marginTop = 0 + 'px';
    gameTime = 30; 
    clearInterval(window.timer);
    newGame();
}

function addClass(el,name) {
    el.className += ' ' +name;
}

function removeClass(el, name) {
    el.className = el.className.replace(name,'');
}
function formatWord(word) {
    return `<div class="word"><span class="letter">${word.split('').join('</span><span class="letter">')}</div>`;
}

function editSettings() 
{
    if (!settingsOpen) {
        document.getElementById("settingsContainer").style.animation = "fadeIn 0.3s forwards";
        setTimeout(function()
        {
            document.getElementById("settingsContainer").style.display = "block";
        },100)
        settingsOpen = true;
    }
    else if (settingsOpen) {
        if (!/\D/.test(document.getElementById("setting1Input").value) && document.getElementById("setting1Input").value != "") {
            gameTime = document.getElementById("setting1Input").value;
            defaultTime = document.getElementById("setting1Input").value;
        }
        else {
            defaultTime = 30;
            gameTime = 30;
        }
        if (!/\D/.test(document.getElementById("setting2Input").value) && document.getElementById("setting2Input").value != "" && document.getElementById("setting2Input").value != 0) {
            console.log(!/\D/.test(document.getElementById("setting2Input").value))
            allowedLetters = document.getElementById("setting2Input").value;
        }
        else {
            allowedLetters = 15;
        }
        devMode = document.querySelector('.messageCheckbox').checked;
        if (soundIndex == 6 && !devMode) 
        {
            soundIndex == 5
        }
        document.getElementById("settingsContainer").style.animation = "fadeOut 0.3s forwards";
        setTimeout(function() {
            document.getElementById("settingsContainer").style.display = "none";
        },100)
        settingsOpen = false;
        const words = document.getElementById('words')
        const margin = parseInt(words.style.marginTop || '0px');
        words.style.marginTop = 0 + 'px';
        clearInterval(window.timer);
        newGame();
    }
}

function openMusicTab() {
    if (!MTabOpen) {
        console.log("open");
        document.getElementById("musicIcon").style.animation = "fadeOut 0.3s"
        document.getElementById("Segmentation").style.animation = "fadeOut2 0.3s forwards"
        document.getElementById("Blur").style.animation = "fadeOut3 0.3s forwards"
        document.getElementById("musicContainer").style.display = "block";
        document.getElementById("musicContainer").style.animation = "slide 0.35s ease-in-out forwards";
        MTabOpen = true;
    }
}

function closeMusicTab() {
    if (MTabOpen) {
        console.log("close");
        document.getElementById("musicContainer").style.animation = "slideBack 0.35s ease-in-out forwards";
        document.getElementById("musicIcon").style.animation = "fadeIn2 0.35s"
        setTimeout(function() {
            document.getElementById("Segmentation").style.animation = "fadeIn2 0.5s forwards";
            document.getElementById("Blur").style.animation = "fadeIn3 0.3s forwards"
        },300)
        MTabOpen = false;
    }
}

function controlSong() {
    if (playing) {
        playing = false;
        pauseSong();
        document.getElementById("Control").src = "../images/audioControls/Start.png"
    }
    else {
        playSong();
        playing = true;
        document.getElementById("Control").src = "../images/audioControls/Stop.png"
    }
}
function nextSong() {
    if (soundIndex < 5) {
        soundIndex += 1;
    }
    else if(soundIndex == 5 && !devMode) {
        soundIndex = 1;
    }
    else if(soundIndex == 5 && devMode)
    {
        soundIndex = 6;
    }
    else if(soundIndex == 6 && devMode)
    {
        soundIndex = 1;
    }
    updateSong();
}
function prevSong() {
    if (soundIndex == 1 && !devMode) {
        soundIndex = 5;
    }
    else if(soundIndex == 1 && devMode)
    {
        soundIndex = 6;
    }
    else {
        soundIndex -= 1;
    }
    updateSong();
}

function playSong() {
    document.getElementById("song").play();
}
function pauseSong() {
    document.getElementById("song").pause();
}

function Volume() {
    document.getElementById("song").volume = (document.getElementById("Volume").value/100)
}
 
function updateSong() {
    document.getElementById("song").currentTime = 0;
    switch (soundIndex) {
        case 1:
          document.getElementById("song").src = "../sound/music/OnceInParis.mp3"
          document.getElementById("musicImg").src = "../sound/music/OnceInParis.jpg"
          document.getElementById("musicTitle").innerHTML = "Once In Paris"
          break;
        case 2:
            document.getElementById("song").src = "../sound/music/GoodNight.mp3"
            document.getElementById("musicImg").src = "../sound/music/GoodNight.jpg"
            document.getElementById("musicTitle").innerHTML = "Good Night"
            break;
        case 3:
            document.getElementById("song").src = "../sound/music/Seperation.mp3"
            document.getElementById("musicImg").src = "../sound/music/Seperation.jpg"
            document.getElementById("musicTitle").innerHTML = "Seperation"
            break;
        case 4:
            document.getElementById("song").src = "../sound/music/SummerWalk.mp3"
            document.getElementById("musicImg").src = "../sound/music/Generic.png"
            document.getElementById("musicTitle").innerHTML = "Summer Walk"
            break;
        case 5:
            document.getElementById("song").src = "../sound/music/Relaxed.mp3"
            document.getElementById("musicImg").src = "../sound/music/Relaxed.jpg"
            document.getElementById("musicTitle").innerHTML = "Relaxed Vlog"
            break
        case 6:
        {
            document.getElementById("song").src = "../sound/music/doom.mp3"
            document.getElementById("musicImg").src = "../sound/music/doom.png"
            document.getElementById("musicTitle").innerHTML = "Doom Eternal"
            break
        }
    }
    if (playing) {
        document.getElementById("Control").src = "../images/audioControls/Stop.png"
        document.getElementById("song").play();
    }
    else {
        document.getElementById("Control").src = "../images/audioControls/Start.png"
    }
}

function getWpm() {
    const words = [...document.querySelectorAll(".word")];
    const lastTypedWord = document.querySelector(".word.current");
    const lastTypedWordIndex = words.indexOf(lastTypedWord);
    const typedWords = words.slice(0, lastTypedWordIndex)
    const correctWords = typedWords.filter(word => {
        const letters = [...word.children];
        const incorrectLetters = letters.filter(letter => letter.className.includes("incorrect"))
        const correctLetters = letters.filter(letter => letter.className.includes("correct"))
        return incorrectLetters.length === 0 && correctLetters.length === letters.length;
    });

    return correctWords.length / (defaultTime*1000) * 60000;
}

function getLpm() {
    const letters = [...document.querySelectorAll(".letter")];
    const correctLetters = letters.filter(letter => letter.className.includes("correct"));
    return correctLetters.length  / (defaultTime*1000) * 60000;
}
function totalLetters () {
    const letters = [...document.querySelectorAll(".letter")];
    const correctLetters = letters.filter(letter => letter.className.includes("correct"));
    const incorrectLetters = letters.filter(letter => letter.className.includes("incorrect"))
    return correctLetters.length + incorrectLetters.length;
}
function totalWords () {
    const words = [...document.querySelectorAll(".word")];
    const lastTypedWord = document.querySelector(".word.current");
    const lastTypedWordIndex = words.indexOf(lastTypedWord);
    const typedWords = words.slice(0, lastTypedWordIndex)
    return typedWords.length;
}
function correctLetters () {
    const letters = [...document.querySelectorAll(".letter")];
    const correctLetters = letters.filter(letter => letter.className.includes("correct"));
    return correctLetters.length;
}
function incorrectLetters () {
    const letters = [...document.querySelectorAll(".letter")];
    const incorrectLetters = letters.filter(letter => letter.className.includes("incorrect"))
    return incorrectLetters.length;
}

function gameOver() {
    gameOver2 = true;
    clearInterval(window.timer);
    addClass(document.getElementById("game"), "over");
    addClass(document.getElementById("timer"), "over");
    document.getElementById("restart").style.display = "inline-block";
    document.getElementById("WPM").innerHTML += " " + getWpm();
    document.getElementById("LPM").innerHTML += " " + getLpm();
    document.getElementById("TotalW").innerHTML += " " + Math.round(totalWords());
    document.getElementById("TotalL").innerHTML += " " + Math.round(totalLetters());
    document.getElementById("CL").innerHTML += " " + Math.round(correctLetters());
    document.getElementById("ICL").innerHTML += " " + Math.round(incorrectLetters());
    document.getElementById("ER").innerHTML += " " + Math.round(correctLetters()/incorrectLetters());
}


function newGame() {
    gameOver2 = false;
    if (!/\D/.test(document.getElementById("setting1Input").value) && document.getElementById("setting1Input").value != "") {
        gameTime = document.getElementById("setting1Input").value;
    }
    else {
        gameTime = 30;
    }
    document.getElementById("timer").innerHTML = gameTime;
    document.getElementById("words").innerHTML = '';
    for (let i = 0; i < 200; i++)
        {
            document.getElementById("words").innerHTML += formatWord(randomWord());
        }
    removeClass(document.getElementById("game"), "over");
    removeClass(document.getElementById("timer"), "over");
    document.getElementById("restart").style.display = "none";
    addClass(document.querySelector('.word'), 'current');
    addClass(document.querySelector('.letter'), 'current');
    window.timer = null;
    window.gameStart = null;
    const nextLetter = document.querySelector(".letter.current");
    const nextWord = document.querySelector(".word.current");
    const cursor = document.getElementById("cursor");
    cursor.style.top = (nextLetter || nextWord).getBoundingClientRect().top + 10 + 'px';
    cursor.style.left = (nextLetter || nextWord).getBoundingClientRect()[nextLetter ? 'left' : 'right'] + 'px';
}

document.getElementById("container").addEventListener("keyup", ev =>
{
    const typeSound = Math.ceil(Math.random() * 2);
    const key = ev.key;
    const currentLetter = document.querySelector(".letter.current");
    const expected = currentLetter?.innerHTML || " ";   
    const isLetter = key.length === 1 && key !== " ";
    const isSpace = key === " ";
    const isBackSpace = key ==="Backspace";
    const currentWord = document.querySelector(".word.current");
    const isFirstLetter = currentWord.firstChild === currentLetter
    const isCaps = ev.getModifierState("CapsLock");
    console.log(isCaps);
    ;

    if (incorrectLetters() >= allowedLetters) {
        document.getElementById("incorrectWarn").style.animation = "fadeincorrectWarn 0.2s ease-in-out forwards";
        document.getElementById("incorrectWarn").style.display = "block";
        document.getElementById("backdrop").style.animation = "fadeincorrectWarn 0.2s ease-in-out forwards";
        document.getElementById("backdrop").style.display = "block";
    }
    



    if (document.querySelector("#game.over")) {
        return;
    }
    if (!window.timer && isLetter)
        {
            window.timer = setInterval(() => {
                if(!window.gameStart) {
                    window.gameStart = (new Date()).getTime();
                }
                const currentTime = (new Date()).getTime();
                const msPassed = currentTime - window.gameStart;
                const sPassed = Math.round(msPassed/1000);
                const sLeft = gameTime - sPassed;
                document.getElementById("timer").innerHTML = sLeft;
                if (sLeft <= 0 && gameOver2 != true) {
                    gameOver();
                }
            }, 1000)
        }
    if (typeSound == 1) {
        Type1.cloneNode(true).play();
    }
    else {
        Type2.cloneNode(true).play();
    }
    if (isLetter) {
        if (currentLetter)
            {
                addClass(currentLetter, key === expected ? "correct" : "incorrect")
                removeClass(currentLetter, "current");
                if (currentLetter.nextSibling) {
                    addClass(currentLetter.nextSibling, "current");
                }
                }
            else {
                const incorrectLetter = document.createElement("span");
                incorrectLetter.innerHTML = key;
                incorrectLetter.className = "letter incorrect extra";
                currentWord.appendChild(incorrectLetter);
                
            }
    }
    if (isSpace) {
        if (expected !== ' ') {
          const lettersToInvalidate = [...document.querySelectorAll('.word.current .letter:not(.correct)')];
          lettersToInvalidate.forEach(letter => {
            addClass(letter, 'incorrect');
          });
        }
        removeClass(currentWord, 'current');
        addClass(currentWord.nextSibling, 'current');
        if (currentLetter) {
          removeClass(currentLetter, 'current');
        }
        addClass(currentWord.nextSibling.firstChild, 'current');
      }

    if (isCaps) {
        document.getElementById("capsWarn").style.display = "block"
    }
    else {
        document.getElementById("capsWarn").style.display = "none"
    }
    
    if (isBackSpace) {
        if (currentLetter && isFirstLetter)
            {
                const isExtra = currentWord.previousSibling.lastChild.className.includes("extra");
                if (isExtra) {
                    removeClass(currentWord, "current");
                    removeClass(currentLetter, "current");
                    addClass(currentWord.previousSibling, "current");
                    addClass(currentWord.previousSibling.lastChild, "current");
                    currentWord.previousSibling.removeChild(currentWord.previousSibling.lastChild);
                }
                else {
                    removeClass(currentWord, 'current');
                    addClass(currentWord.previousSibling, 'current');
                    removeClass(currentLetter, 'current');
                    addClass(currentWord.previousSibling.lastChild, 'current');
                    removeClass(currentWord.previousSibling.lastChild, 'incorrect');
                    removeClass(currentWord.previousSibling.lastChild, 'correct');
                }
 
                
            }
        if (currentLetter && !isFirstLetter)
            {   
                const isExtra = currentLetter.previousSibling.className.includes("extra");
                if (isExtra) {
                    currentWord.removeChild(currentLetter.previousSibling);
                }
                else {
                    removeClass(currentLetter, "current");
                    addClass(currentLetter.previousSibling, "current");
                    removeClass(currentLetter.previousSibling, "incorrect");
                    removeClass(currentLetter.previousSibling, "correct");
                }  
                
        }
        if (!currentLetter) {
            const isExtra = currentWord.lastChild.className.includes("extra");
                if (isExtra) {
                    currentWord.removeChild(currentWord.lastChild);
                }
            else {
                addClass(currentWord.lastChild, 'current');
                removeClass(currentWord.lastChild, 'incorrect');
                removeClass(currentWord.lastChild, 'correct');
            }
        }      
    }
    if (currentWord.getBoundingClientRect().top > 600) {
        const words = document.getElementById('words')
        const margin = parseInt(words.style.marginTop || '0px');
        words.style.marginTop = (margin - 75) + 'px';
      }
    const nextLetter = document.querySelector(".letter.current");
    const nextWord = document.querySelector(".word.current");
    const cursor = document.getElementById("cursor");
    cursor.style.top = (nextLetter || nextWord).getBoundingClientRect().top + 10 + 'px';
    cursor.style.left = (nextLetter || nextWord).getBoundingClientRect()[nextLetter ? 'left' : 'right'] + 'px';
});
document.getElementById('restart').addEventListener('click', () => {
    const words = document.getElementById('words')
    const margin = parseInt(words.style.marginTop || '0px');
    words.style.marginTop = 0 + 'px';
    newGame();
  });
newGame();