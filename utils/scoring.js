const { QUESTIONS, RESULT_MAP } = require('../data/quiz')

const DIMENSIONS = [
  ['E', 'I'],
  ['S', 'N'],
  ['T', 'F'],
  ['J', 'P']
]

function calculateResult(answerIndexes) {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }

  QUESTIONS.forEach((question, index) => {
    const answerIndex = answerIndexes[index]
    const option = question.options[answerIndex]
    if (!option) return
    Object.keys(option.scores).forEach((key) => {
      scores[key] += option.scores[key]
    })
  })

  const code = DIMENSIONS.map(([left, right]) => (scores[left] >= scores[right] ? left : right)).join('')
  const profile = RESULT_MAP[code] || RESULT_MAP.DEFAULT

  return {
    code,
    profile,
    scores
  }
}

module.exports = {
  calculateResult
}
