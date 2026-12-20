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

// customerSchema.pre("findOneAndDelete", async () =>{
//   console.log("PRE MIDDLEWARE")
// })

//Handle Deletion middleware
customerSchema.post("findOneAndDelete", async(data) =>{
  if(data.orders.length){
    let result = await Order.deleteMany({_id : {$in : data.orders}});
      console.log(result);
  }
})

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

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

  let result = await Customer.find({}).populate("orders");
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


//add new  item function
const addCust = async () =>{
  let newCust = new Customer({
    name : "Karan Arjun"
  })

  let newOrder = new Order({
    item: "swizz",
    price : 399
  })
  newCust.orders.push(newOrder);
  await newOrder.save();
  await newCust.save()

  console.log("added new customer")
}

//delete function

const delCust = async ()=>{
  let data = await Customer.findByIdAndDelete('6b272766089430ab3bc83b32');
  console.log(data);
}
const delOrder = async ()=>{
  let data1 = await Order.findByIdAndDelete('6b271c9bc1662e8758c826d6');
  console.log(data1);
}

//addCust();
//delCust();
delOrder();