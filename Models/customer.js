const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
  .then(() => console.log("Database connected!"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationshipsDemo");
}

const orderSchema = new Schema({
  item: String,
  price: Number,
});

const customerSchema = new Schema({
  name: String,
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});

const Order = mongoose.model("Order", orderSchema);
const customer = mongoose.model("customer", customerSchema);

const findCustomer = async () => {
  
  // let cust1 = new customer({
  //   name: "Rahul",
  // });
  // let order1 = await Order.findOne({item : "Chips"});
  // let order2 = await Order.findOne({item: "Chocolates"});

  // cust1.orders.push(order1);
  // cust1.orders.push(order2);

  // let result = await cust1.save();
  // console.log(result);

  let result = await customer.find({}).populate("orders");
  console.log(result[0]);
};

findCustomer();

// const addOrders = async ()=>{
//     let res = await Order.insertMany([
//         {item : "Somasa", price : 199},
//         {item : "Chips", price : 299},
//         {item : "Chocolates", price : 599},
//     ])
//     console.log(res);
// }

// addOrders();

const addCust = async () =>{
  let newCust = new customer({
    name : "Karan Arjun"
  })

  let newOrder = new Order({
    item: "Pizza",
    price : 299
  })
  newCust.orders.push(newOrder);
  await newOrder.save();
  await newCust.save()

  console.log("added new customer")
}

addCust();