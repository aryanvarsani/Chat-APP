import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
const app = express();
const port = 3000;

app.use(bodyParser.json())
app.use(cors())
app.use(express.json());

const dbURI = 'mongodb://localhost:27017/chatapp';

const mongodb= async ()=>{
    await mongoose.connect(dbURI)
     .then(() => console.log('Connected to MongoDB'))
      .catch((err) => console.error('Failed to connect to MongoDB', err));
}
mongodb();
const userSchema=new mongoose.Schema({
    name:String,
    dob:Date,
    email:String,
    password:String,
    friends:Array
})

const massageSchema=new mongoose.Schema({
  chatId:{
    type:String,
  },
  senderId:{
    type:String,
  },
  text:{
    type:String,
  }
},{
  timestamps:true,
}
)

const chatSchema=new mongoose.Schema({
  member:{
    type:Array,
  }
},{
 timestamps:true,
})
 
const chatmodel=mongoose.model('chat',chatSchema);
const massagemodel=mongoose.model('massage',massageSchema);
const usermodel=mongoose.model('User',userSchema);
app.post('/signup', async (req, res) => {
    try {
      const user = new usermodel(req.body);
      
        await user.save();
        res.status(201).send(user);
    
      
    } catch (error) {
      res.status(400).send(error);
    }
});

app.post('/login',async (req,res)=>{
    let e=req.body.email
    let u=await usermodel.findOne({email:e})
    if(u){
      if(u.password===req.body.password){
        res.status(201).json({x:true,usser:u})
        
      }else{
        res.status(401).send({x:false})
      }
    }else{
      res.status(401).send({x:false})
    }
});
app.get('/getfriend/:id',async(req,res)=>{
   let userid=req.params.id;
   const currentUser = await usermodel.findById(userid);
   const friends = currentUser.friends;
   res.send(friends)
})
app.post('/friendlist',async (req,res)=>{
  
  const currentUser = await usermodel.findById(req.body._id);
  const friends = currentUser.friends;
  let friendlist = await usermodel.find({_id: { $nin: [...friends, req.body._id] }});
  // console.log(friendlist);
  
  res.status(201).send(friendlist)
})

app.post('/addfriend',async (req,res)=>{
  const {user,item}=req.body;
  const updateduser=await usermodel.findByIdAndUpdate(user._id,
    {$push:{friends:item}},
    {new:true}
  )
  const updateduser2=await usermodel.findByIdAndUpdate(item._id,
    {$push:{friends:user}},
    {new:true}
  )
  res.send(updateduser2)
})

app.post('/getmasseges/:chatid',async (req,res)=>{
   const chatid=req.params.chatid;
   const masseges=await massagemodel.find({chatId:chatid});
   res.send(masseges); 
})

// app.post('/getchat',async(req,res)=>{
//   const user1=req.body.user1;
//   const user2=req.body.user2;
  
// })

app.post('/chat/:user1/:user2',async(req,res)=>{
  const user1=req.params.user1;
  const user2=req.params.user2;
  const chat=new chatmodel({member:[user1,user2]})
  await chat.save();
  res.send(chat);
})

app.post('/massege/:chatid/:senderid',async (req,res)=>{
   const chatid=req.params.chatid;
   const senderid=req.params.senderid;
   const text=req.body.text;
   const massege = new massagemodel({chatId:chatid,senderId:senderid,text:text});
   await massege.save()
   res.send(massege);
})

app.post('/currentchat/:userId/:senderId',async(req,res)=>{
  const chat = await chatmodel.findOne({
    $or: [
        { member: { $all: [req.params.userId, req.params.secondId] } },
        { member: { $all: [req.params.senderId, req.params.userId] } }
    ]
   });
  res.send(chat)
})

app.get('/',(req,res)=>{
    res.send("hello wolrd");
})



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});