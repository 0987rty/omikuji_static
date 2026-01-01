const omikujiData = [
  {
    fortune: "大吉",
    probability: 0.03,
    messages: [
      "最高の一年！何を始めても追い風が吹くでしょう。",
      "迷ったら「やる」が正解。思い切った挑戦が吉と出ます。",
      "自分を信じて行動すれば、願いは自然と形になります。"
    ],
    items: [
      "赤い財布で金運アップ",
      "煌めく金色のアクセサリー"
    ],
    sound: true,
    bg: "gold"
  },
  {
    fortune: "吉",
    probability: 0.25,
    messages: [
      "良い流れが確実に近づいています。",
      "前向きな行動が運を引き寄せるでしょう。",
      "周囲との協力が、思わぬ幸運につながります。"
    ],
    items: [
      "上品な腕時計で時間も運も管理",
      "おしゃれな手帳で計画力アップ"
    ],
    sound: false,
    bg: null
  },
  {
    fortune: "中吉",
    probability: 0.25,
    messages: [
      "これまでの努力が少しずつ実を結び始めます。",
      "焦らず一歩ずつ進めば問題ありません。",
      "地道な積み重ねが、後の大きな成果につながるでしょう。"
    ],
    items: [
      "新しいノートでアイデア整理",
      "書き心地の良いペンで作業効率アップ"
    ],
    sound: false,
    bg: null
  },
  {
    fortune: "小吉",
    probability: 0.22,
    messages: [
      "小さな幸せに目を向けることで、運気が安定します。",
      "身近なところに大切なヒントが隠れています。",
      "細やかな気配りが、良いご縁を運んでくれるでしょう。"
    ],
    items: [
      "温かいマグカップでほっと一息",
      "可愛いハンカチで心に潤いを"
    ],
    sound: false,
    bg: null
  },
  {
    fortune: "末吉",
    probability: 0.15,
    messages: [
      "後半に向かって、ゆっくりと運気が上昇します。",
      "今は力を蓄える大切な時期です。",
      "焦らず準備を整えれば、良い流れに乗れるでしょう。"
    ],
    items: [
      "心落ち着く文庫本でリフレッシュ",
      "新しい雑誌で新しい刺激を"
    ],
    sound: false,
    bg: null
  },
  {
    fortune: "凶",
    probability: 0.10,
    messages: [
      "今は無理をせず、慎重に行動しましょう。",
      "しっかり休むことが、運気回復への近道です。",
      "立ち止まる勇気が、未来を守ってくれます。"
    ],
    items: [
      "温かい飲み物で心をほぐす",
      "フルーツで体も元気に"
    ],
    sound: false,
    bg: null
  }
];


function drawOmikuji() {
    const r = Math.random();
    let cumulative = 0;
    for (let i = 0; i < omikujiData.length; i++) {
        cumulative += omikujiData[i].probability;
        if (r < cumulative) {
            const result = omikujiData[i];
            const message = result.messages[Math.floor(Math.random()*result.messages.length)];
            const item = result.items[Math.floor(Math.random()*result.items.length)];
            return {...result, message, item};
        }
    }
    return null;
}

const drawBtn = document.getElementById("draw-btn");
const resultDiv = document.getElementById("result");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

drawBtn.addEventListener("click", () => {
    const result = drawOmikuji();
    if (!result) return;

    // 結果表示
    resultDiv.innerHTML = `<h2 style="color:${result.fortune==='大吉'?'red':'black'}">${result.fortune}</h2>
                           <p>${result.message}</p>
                           <p>ラッキーアイテム: ${result.item}</p>`;

    resultDiv.style.opacity = "0";
    resultDiv.style.transform = "scale(0)";
    setTimeout(() => {
        resultDiv.style.opacity = "1";
        resultDiv.style.transform = "scale(1.2)";
        setTimeout(()=>{ resultDiv.style.transform = "scale(1)"; },200);
    },50);

    // 背景色変更
    document.body.style.backgroundColor = result.bg || "white";

    // サウンド
    if(result.sound){
        const audio = new Audio('assets/daikichi.mp3');
        audio.play();
    }

    // 花火
    launchFireworks();
});

// ===== 花火アニメーション =====
function launchFireworks() {
    const particles = [];
    const count = 50;

    for(let i=0;i<count;i++){
        particles.push({
            x: canvas.width/2 + Math.random()*100-50,
            y: canvas.height/2 + Math.random()*50-25,
            vx: (Math.random()-0.5)*8,
            vy: (Math.random()-0.5)*8,
            alpha:1,
            color:`hsl(${Math.random()*360},100%,50%)`
        });
    }

    let anim = setInterval(()=>{
        ctx.fillStyle = "rgba(0,0,0,0.1)";
        ctx.fillRect(0,0,canvas.width,canvas.height);

        particles.forEach((p)=>{
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= 0.02;
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(p.alpha,0);
            ctx.beginPath();
            ctx.arc(p.x,p.y,5,0,Math.PI*2);
            ctx.fill();
        });

        if(particles.every(p=>p.alpha<=0)){
            clearInterval(anim);
            ctx.clearRect(0,0,canvas.width,canvas.height);
        }
    },30);
}

window.addEventListener("resize",()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});