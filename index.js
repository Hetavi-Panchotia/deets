const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

const users = [
    {att:80 , uid : 108563 , total_sub : 14 , bonus : 70 , name : "Hetavi"},
    {att:60 , uid : 108243 , total_sub : 12 , bonus : 20 , name : "Ravi"},
    {att:99 , uid : 108518 , total_sub : 5 , bonus : 37 , name : "Pip"}
]

app.get("/user/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const user = users.find(u => u.uid === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});



app.use(express.json());

app.post("/user", (req, res) => {
  const newUser = {
    att: req.body.att,
    uid : req.body.uid,
    total_sub : req.body.total_sub,
    bonus : req.body.bonus,
    name: req.body.name,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created",
    user: newUser
  });
});


app.put("/user/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const index = users.findIndex(u => u.uid === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    att: req.body.att,
    uid : req.body.uid,
    total_sub : req.body.total_sub,
    bonus : req.body.bonus,
    name: req.body.name
  };

  res.status(200).json({
    message: "User replaced",
    user: users[index]
  });
});


app.delete("/user/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const index = users.findIndex(u => u.uid === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  res.status(204).end();
});


app.patch("/user/:uid", (req, res) => {
  const userId = Number(req.params.uid);
  const user = users.find(u => u.uid === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.att) user.att = req.body.att;
  if (req.body.total_sub) user.total_sub = req.body.total_sub;
  if (req.body.bonus) user.bonus = req.body.bonus;

  res.status(200).json({
    message: "User updated",
    user
  });
});



app.listen(3000, () => {
  console.log("Server started on port 3000");
});