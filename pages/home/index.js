const { PRODUCT_META } = require('../../data/quiz')

Page({
  data: {
    meta: PRODUCT_META
  },

  startQuiz() {
    wx.navigateTo({
      url: '/pages/quiz/index'
    })
  },

  viewHistory() {
    wx.navigateTo({
      url: '/pages/history/index'
    })
  },

  onShareAppMessage() {
    return {
      title: 'Persona Lab | A quick personality snapshot',
      path: '/pages/home/index'
    }
  }
})
