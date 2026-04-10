const { getHistory } = require('../../utils/storage')

Page({
  data: {
    record: null,
    dimensionRows: []
  },

  onLoad(options) {
    const history = getHistory()
    const record = history.find((item) => String(item.id) === String(options.id)) || history[0] || null
    this.setData({
      record,
      dimensionRows: record ? this.buildDimensionRows(record.scores || {}) : []
    })
  },

  buildDimensionRows(scores) {
    return [
      { label: 'Energy', left: 'E', leftScore: scores.E || 0, right: 'I', rightScore: scores.I || 0 },
      { label: 'Focus', left: 'S', leftScore: scores.S || 0, right: 'N', rightScore: scores.N || 0 },
      { label: 'Decision', left: 'T', leftScore: scores.T || 0, right: 'F', rightScore: scores.F || 0 },
      { label: 'Rhythm', left: 'J', leftScore: scores.J || 0, right: 'P', rightScore: scores.P || 0 }
    ]
  },

  restart() {
    wx.redirectTo({
      url: '/pages/quiz/index'
    })
  },

  goHistory() {
    wx.navigateTo({
      url: '/pages/history/index'
    })
  },

  onShareAppMessage() {
    const profile = this.data.record ? this.data.record.profile : null
    return {
      title: profile ? `I got ${profile.code} on Persona Lab` : 'Persona Lab personality snapshot',
      path: '/pages/home/index'
    }
  }
})
