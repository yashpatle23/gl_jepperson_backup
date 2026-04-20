const express = require('express')
const { generateEntryFromLLM } = require('../services/llmService')

const router = express.Router()

router.post('/generate-entry', async (req, res) => {
  try {
    const { transactionText } = req.body

    if (!transactionText || typeof transactionText !== 'string') {
      return res.status(400).json({
        error: 'transactionText is required and must be a string.',
      })
    }

    const result = await generateEntryFromLLM(transactionText)
    return res.json(result)
  } catch (error) {
    return res.status(500).json({
      error: 'Failed to generate journal entry.',
      details: error.message,
    })
  }
})

module.exports = router
