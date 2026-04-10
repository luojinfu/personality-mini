const { QUESTIONS } = require('../../data/quiz')
const { calculateResult } = require('../../utils/scoring')
const { saveRecord } = require('../../utils/storage')

Page({
  data: {
    questions: QUESTIONS,
    currentIndex: 0,
    answers: []
  },

  chooseOption(event) {
    const optionIndex = Number(event.currentTarget.dataset.index)
    const answers = this.data.answers.slice()
    answers[this.data.currentIndex] = optionIndex

    if (this.data.currentIndex === this.data.questions.length - 1) {
      const result = calculateResult(answers)
      const record = {
        id: Date.now(),
        createdAt: new Date().toLocaleString(),
        answerIndexes: answers,
        code: result.code,
        profile: result.profile,
        scores: result.scores
      }
      saveRecord(record)
      wx.redirectTo({
        url: `/pages/result/index?id=${record.id}`
      })
      return
    }

    this.setData({
      answers,
      currentIndex: this.data.currentIndex + 1
    })
  },

  goPrev() {
    if (this.data.currentIndex === 0) return
    this.setData({
      currentIndex: this.data.currentIndex - 1
    })
  }
})
