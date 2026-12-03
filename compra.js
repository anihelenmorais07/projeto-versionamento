let preco = 50;
let quantidade = 3;

let subtotal = preco * quantidade;
let desconto = 0;

if (subtotal > 100) {
    desconto = subtotal * 0.10;
}
let total = subtotal - desconto;

console. log(total);