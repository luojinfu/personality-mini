const { getHistory } = require('../../utils/storage')

Page({
  data: {
    history: []
  },

  onShow() {
    this.setData({
      history: getHistory()
    })
  },

  viewDetail(event) {
    const id = event.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/result/index?id=${id}`
    })
  }
})
