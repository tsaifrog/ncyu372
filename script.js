// ====================
// ① 諸羅樹蛙圖片輪播
// ====================

let i = 0;
let imgArr = new Array();

imgArr[0] = "【諸羅樹蛙圖片1網址】";
imgArr[1] = "【諸羅樹蛙圖片2網址】";

function showImg1() {

    document.getElementById("frogimg1").src = imgArr[i];

    i = (i + 1) % 2;

}


// ====================
// ② 莫氏樹蛙圖片輪播
// ====================

let j = 0;
let imgArr2 = new Array();

imgArr2[0] = "【莫氏樹蛙圖片1網址】";
imgArr2[1] = "【莫氏樹蛙圖片2網址】";

function showImg2() {

    document.getElementById("frogimg2").src = imgArr2[j];

    j = (j + 1) % 2;

}


// ====================
// ③ 台北樹蛙圖片輪播
// ====================

let k = 0;
let imgArr3 = new Array();

imgArr3[0] = "【台北樹蛙圖片1網址】";
imgArr3[1] = "【台北樹蛙圖片2網址】";

function showImg3() {

    document.getElementById("frogimg3").src = imgArr3[k];

    k = (k + 1) % 2;

}


// ====================
// ④ 網頁載入時開始輪播
// ====================

function show() {

    showImg1();
    showImg2();
    showImg3();

    setInterval(showImg1, 2000);
    setInterval(showImg2, 2000);
    setInterval(showImg3, 2000);

}


// ====================
// ⑤ 諸羅樹蛙介紹
// ====================

function frog1() {

    let a1 = document.getElementById("a1");

    a1.innerHTML = `
        <h3>外觀特徵</h3>
        <p>草綠色，體側有白線</p>

        <h3>分布地區</h3>
        <p>雲林、嘉義、臺南</p>

        <h3>生活習性</h3>
        <p>喜歡雨夜鳴叫</p>
    `;

}


// ====================
// ⑥ 莫氏樹蛙介紹
// ====================

function frog2() {

    let a2 = document.getElementById("a2");

    a2.innerHTML = `
        <h3>外觀特徵</h3>
        <p>草綠色背部、橘紅色大腿內側，腹部有黑色斑點</p>

        <h3>分布地區</h3>
        <p>全臺各地山區</p>

        <h3>生活習性</h3>
        <p>平時棲息於樹林</p>
    `;

}


// ====================
// ⑦ 台北樹蛙介紹
// ====================

function frog3() {

    let a3 = document.getElementById("a3");

    a3.innerHTML = `
        <h3>外觀特徵</h3>
        <p>淺綠背部、黃色腹部</p>

        <h3>分布地區</h3>
        <p>南投以北山區</p>

        <h3>生活習性</h3>
        <p>冬季挖洞繁殖</p>
    `;

}