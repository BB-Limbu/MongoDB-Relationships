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

const Order = mongoose.model("Order", orderSchema);

const addOrders = async ()=>{
    let res = await Order.insertMany([
        {item : "Somasa", price : 199},
        {item : "Chips", price : 299},
        {item : "Chocolates", price : 599},
    ])
    console.log(res);
}

addOrders();
