const mongoose = require("mongoose");
const {Schema} = mongoose;

<<<<<<< HEAD
main().then(() => console.log("DB is connected"))
.catch((err) => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationshipsDemo');
}

//Define User Schema
const userSchema = new Schema({
    username : String,
    addresses : [
        {
            _id : false,
            location : String,
            city : String
        }
    ]
})

const User = mongoose.model("User", userSchema);


//to add data inside userSchema
//function
const addUsers = async ()=>{
    let user1 = new User({
        username : "Bal Bahadur",
        addresses : [{
            location : "221B Industrial Area",
            city : "White Filed"
        }]
    })
    user1.addresses.push({location : "225B M G Road", city : "K.R Puram"});
   let result =  await user1.save();
   console.log(result);
}
addUsers();
