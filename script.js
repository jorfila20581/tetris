let canvas;
let ctx;
let FPS = 50;

let peça;
let retras = 50;
let contador = 0;

let ampleCanvas = 400;
let altCanvas = 640;

let ampleTaulell = 10
let altTaulell = 20

let ampleF = 40;
let altF = 40;

let taulell = [
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
]


let peçaGrafic = [
    [
        [
            [0, 1, 0, 0],
            [0, 1, 0, 0],
            [0, 1, 0, 0],
            [0, 1, 0, 0]
        ], [
            [0, 0, 0, 0],
            [1, 1, 1, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 1, 0],
            [0, 0, 1, 0],
            [0, 0, 1, 0],
            [0, 0, 1, 0]
        ], [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [1, 1, 1, 1],
            [0, 0, 0, 0]
        ]
    ],
    [
        [
            [0, 2, 2, 0],
            [0, 2, 2, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [2, 2, 0, 0],
            [2, 2, 0, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 2, 2, 0],
            [0, 2, 2, 0]
        ], [
            [0, 0, 0, 0],
            [0, 0, 2, 2],
            [0, 0, 2, 2],
            [0, 0, 0, 0]
        ]
    ],
    [
        [
            [0, 0, 0, 0],
            [0, 3, 3, 0],
            [3, 3, 0, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 3, 0, 0],
            [0, 3, 3, 0],
            [0, 0, 3, 0]
        ], [
            [0, 0, 0, 0],
            [0, 0, 3, 3],
            [0, 3, 3, 0],
            [0, 0, 0, 0]
        ], [
            [0, 3, 0, 0],
            [0, 3, 3, 0],
            [0, 0, 3, 0],
            [0, 0, 0, 0]
        ]
    ],
    [
        [
            [0, 0, 0, 0],
            [4, 4, 0, 0],
            [0, 4, 4, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 0, 4, 0],
            [0, 4, 4, 0],
            [0, 4, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 4, 4, 0],
            [0, 0, 4, 4],
            [0, 0, 0, 0]
        ], [
            [0, 0, 4, 0],
            [0, 4, 4, 0],
            [0, 4, 0, 0],
            [0, 0, 0, 0]
        ]
    ],
    [
        [
            [0, 5, 0, 0],
            [0, 5, 0, 0],
            [0, 5, 5, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 0, 5, 0],
            [5, 5, 5, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 5, 5, 0],
            [0, 0, 5, 0],
            [0, 0, 5, 0]
        ], [
            [0, 0, 0, 0],
            [0, 5, 5, 5],
            [0, 5, 0, 0],
            [0, 0, 0, 0]
        ]
    ],
    [
        [
            [0, 0, 6, 0],
            [0, 0, 6, 0],
            [0, 6, 6, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [6, 6, 6, 0],
            [0, 0, 6, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 6, 6, 0],
            [0, 6, 0, 0],
            [0, 6, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 6, 0, 0],
            [0, 6, 6, 6],
            [0, 0, 0, 0]
        ]
    ],
    [
        [
            [7, 7, 7, 0],
            [0, 7, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ], [
            [7, 0, 0, 0],
            [7, 7, 0, 0],
            [7, 0, 0, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 7, 0, 0],
            [7, 7, 7, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 7, 0],
            [0, 7, 7, 0],
            [0, 0, 7, 0],
            [0, 0, 0, 0]
        ]
    ],
    [
        [
            [8, 0, 8, 0],
            [8, 8, 8, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ], [
            [0, 0, 0, 0],
            [8, 8, 0, 0],
            [0, 8, 0, 0],
            [8, 8, 0, 0]
        ], [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 8, 8, 8],
            [0, 8, 0, 8]
        ], [
            [0, 0, 8, 8],
            [0, 0, 8, 0],
            [0, 0, 8, 8],
            [0, 0, 0, 0]
        ]
    ]
]


function dibuixaTaulell() {

    for (let py = 0; py <= altTaulell; py++) {
        for (let px = 0; px <= ampleTaulell; px++) {
            if (taulell[py][px] != 0) {

                ctx.fillStyle = '#32a562';

                ctx.fillRect((px - 1) * ampleF, (py - 4) * altF, ampleF, altF)
            }
        }
    }


}

let objPeça = function () {
    this.x = 0;
    this.y = 0;

    this.angle = 0;
    this.tipo = 0

    this.fila = function () {
        let filafeta = false;
        for(py=4;py<altTaulell;py++){
            filafeta = true;
            for(let px=1; px<=ampleTaulell; px++){
                if(taulell[py][px]==0){
                    filafeta=false;
                }
            }
            if(filafeta){
                for(let moverFila = py; moverFila > 0; moverFila--){
                    for(let px=1; px <= ampleTaulell; px++){
                        taulell[moverFila][px]=0
                        if(taulell[moverFila-1][px]!=0){
                            taulell[moverFila][px]=taulell[moverFila-1][px]
                        }
                    }
                }
                for(let y = altTaulell; y > 0; y--){
                    for(let x = 1; x<= ampleTaulell; x++){
                        if(taulell[y][x] == 0){
                            for(let yN = y; yN > 0; yN--){
                                taulell[y][x] = taulell[yN-1][x]
                            }
                        }
                    }
                }
            }
        }
        console.log(filafeta)
    }
    this.gameOver = function () {
        let perdut = false;
        for (px = 1; px <= ampleTaulell; px++) {
            if (taulell[3][px] != 0) {
                perdut = true;
            }
        }
        return perdut;
    }
    
    this.nova = function () {
        this.tipo = Math.floor(Math.random() * 8);
        this.x = 4
        this.y = 0
    }
    this.fixaPeça = function () {
        for (let py = 0; py < 4; py++) {
            for (let px = 0; px < 4; px++) {
                if (peçaGrafic[this.tipo][this.angle][py][px] != 0) {
                    taulell[this.y + py][this.x + px] = peçaGrafic[this.tipo][this.angle][py][px]
                }
            }
        }
    }
    this.dibuixa = function () {
        for (let py = 0; py < 4; py++) {
            for (let px = 0; px < 4; px++) {
                if (peçaGrafic[this.tipo][this.angle][py][px] != 0) {
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 1) {
                        ctx.fillStyle = '#c93333'
                    }
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 2) {
                        ctx.fillStyle = '#4ebd40'
                    }
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 3) {
                        ctx.fillStyle = '#4dc7c1'
                    }
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 4) {
                        ctx.fillStyle = '#923fb3'
                    }
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 5) {
                        ctx.fillStyle = '#a8783a'
                    }
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 6) {
                        ctx.fillStyle = '#47adbb'
                    }
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 7) {
                        ctx.fillStyle = '#9c376a'
                    }
                    if (peçaGrafic[this.tipo][this.angle][py][px] == 8) {
                        ctx.fillStyle = '#0f502c'
                    }
                    ctx.fillRect((this.x + px - 1) * ampleF, (this.y + py - 4) * altF, ampleF, altF)
                }
            }
        }
    }


    this.caer = function () {
        if (contador < retras) {
            contador++
        } else {
            if (this.colisio(this.angle, this.y + 1, this.x) == false) {
                this.y++
                contador = 0;
            } else {
                this.fixaPeça();
                this.fila();
                if (this.gameOver()) {
                    document.location.reload()
                }
                this.nova();
            }
        }

    }

    this.rotar = function () {

        let angleNou = this.angle
        if (angleNou < 3) {
            angleNou++
        } else {
            angleNou = 0
        }
        if (this.colisio(angleNou, this.y, this.x) == false) {
            this.angle = angleNou
        }

    }

    this.colisio = function (angleN, yN, xN) {
        let resultat = false;

        for (py = 0; py < 4; py++) {
            for (px = 0; px < 4; px++) {
                if (peçaGrafic[this.tipo][angleN][py][px] != 0) {
                    if (taulell[yN + py][xN + px] != 0) {
                        resultat = true;
                    }
                }
            }
        }

        return resultat;
    }

    this.abajo = function () {
        if (this.colisio(this.angle, this.y + 1, this.x) == false) {
            this.y++
        }
    }

    this.der = function () {
        if (this.colisio(this.angle, this.y, this.x + 1) == false) {
            this.x++
        }
    }

    this.izq = function () {
        if (this.colisio(this.angle, this.y, this.x - 1) == false) {
            this.x--
        }
    }
    this.nova()

}

function inicialitzaTeclat() {
    document.addEventListener('keydown', function (tecla) {
        if (tecla.key == "ArrowUp") {
            peça.rotar()
        }
        if (tecla.key == "ArrowDown") {
            peça.abajo()
        }
        if (tecla.key == "ArrowLeft") {
            peça.izq()
        }
        if (tecla.key == "ArrowRight") {
            peça.der()
        }
    })
}

function inicia() {
    canvas = document.getElementById("canvas");
    ctx = canvas.getContext('2d');

    canvas.style.width = ampleCanvas;
    canvas.style.height = altCanvas;

    peça = new objPeça();
    inicialitzaTeclat();

    const music = document.getElementById("musicafondo");
    music.loop = true;
    music.volume = 0.3;

    const startScreen = document.getElementById("start-screen");

    

    startScreen.addEventListener("click", empezarJuego);
}

function empezarJuego() {
        music.play(); 
        startScreen.style.display = "none"; 

        setInterval(function () {
            principal();
        }, 1000 / FPS);

        startScreen.removeEventListener("click", empezarJuego);
    }

function principal(){
    borrarCanvas();
    dibuixaTaulell();
    peça.caer();
    peça.dibuixa();
    empezarJuego();
}