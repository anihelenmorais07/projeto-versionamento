let preco = 50;
let quantidade = 3;

let subtotal = preco * quantidade;
let desconto = 0;

if (subtotal > 100) {
    desconto = subtotal * 0.10;
}

let total = subtotal - desconto;
let frete = 0;

if (total < 150) {

}
    frete = 15;

    let valorFinal = total + frete;

    console. log("preco unitario: R$" + preco);
    console.log("quantidade: " + quantidade);
    console.log("subtotal: R$" + subtotal);
    console.log("desconto: R$" + desconto);
    console.log("frete: R$" + frete);
    console.log("total com frete: R$" + valorFinal);
