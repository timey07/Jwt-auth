const express=require('express');
const jwt = require("jsonwebtoken");
const app=express();
app.use(express.json());
const users=[];
const JWT_SECRET = "USER_APP";
app.use(express.static("public"));
app.get("/",(req,res)=>{
     res.sendFile(__dirname+"/public/index.html")
})

app.post("/signup",(req,res)=>{
  const username = req.body.username;
  const password = req.body.password;

  users.push({
      username,
      password
  })

  res.send({
     message: "You have signed up"
  })
  console.log(users)
});

app.post("/signin", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = users.find(user => user.username === username && user.password === password);
    console.log(user)
    if (user) {
        const token = jwt.sign({
            username: user.username
        }, JWT_SECRET);

        user.token = token;
        res.send({
            token
        })
    } else {
        res.status(403).send({
            message: "Invalid username or password"
        })
    }
});

function auth(req,res,next){
    const token=req.headers.token

    if(token){
        jwt.verify(token,JWT_SECRET, (err,data) =>{
            if(err){
                res.status(401).send({
                    message:"Unauthorized"
                })
            }
            else{
                req.username=data.username
                next()
            }
        })
    }
    else{
        res.status(401).send({
                    message:"Unauthorized"
                })
    }
}

app.get("/me", auth, (req, res) => {

    const user = users.find(user => user.username === req.username);

        res.send({
            username: user.username,
            password: user.password
        })
});

app.listen(3000);