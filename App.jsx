import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Music2, Volume2, VolumeX, Sparkles, Flower2, Gift, RotateCcw, Check, Lock, Sun, PartyPopper } from "lucide-react";

const nav = ["Start", "Seven Wonders", "Little Things", "Birthday", "Scratch Surprise", "Love Games", "Her People", "Final Reveal"];
const wonders = [
  { title:"Aankhein", sub:"Your eyes", img:"/images/eyes.jpg", quote:"“In your eyes, even my busiest days learn how to be still.”", body:"There is a whole universe in the way you look at the world. One glance from you can say what a thousand words cannot—and somehow, I keep finding new reasons to get lost there." },
  { title:"Muskurahat", sub:"Your smile & hasi", img:"/images/smile.jpg", quote:"“Your smile is my favourite kind of sunshine.”", body:"Your hasi is the little miracle that makes ordinary moments unforgettable. I hope life gives you a million reasons to laugh, and I get to be there for as many of them as possible." },
  { title:"Zulfein", sub:"Your hair", img:"/images/hair.jpg", quote:"“Even the breeze seems to pause when your hair dances.”", body:"Every little detail feels like poetry—the way your hair falls, the way you tuck it away, the way you look without even trying. Beautiful, effortlessly and completely you." },
  { title:"Noor", sub:"Your beauty & glow", img:"/images/noor.jpg", quote:"“Some people carry light. You make a room feel like morning.”", body:"Your beauty is more than what a photograph can hold. It is your warmth, your kindness, your little expressions, and that unmistakable noor that makes you, you." },
  { title:"Haath", sub:"Your hands & touch", img:"/images/hands.jpg", quote:"“If home had a feeling, it would be your hand in mine.”", body:"There is comfort in the smallest things: a hand held, fingers intertwined, a reassuring touch. I hope my hands always feel like a safe place for yours." },
  { title:"Awaaz", sub:"Your voice", img:"/images/voice.jpg", quote:"“I could recognise your voice in a world full of noise.”", body:"Your voice can turn a simple hello into the best part of my day. Your laughter, your stories, even your random little talks—they all have a place in my heart." },
  { title:"Ada, Chaal & Andaaz", sub:"Your unmistakable magic", img:"/images/andaaz.jpg", quote:"“You don't follow the magic. You bring it with you.”", body:"The way you walk, the way you speak, the way you carry yourself—there is no copy of your andaaz. It is your signature, and I adore every bit of it." }
];
const littleThings = [
  ["Jhumke","The softest little sway, and suddenly the whole moment looks more beautiful.","/images/jhumke.jpg"],
  ["Chudiyan","A tiny chhan-chhan that somehow sounds like a happy memory.","/images/chudiyan.jpg"],
  ["Bindi & Kajal","A little dot, a little kajal, and a look that stays with me all day.","/images/bindi-kajal.jpg"],
  ["Khushboo","Some fragrances fade from the air, but the feeling of you stays.","/images/khushboo.jpg"],
  ["Payal","Every step has its own music when you are around.","/images/payal.jpg"],
  ["Hug","My favourite place is the quiet little world inside your arms.","/images/hug.jpg"],
  ["Rootna","Even your little sulks are precious; I will always try to earn that smile back.","/images/rootna.jpg"],
  ["Hasna","Please never stop laughing like that. It is one of my favourite sounds.","/images/hasna.jpg"]
];
const people = [
  ["Her favourite brother","For being her strength through the highs and the lows—thank you for standing beside her.","/images/brother.jpg"],
  ["Her sister","For the shared jokes, memories, and a bond that makes life brighter.","/images/sister.jpg"],
  ["Her mother","For the love, care, and countless little things that helped shape her beautiful heart.","/images/mother.jpg"]
];
const rewards = [
  ["A little promise","I promise to keep choosing patience, honesty, laughter, and us—even on the ordinary days."],
  ["A secret letter","If I could wrap one feeling and give it to you, it would be the certainty that you are deeply loved."],
  ["A wish for us","May we collect more sunsets, silly jokes, long calls, and memories that feel like home."]
];
const initialGame = { hearts:false, quiz:false, love:false, memories:false };

function Photo({src, alt, className=""}) {
  return <div className={`photo-frame ${className}`}><img src={src} alt={alt} onError={e=>{e.currentTarget.src="/images/placeholder.svg";}} /></div>;
}
function Confetti({active}) {
  if(!active) return null;
  return <div className="confetti" aria-hidden="true">{Array.from({length:54},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%13)*.12}s`,transform:`rotate(${i*29}deg)`}} />)}</div>;
}
function App() {
  const [page,setPage]=useState(0), [wonder,setWonder]=useState(0), [little,setLittle]=useState(0);
  const [music,setMusic]=useState(false), [candles,setCandles]=useState([true,true,true]), [wish,setWish]=useState(false);
  const [scratch,setScratch]=useState(false), [scratchProgress,setScratchProgress]=useState(0);
  const [games,setGames]=useState(initialGame), [reward,setReward]=useState(null), [quizAnswer,setQuizAnswer]=useState("");
  const [heartPick,setHeartPick]=useState([]), [memoryPick,setMemoryPick]=useState([]);
  const [finale,setFinale]=useState(false);
  const audioRef=useRef(null), canvasRef=useRef(null), drawing=useRef(false);
  const completed=Object.values(games).filter(Boolean).length;
  const progress=Math.round((page/(nav.length-1))*100);

  useEffect(()=>{
    const c=canvasRef.current; if(!c || page!==4 || scratch) return;
    const ctx=c.getContext("2d"); const dpr=window.devicePixelRatio||1;
    const w=c.clientWidth,h=c.clientHeight; c.width=w*dpr;c.height=h*dpr;ctx.scale(dpr,dpr);
    const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,"#d8a64a");g.addColorStop(.5,"#f1d58c");g.addColorStop(1,"#b87959");
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.fillStyle="rgba(255,255,255,.65)";ctx.font="600 18px DM Sans";ctx.textAlign="center";ctx.fillText("✨ Scratch gently to reveal your surprise ✨",w/2,h/2);
  },[page,scratch]);

  const go = n => {setPage(Math.max(0,Math.min(7,n))); window.scrollTo({top:0,behavior:"smooth"});};
  const toggleMusic=async()=>{if(!audioRef.current)return;if(music){audioRef.current.pause();setMusic(false);}else{try{await audioRef.current.play();setMusic(true);}catch{setMusic(false);}}};
  const finishGame=(key,index)=>{setGames(g=>({...g,[key]:true}));setReward(rewards[index]);};
  const scratchStart=e=>{drawing.current=true;scratchMove(e);};
  const scratchMove=e=>{
    if(!drawing.current || !canvasRef.current)return;
    const c=canvasRef.current,ctx=c.getContext("2d"),r=c.getBoundingClientRect();
    const x=(e.clientX-r.left)*(c.width/r.width),y=(e.clientY-r.top)*(c.height/r.height);
    ctx.globalCompositeOperation="destination-out";ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);ctx.fill();
    setScratchProgress(p=>Math.min(100,p+1.7));
  };
  const scratchEnd=()=>{drawing.current=false;if(scratchProgress>23){setScratch(true);}};
  const selectHeart=i=>{const next=[...heartPick,i];setHeartPick(next);if(next.length>=3)finishGame("hearts",0);};
  const quizOptions=["A thousand times more than yesterday","More than all the stars","Both—and still growing"];
  const memoryOptions=["Our first late-night phone call","A rainy day at the beach","The day we met at school"];
  const memoryCorrect=[0,2,1];
  const pickMemory=i=>{const next=[...memoryPick,i];setMemoryPick(next);if(next.length===3)finishGame("memories",2);};

  return <div className="app-shell">
    <audio ref={audioRef} src="/music/our-song.mp3" loop />
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <button className="brand" onClick={()=>go(0)}><span className="brand-flower">✿</span> for my sunshine</button>
      <div className="top-actions"><span className="tiny-label">MADE WITH LOVE</span><button className="icon-btn" onClick={toggleMusic} aria-label="Toggle music">{music?<Volume2/>:<VolumeX/>}</button></div>
    </header>
    <div className="progress-wrap"><div className="progress-track"><div className="progress-fill" style={{width:`${progress}%`}}/></div><span>{String(page+1).padStart(2,"0")} / 08</span></div>

    <main>
      <AnimatePresence mode="wait">
        <motion.section key={page} className="page" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-18}} transition={{duration:.45,ease:"easeOut"}}>
          {page===0 && <div className="hero-page">
            <div className="hero-copy"><p className="eyebrow"><Sun size={14}/> A LITTLE UNIVERSE, JUST FOR YOU</p><h1>To my <em>Sunshine,</em><br/>on your special day.</h1><p className="lead">I made a little journey out of all the things I adore about you. Take your time, follow the petals, and let every page remind you how loved you are.</p><button className="primary-btn" onClick={()=>go(1)}>Let's begin <ArrowRight size={17}/></button><p className="signature">with all my love, always ♡</p></div>
            <div className="hero-visual"><div className="sunburst"/><Photo src="/images/cover.jpg" alt="Your favourite photograph" className="hero-photo"/><span className="photo-note">my favourite view ♡</span><span className="floating-flower f1">✿</span><span className="floating-flower f2">✽</span></div>
          </div>}

          {page===1 && <div className="content-page"><div className="section-heading"><p className="eyebrow">CHAPTER ONE · THE SEVEN WONDERS</p><h2>Seven wonders.<br/><em>One favourite person.</em></h2><p>There are a thousand lovely things in this world. Somehow, my heart keeps coming back to you.</p></div>
            <div className="feature-layout"><Photo src={wonders[wonder].img} alt={wonders[wonder].title} className="feature-photo"/><div className="feature-copy"><span className="number-tag">0{wonder+1} / 07</span><p className="eyebrow">{wonders[wonder].sub}</p><h3>{wonders[wonder].title}</h3><blockquote>{wonders[wonder].quote}</blockquote><p>{wonders[wonder].body}</p><div className="pager"><button className="round-btn" disabled={wonder===0} onClick={()=>setWonder(w=>w-1)}><ArrowLeft/></button><div className="dots">{wonders.map((_,i)=><button key={i} className={i===wonder?"dot active":"dot"} onClick={()=>setWonder(i)} aria-label={`Show ${wonders[i].title}`}/>)}</div><button className="round-btn" disabled={wonder===6} onClick={()=>setWonder(w=>w+1)}><ArrowRight/></button></div></div></div>
          </div>}

          {page===2 && <div className="content-page"><div className="section-heading"><p className="eyebrow">CHAPTER TWO · THE LITTLE DETAILS</p><h2>It's the little things<br/><em>that feel like magic.</em></h2><p>Every tiny detail has its own place in my heart. Here's a page for each one.</p></div>
            <div className="little-layout"><div className="little-tabs">{littleThings.map((x,i)=><button key={x[0]} className={little===i?"little-tab selected":"little-tab"} onClick={()=>setLittle(i)}><span>0{i+1}</span>{x[0]}<span>↗</span></button>)}</div><div className="little-detail"><Photo src={littleThings[little][2]} alt={littleThings[little][0]}/><div><span className="eyebrow">A DETAIL I ADORE</span><h3>{littleThings[little][0]}</h3><p>{littleThings[little][1]}</p><span className="handwritten">always, every little thing ♡</span></div></div></div>
          </div>}

          {page===3 && <div className="birthday-page"><div className="section-heading"><p className="eyebrow">CHAPTER THREE · TODAY IS YOURS</p><h2>Make a wish,<br/><em>birthday girl.</em></h2><p>Tap each candle to light or blow it out. When you're ready, make your wish.</p></div><div className="cake-scene"><div className="cake-glow"/><div className="candles">{candles.map((on,i)=><button key={i} className={`candle ${on?"lit":""}`} onClick={()=>setCandles(c=>c.map((v,j)=>j===i?!v:v))} aria-label={`${on?"Blow out":"Light"} candle ${i+1}`}><span className="flame"/></button>)}</div><div className="cake-top"/><div className="cake-body"><span>HAPPY</span><strong>BIRTHDAY</strong><i>✿</i></div><div className="cake-plate"/></div><button className="primary-btn" onClick={()=>{setWish(true);setFinale(true);}}><Sparkles size={17}/> Make my wish</button>{wish&&<motion.div className="wish-message" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><h3>May every beautiful thing find its way to you.</h3><p>May your heart stay light, your smile stay bright, and may you always know how cherished you are. Happy birthday, my love. ♡</p><Confetti active={finale}/></motion.div>}</div>}

          {page===4 && <div className="content-page scratch-page"><div className="section-heading"><p className="eyebrow">CHAPTER FOUR · A LITTLE SECRET</p><h2>Something is waiting<br/><em>under the petals.</em></h2><p>Use your finger or mouse to scratch away the golden layer.</p></div><div className="scratch-card"><div className="scratch-reveal"><span>💌</span><h3>One thing I want you to know</h3><p>You are not just a beautiful part of my life. You make the ordinary feel special, and I am grateful for every version of you—on the loud days, quiet days, and every day in between.</p><small>Keep this close. It's yours.</small></div>{!scratch&&<canvas ref={canvasRef} className="scratch-canvas" onPointerDown={scratchStart} onPointerMove={scratchMove} onPointerUp={scratchEnd} onPointerLeave={scratchEnd}/>}</div><p className="scratch-hint">{scratch?"Surprise revealed ♡":"Scratch to reveal your handwritten surprise"}</p></div>}

          {page===5 && <div className="content-page games-page"><div className="section-heading"><p className="eyebrow">CHAPTER FIVE · PLAY WITH MY HEART</p><h2>A few little games.<br/><em>A lot of love.</em></h2><p>Complete each mini-game to unlock a tiny gift. No losing here—only more reasons to smile.</p></div><div className="game-progress"><span>{completed} of 4 surprises unlocked</span><div className="mini-track"><i style={{width:`${completed*25}%`}}/></div></div><div className="game-grid">
            <div className="game-card"><div className="game-icon">♡</div><h3>Find three hearts</h3><p>Three little hearts are hiding below. Find them all.</p><div className="heart-grid">{Array.from({length:6},(_,i)=><button key={i} disabled={heartPick.includes(i)||games.hearts} onClick={()=>selectHeart(i)}>{heartPick.includes(i)?"♥":["✿","♡","✧","☼","♡","❀"][i]}</button>)}</div>{games.hearts&&<span className="unlocked"><Check size={14}/> Gift unlocked</span>}</div>
            <div className="game-card"><div className="game-icon">✧</div><h3>One cute question</h3><p>How much do I love you?</p><div className="answer-list">{quizOptions.map(o=><button key={o} className={quizAnswer===o?"answer chosen":"answer"} onClick={()=>{setQuizAnswer(o);finishGame("quiz",1);}}>{o}</button>)}</div>{games.quiz&&<span className="unlocked"><Check size={14}/> Gift unlocked</span>}</div>
            <div className="game-card"><div className="game-icon">∞</div><h3>Guess the amount</h3><p>My love is bigger than the sky. Tap to reveal the answer.</p><button className="primary-btn small" onClick={()=>finishGame("love",0)}>{games.love?"You already know ♡":"Reveal the answer"}</button>{games.love&&<span className="unlocked"><Check size={14}/> Gift unlocked</span>}</div>
            <div className="game-card"><div className="game-icon">⌁</div><h3>Memory lane</h3><p>Choose the moments that belong in our story.</p><div className="answer-list">{memoryOptions.map((o,i)=><button key={o} className="answer" onClick={()=>pickMemory(i)} disabled={memoryPick.includes(i)||games.memories}>{o}</button>)}</div>{games.memories&&<span className="unlocked"><Check size={14}/> Gift unlocked</span>}</div>
          </div>{reward&&<motion.div className="reward-panel" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span>✦ YOUR UNLOCKED GIFT</span><h3>{reward[0]}</h3><p>{reward[1]}</p><button className="text-btn" onClick={()=>setReward(null)}>Close gift ×</button></motion.div>}</div>}

          {page===6 && <div className="content-page people-page"><div className="section-heading"><p className="eyebrow">CHAPTER SIX · HER CIRCLE OF LOVE</p><h2>People who make<br/><em>her world warmer.</em></h2><p>A little appreciation for the people who stand beside you, cheer for you, and make your story even more beautiful.</p></div><div className="people-grid">{people.map((p,i)=><article className="person-card" key={p[0]}><Photo src={p[2]} alt={p[0]}/><div><span className="eyebrow">WITH LOVE · 0{i+1}</span><h3>{p[0]}</h3><p>{p[1]}</p></div></article>)}</div><p className="family-note">Your people are part of your sunshine, too. ♡</p></div>}

          {page===7 && <div className="final-page"><div className="final-glow"/><div className="final-photo-wrap"><Photo src="/images/final.jpg" alt="The most beautiful photograph of you" className="final-photo"/><span className="final-caption">my favourite person, my favourite forever</span></div><div className="final-letter"><p className="eyebrow">ONE LAST THING, MY LOVE</p><h2>To the girl who makes<br/><em>my world bloom.</em></h2><p>Happy birthday, Sunshine. If I could give you one thing, it would be the ability to see yourself through my eyes—so you could understand how wonderful, precious, and deeply loved you are.</p><p>Thank you for your laughter, your little moods, your kindness, your dreams, and all the tiny moments that have become my favourite memories. I don't need every day to be perfect. I just hope we keep finding magic in the imperfect, ordinary days together.</p><p>Keep growing, keep glowing, and never forget how much you deserve. Wherever life takes us, I will always be cheering for your happiness.</p><div className="letter-sign">Yours, with all my heart <span>♡</span></div><button className="primary-btn" onClick={()=>{setFinale(true);window.scrollTo({top:0,behavior:"smooth"});}}><PartyPopper size={17}/> Celebrate you</button></div><Confetti active={finale}/></div>}
        </motion.section>
      </AnimatePresence>
    </main>

    <footer className="bottom-nav"><button className="nav-btn" disabled={page===0} onClick={()=>go(page-1)}><ArrowLeft size={16}/> Previous</button><div className="nav-dots">{nav.map((n,i)=><button key={n} title={n} aria-label={n} className={i===page?"nav-dot active":"nav-dot"} onClick={()=>go(i)}/>)}</div><button className="nav-btn next" disabled={page===7} onClick={()=>go(page+1)}>Next <ArrowRight size={16}/></button></footer>
    <div className="corner-flower">✿</div>
  </div>;
}
export default App;