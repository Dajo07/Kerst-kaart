const canvas = document.getElementById("canvas");
const g = canvas.getContext("2d");

//achtergrond
g.beginPath();
g.fillStyle = "rgba(0, 22, 31, 1)";
g.rect(0, 0, 1350, 640);
g.fill();
g.stroke();

//vloer
g.beginPath();
g.rect(0, 590, 1350, 50);
g.fillStyle = "white";
g.strokestyle = "black";
g.fill();
g.stroke();

//stam
g.beginPath();
g.rect(900, 520, 50, 70);
g.fillStyle = "rgba(57, 45, 35, 1)";
g.strokestyle = "black";
g.fill();
g.stroke();

//bladeren
g.beginPath();
g.moveTo(925, 300);
g.lineTo(850, 520);
g.lineTo(1000, 520);
g.fillStyle = "green";
g.strokestyle = "black";
g.fill();
g.stroke();

//huis
g.beginPath();
g.rect(200, 400, 400, 200);
g.fillStyle = "rgba(57, 31, 6, 1)";
g.strokestyle = "black";
g.fill();
g.stroke();

//dak
g.beginPath();
g.moveTo(180, 400);
g.lineTo(400, 290);
g.lineTo(620, 400);
g.closePath();
g.fillStyle = "white";
g.strokestyle = "black";
g.fill();
g.stroke();

//deur
g.beginPath();
g.rect(250, 500, 50, 100);
g.fillStyle = "rgba(41, 31, 21, 1)";
g.strokestyle = "black";
g.fill();
g.stroke();

//deurknop
g.beginPath();
g.arc(290, 550, 5, 0, 2 * Math.PI);
g.fillStyle = "yellow";
g.strokestyle = "black";
g.fill();
g.stroke();

//raam
g.beginPath();
g.rect(340, 470, 140, 80);
g.fillStyle = "lightblue";
g.strokestyle = "black";
g.fill();
g.stroke();

//piek kersboom
g.beginPath();
g.fillStyle = "rgba(255, 221, 0, 1)"
g.strokeStyle = "rgba(255, 221, 0, 1)"
g.lineWidth = 5;
g.rect(x + 562, 195, 25, 25)
g.fill();
g.stroke();

g.beginPath();
g.moveTo(x + 575, 150);
g.lineTo(x + 590, 200);
g.lineTo(x + 560, 200);
g.closePath();
g.fillStyle = "rgba(255, 221, 0, 1)"
g.strokeStyle = "rgba(255, 221, 0, 1)"
g.lineWidth = 5;
g.fill();
g.stroke();

g.fillStyle = "rgba(255, 221, 0, 1)"
g.strokeStyle = "rgba(255, 221, 0, 1)"
g.beginPath();
g.arc(x + 575, 150, 5, 0, 2 * Math.PI);
g.closePath();
g.fill();
g.stroke();


function kerstbal(x, y, color) {
    //kerstbal
    g.beginPath();
    g.arc(x + 925, y + 350, 10, 0, 2 * Math.PI);
    g.fillStyle = color;
    g.fill();
    g.stroke();
}

kerstbal(925, 350, "red");
kerstbal(875, 400, "blue");
kerstbal(975, 450, "yellow");
kerstbal(925, 500, "green");

kerstboom(200);

{
    function sneeuwvlokjes(x, y) {
        //sneeuw vlokjes
        g.fillStyle = "White"
        g.strokeStyle = "lightblue"
        g.beginPath();
        g.arc(x + 0, y + 0, 5, 0, 2 * Math.PI);
        g.closePath();
        g.fill();
        g.stroke();
    }

    for (let i = 0; i < 50; i++) {
        sneeuwvlokjes(Math.random() * 1350, Math.random() * 640, 50);
    }

    g.font = "30px Arial";
    g.fillText("Vrolijk Kerstfeest en gelukkig nieuw jaar", 500, 50);
}
setInterval(snow, 100)
