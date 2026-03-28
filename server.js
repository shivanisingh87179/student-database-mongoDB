const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const Student = require("./models/Student")
const User = require("./models/User")

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")

function auth(req, res, next) {
  const token = req.headers["authorization"]
  if (!token) return res.send("Access denied")

  try {
    jwt.verify(token, "secretkey")
    next()
  } catch {
    res.send("Invalid token")
  }
}

app.post("/register", async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10)
  const user = new User({ username: req.body.username, password: hash })
  await user.save()
  res.send("Registered")
})

app.post("/login", async (req, res) => {
  const user = await User.findOne({ username: req.body.username })
  if (!user) return res.send("User not found")

  const valid = await bcrypt.compare(req.body.password, user.password)
  if (!valid) return res.send("Wrong password")

  const token = jwt.sign({ id: user._id }, "secretkey")
  res.json({ token })
})

app.post("/students", auth, async (req, res) => {
  const student = new Student(req.body)
  await student.save()
  res.send("Added")
})

app.get("/students", auth, async (req, res) => {
  const data = await Student.find()
  res.json(data)
})

app.delete("/students/:id", auth, async (req, res) => {
  await Student.findByIdAndDelete(req.params.id)
  res.send("Deleted")
})

app.listen(3000, () => console.log("Server running"))