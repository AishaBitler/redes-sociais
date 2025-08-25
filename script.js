// Criação do JSON
var json1 = `{
    "nome": "Instagram",
    "imagem": "<img src='img/instagram-removebg-preview.png' width='200px'>",
    "link": "https://www.instagram.com/"
}`

var json2 = `{
    "nome": "Tik Tok",
    "imagem": "<img src='img/tiktok-removebg-preview.png' width='200px'>",
    "link": "https://www.tiktok.com/pt-BR/"
}`

var json3 = `{
    "nome": "Whatsapp",
    "imagem": "<img src='img/whatsapp.png' width='200px'>",
    "link": "https://www.whatsapp.com/?lang=pt_BR"
}`

var json4 = `{
    "nome": "Twitter",
    "imagem": "<img src='img/x.png' width='200px'>",
    "link": "https://twitter.com/"
}`

var json5 = `{
    "nome": "Youtube",
    "imagem": "<img src='img/youtube.png' width='200px'>",
    "link": "https://www.youtube.com/"
}`

// Converter as strings para objetos
var dados1 = JSON.parse(json1)
var dados2 = JSON.parse(json2)
var dados3 = JSON.parse(json3)
var dados4 = JSON.parse(json4)
var dados5 = JSON.parse(json5)

var link1 = `<a href="${dados1.link}" target="_blank">Acesse o site</a>`
var link2 = `<a href="${dados2.link}" target="_blank">Acesse o site</a>`
var link3 = `<a href="${dados3.link}" target="_blank">Acesse o site</a>`
var link4 = `<a href="${dados4.link}" target="_blank">Acesse o site</a>`
var link5 = `<a href="${dados5.link}" target="_blank">Acesse o site</a>`

// Função para limpar todos os campos
function limpar() {
    document.getElementById('nome').innerHTML = ''
    document.getElementById('imagem').innerHTML = ''
    document.getElementById('link').innerHTML = ''
    document.getElementById('nome2').innerHTML = ''
    document.getElementById('imagem2').innerHTML = ''
    document.getElementById('link2').innerHTML = ''
    document.getElementById('nome3').innerHTML = ''
    document.getElementById('imagem3').innerHTML = ''
    document.getElementById('link3').innerHTML = ''
    document.getElementById('nome4').innerHTML = ''
    document.getElementById('imagem4').innerHTML = ''
    document.getElementById('link4').innerHTML = ''
    document.getElementById('nome5').innerHTML = ''
    document.getElementById('imagem5').innerHTML = ''
    document.getElementById('link5').innerHTML = ''
}

// Funções dos botões
function apertar1() {
    limpar()
    document.getElementById('nome').innerHTML = dados1.nome
    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('link').innerHTML = link1
}

function apertar2() {
    limpar()
    document.getElementById('nome2').innerHTML = dados2.nome
    document.getElementById('imagem2').innerHTML = dados2.imagem
    document.getElementById('link2').innerHTML = link2
}

function apertar3() {
    limpar()
    document.getElementById('nome3').innerHTML = dados3.nome
    document.getElementById('imagem3').innerHTML = dados3.imagem
    document.getElementById('link3').innerHTML = link3
}

function apertar4() {
    limpar()
    document.getElementById('nome4').innerHTML = dados4.nome
    document.getElementById('imagem4').innerHTML = dados4.imagem
    document.getElementById('link4').innerHTML = link4
}

function apertar5() {
    limpar()
    document.getElementById('nome5').innerHTML = dados5.nome
    document.getElementById('imagem5').innerHTML = dados5.imagem
    document.getElementById('link5').innerHTML = link5
}

// Apenas para depuração
console.log(dados1)
console.log(dados2)
console.log(dados3)
console.log(dados4)
console.log(dados5)
