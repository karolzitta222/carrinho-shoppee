import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

//criando dois itens
const item1 = await createItem("Urso de pelucia da Hello Kitty", 100.99, 2);
const item2 = await createItem("Blusa do cruseiro original", 196.99, 3);
const item3 = await createItem("saia short para treino", 50.99, 4);
const item4 = await createItem("tela samsumg galaxy s22 ultra", 1250.99, 3);

// adicionei itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);
await cartService.addItem(myCart, item4);

await cartService.removeItem(myCart, item1);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item3);
await cartService.removeItem(myCart, item4);

await cartService.displaycart(myCart);
// deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
