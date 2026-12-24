document.body.style.backgroundColor = "#282c34";
'#282c34'

document.title = "Simple Page"
'Simple Page'

let heading = document.createElement("h1");
undefined

heading.textContent = "Welcome to My Dynamic Page";
'Welcome to My Dynamic Page'

document.body.appendChild(heading);

<h1>​Welcome to My Dynamic Page​</h1>​

heading.style.color = "white";
'white'

heading.style.textAlign = "center";
'center'

heading.style.fontSize = "2.5rem";
'2.5rem'

heading.style.marginTop = "20px";
'20px'

document.body.appendChild(heading);
<h1 style=​"color:​ white;​ text-align:​ center;​ font-size:​ 2.5rem;​ margin-top:​ 20px;​">​Welcome to My Dynamic Page​</h1>​
let para = document.createElement("p");
undefined
para.textContent = "This page is fully created using JS in the console!";
'This page is fully created using JS in the console!'
para.style.color = "#ddd";
'#ddd'
para.style.fontSize = "1.2rem";
'1.2rem'
para.style.textAlign = "center";
'center'
para.style.maxWidth = "600px";
'600px'
para.style.margin = "20px auto";
'20px auto'
para.style.lineHeight = "1.6";
'1.6'
document.body.appendChild(para);

document.body.style.display = "flex";
'flex'
document.body.style.flexDirection = "column";
'column'

let button = document.createElement("button");
undefined
button
<button>​</button>​
button.textContent = "Click Me";
'Click Me'
button.style.display = "block";
'block'
button.style.margin = "20px auto";
'20px auto'
button.style.padding = "12px 24px";
'12px 24px'
button.style.fontSize = "1.2rem";
'1.2rem'
button.style.border = "none";
'none'
button.style.borderRadius = "8px";
'8px'

button.style.cursor = "pointer";

'pointer'
button.style.backgroundColor = "#ff9800";
'#ff9800'
button.style.color = "white";
'white'
button.style.boxShadow = "2px 2px 10px rgba(0,0,0,0.3)";
'2px 2px 10px rgba(0,0,0,0.3)'
document.body.appendChild(button);

button.addEventListener("mouseover", function() {
    button.style.backgroundColor = "#e65100";
});
undefined
button.addEventListener("mouseout", function(){ 
    button.style.backgroundColor = "#ff9800";
});
undefined

let card = document.createElement("div");
undefined
document.body.appendChild(card)
<div style=​"width:​ 300px;​ background-color:​ rgb(51, 51, 51)​;​ height:​ 400px;​ border-radius:​ 12px;​ text-align:​ center;​ padding:​ 20px;​ box-shadow:​ rgba(0, 0, 0, 0.2)​ 0px 5px 15px;​">​</div>​
card.atyl
undefined
card.style.width = "300px";
'300px'
card.style.backgroundColor = "#333";
'#333'
card.sty
undefined
card.style.height = "500px";
'500px'
card.style.height = "400px";
'400px'
card.style.borderRadius = "12px";
'12px'
card.style.textAlign = "center";
'center'
card.style.padding = "20px";
'20px'
card.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
'0 5px 15px rgba(0,0,0,0.2)'

let cardTitle = document.createElement("h2");
undefined
cardTitle.textContent = "JavaScript Rocks!";
'JavaScript Rocks!'
cardTitle.style.color = "#ff9800";
'#ff9800'
card.appendChild(cardTitle);
<h2 style=​"color:​ rgb(255, 152, 0)​;​">​JavaScript Rocks!​</h2>​
let cardText = document.createElement("p");
undefined
card.appendChild(cardText);
<p style=​"color:​ white;​ font-size:​ 1rem;​ margin-top:​ 10px;​">​This card was created using JavaScript!​</p>​
cardText.textContent = "This card was created using JavaScript!";
'This card was created using JavaScript!'
cardText.style.color = "white";
'white'
cardText.style.fontSize = "1rem"
'1rem'
cardText.style.marginTop = "10px"
'10px'

document.body.style.alignItems = "center";
'center'
document.body.style.fontFamily = "Arial, sans-serif";
'Arial, sans-serif'
document.body.style.height = "100vh";
'100vh'