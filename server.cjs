const express = require('express')
const app = express()
app.use(express.json())

const rooms = new Map()
let nextId = 1

app.get('/api/rooms', (req, res) => {
  res.json([...rooms.values()])
})

// Add middleware and routes above this line.

app.listen(3000, '127.0.0.1', () => {
  console.log('Campus Rooms API on http://127.0.0.1:3000')
})