const express = require('express')
const cors = require('cors')
const entryRoutes = require('./routes/entryRoutes')

const app = express()

app.use(cors())
app.use(express.json())
app.use(entryRoutes)

app.get('/health', (_, res) => {
  res.json({ status: 'ok' })
})

module.exports = app
