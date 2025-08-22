let shoppingList = ['Milk', 'Eggs', 'Bread', 'Butter'];

// add two items to the shoppingList
shoppingList.push('Cheese', 'Yogurt', 'Bananas');
console.log('add two items to the shoppingList: ', shoppingList);

// delete the last item from the shoppingList
shoppingList.pop();
console.log('delete the last item from the shoppingList: ', shoppingList);

// Review:
// shift(); pop(); splice(index, count); filter()

// shoppingList.shift();
// console.log('delete the first item from the shoppingList: ', shoppingList);

// shoppingList.splice(5, 1)
// console.log('delete item from the shoppingList: ', shoppingList);

// shoppingList.splice(5, 1, 'Bananas')
// console.log('replace item from the shoppingList: ', shoppingList);

// let newShoppingList = shoppingList.filter(item => item !== 'Yogurt');
// console.log('filter out Yogurt from the shoppingList: ', newShoppingList);

//add shopping cart limit logic (show only first 5 items and display full message)
for (i = 0; i < shoppingList.length; i++) {
  if (i >= 5) {
    console.log('Your shopping cart is full ');
    break;
  }
  console.log(`${i + 1} ` + shoppingList[i]);
}

//add checkCart and showList functions for shopping list
const checkCart = (list) => {
  if (list.length > 5) {
    console.log('Your shopping cart is full ');
  } else {
    console.log('Your shopping cart is not full ');
  }
};
const showList = (list) => {
  list.forEach((item, index) => {
    console.log(`${index + 1}. ${item}`);
  });
};
checkCart(shoppingList);
showList(shoppingList);

// add findItem function to check if item exists in shoppingList
const findItem = (item) => {
  return shoppingList.includes(item);
};
console.log(findItem('Bananas'));
console.log(findItem('Eggs'));

// add item object with name, price and quantity
let item = {
  name: 'Milk',
  price: 12,
  quantity: 2,
};
console.log(item.name);
console.log(item.price);
console.log(item.quantity);
