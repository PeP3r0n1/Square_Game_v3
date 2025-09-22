//pegar o canvas do HTML
let canvas = document.getElementById("gameArea");
let ctx = canvas.getContext("2d");//"ctx" é o pincel


//Constantes do jogo
const tamanho_jogador = 30;//tamanho do jogador
const velocidade_jogador = 5;//velocidade do jogador


// jogador (quadrado vermelho)
let jogador = {x : 50, y : 50, tamanho : tamanho_jogador, cor : "red" };


// inimigos (array de objetos)
let inimigos = [
{x : 200, y : 200, tamanho : 40, cor : "blue"},
{x : -50, y : -50, tamanho : 60, cor : "yellow"},
{x : -30, y : -100, tamanho : 30, cor : "green"}
];


//movimentação do jogador
let teclas = {};
document.addEventListener("keydown", function(event) {;
teclas[event.key] = true;
});
document.addEventListener("keyup", function(event) {;
teclas[event.key] = false;
});


//função para atualizar a posição do jogador
function atualizarJogador() {
    if(teclas["ArrowUp"]) jogador.y -= velocidade_jogador;
    if(teclas["ArrowDown"]) jogador.y += velocidade_jogador;
    if(teclas["ArrowLeft"]) jogador.x -= velocidade_jogador;
    if(teclas["ArrowRight"]) jogador.x += velocidade_jogador;

//limites do canvas
if(jogador.x < 0) jogador.x = 0; //Limite do mapa (esquerda)
if(jogador.y < 0) jogador.y = 0; //Limite do mapa (cima)
if(jogador.x + jogador.tamanho > canvas.width) jogador.x = canvas.width - jogador.tamanho;//limite do mapa (direita)
if(jogador.y + jogador.tamanho > canvas.height) jogador.y = canvas.height - jogador.tamanho;//limite do mapa (baixo)
}


// função para desenhar o jogador
function desenharJogador() {
    ctx.fillStyle = jogador.cor;
    ctx.fillRect(jogador.x, jogador.y, jogador.tamanho, jogador.tamanho);
}


// função para desenhar o inimigo
function desenharInimigos() {
    inimigos.forEach(function(inimigo) {
    ctx.fillStyle = inimigo.cor;
    ctx.fillRect(inimigo.x, inimigo.y, inimigo.tamanho, inimigo.tamanho);
});
}

//função de colisão
function houveColisao(jogador,inimigo) {
    return(
        jogador.x < inimigo.x + inimigo.tamanho &&
        jogador.x + jogador.tamanho > inimigo.x &&
        jogador.y < inimigo.y + inimigo.tamanho &&
        jogador.y + jogador.tamanho > inimigo.y
    ); 
}

    // funcao do jogo
    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height); // limpa o canvas

        atualizarJogador();//atualiza a posição do jogador
        desenharJogador();//desenha o jogador
        desenharInimigos();//desenha os inimigos

        //checa colisão com cada inimigo
        inimigos.forEach(function(inimigo) {
            if(houveColisao(jogador,inimigo)) {
                alert("COLISÃO!!!");//alerta quando tem colisão
                jogador.x = 50;//reinicia a sua posição
                jogador.y = 50;//reinicia a sua posição
            }
        });
        requestAnimationFrame (gameLoop);//repete o loop
    }
        gameLoop();