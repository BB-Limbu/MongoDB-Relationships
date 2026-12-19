const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
  .then(() => console.log("One to many connected!"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationshipsDemo");
}

const userSchema = new Schema({
  username: String,
  email: String,
});

const postSchema = new Schema({
  content: String,
  likes: Number,
  user: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});


const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

const getData = async ()=>{
    let result = await Post.findOne({}).populate("user");
    console.log(result);
}
getData();

/*

//Function
const addData = async () =>{
    // let user1 = new User({
    //     username : "Rahul",
    //     email :"rahul@gmail.com"
    // })

    let user = await User.findOne({username: "Rahul"})

    // let post1 = new Post({
    //     content : "Hello world!",
    //     likes : 7,
    // })

    let post2  = new Post({
        content : " Bye Bye!",
        likes : 23
    })

   // post1.user =  user1;
    post2.user = user;

   //await user1.save();
   await post2.save()
}

addData();

//Delete function from DB
const del = async () =>{
    await Post.findByIdAndDelete("6b25e4ea250417abccdf9069");
    await User.findByIdAndDelete("6b25e4ea250417abccdf9069");
}

del();
*/