const quantityText = "3";
const priceText = "12.5";
const discountText = "5 ლარი";
const quantity = Number(quantityText);
const price = Number(priceText);
const discount = parseFloat(discountText);

console.log("რაოდენობა:", quantity, typeof quantity);
console.log("ფასი:", price, typeof price);
console.log("ფასდაკლება:", discount, typeof discount);

let total = price * quantity;
console.log('ჯამი:', total);
console.log('ფასდაკლებით:', total - discount);