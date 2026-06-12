let nextOrderId = 1;
let nextPizzaId = 1;
let cashInRegister = 100;
const orderQueue: Order[] = [];

type Pizza = {
  id: number;
  name: string;
  price: number;
};

type Order = {
  id: number;
  pizza: Pizza;
  status: "ordered" | "completed" | "cancelled";
};

const menu: Pizza[] = [];

/**
 * Challenge:
 * Fix the addNewPizza function using the Omit utility type. This might
 * require more than just changing the "Pizza" typed `pizzaObj` parameter.
 * Return the new pizza object (with the id added) from the function.
 */
const addNewPizza = (pizzaObj: Omit<Pizza, "id">): Pizza => {
  const newPizza = { id: nextPizzaId++, ...pizzaObj };
  menu.push(newPizza);
  return newPizza;
};

const placeOrder = (pizzaName: string): Order | undefined => {
  const selectedPizza = menu.find((menuObj) => menuObj.name === pizzaName);
  if (!selectedPizza) {
    console.error(`selected pizza: ${selectedPizza}, for pizza name: ${pizzaName}`);
    return;
  }
  cashInRegister += selectedPizza.price;
  const newOrder: Order = {
    id: nextOrderId++,
    pizza: selectedPizza,
    status: "ordered",
  };
  orderQueue.push(newOrder);
  return newOrder;
};

const completeOrder = (orderId: number): Order | undefined => {
  const selectedOrder = orderQueue.find((orderObj) => orderObj.id === orderId);
  if (!selectedOrder) {
    console.error(`selected order: ${selectedOrder}, for the orderId: ${orderId}`);
    return;
  }
  selectedOrder.status = "completed";
  return selectedOrder;
};

const cancelOrder = (orderId: number): Order | undefined => {
  const selectedOrder = orderQueue.find((eachOrder) => eachOrder.id === orderId);
  if (!selectedOrder) {
    console.error(`selected orderId: ${orderId} to cancel is not present in the order queue`);
    return;
  }
  selectedOrder.status = "cancelled";
  return selectedOrder;
};

const getOrdersByStatus = (status: string): Order[] => orderQueue.filter((order) => order.status === status);

const displayMenu = (): void => {
  menu.forEach((eachMenu, index) => {
    console.log(`${index + 1}. ${eachMenu.name} - $${eachMenu.price}`);
  });
};

addNewPizza({ name: "Chicken Bacon Ranch", price: 12 });
addNewPizza({ name: "BBQ Chicken", price: 12 });
addNewPizza({ name: "Spicy Sausage", price: 11 });
addNewPizza({ name: "Margherita", price: 8 });
addNewPizza({ name: "Pepperoni", price: 10 });
addNewPizza({ name: "Hawaiian", price: 10 });
addNewPizza({ name: "Veggie", price: 9 });

const getPizzaDetail = (identifier: string | number): Pizza | undefined => {
  if (typeof identifier === "string") {
    return menu.find((p) => p.name.toLowerCase() === identifier.toLowerCase());
  } else if (typeof identifier === "number") {
    return menu.find((p) => p.id === identifier);
  } else {
    throw new TypeError(`identifier: ${typeof identifier} must be of the type string or number`);
  }
};
// console.log("Pizza detail: ", getPizzaDetail("Chicken Bacon Ranch"));

// placeOrder("Chicken Bacon Ranch");
// completeOrder(1);

displayMenu();
// console.log("Cash in register:", cashInRegister);
// console.log("Order queue:", orderQueue);
