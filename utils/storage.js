const HISTORY_KEY = 'personality_quiz_history'

function getHistory() {
  return wx.getStorageSync(HISTORY_KEY) || []
}

function saveRecord(record) {
  const history = getHistory()
  history.unshift(record)
  wx.setStorageSync(HISTORY_KEY, history.slice(0, 20))
}

module.exports = {
  getHistory,
  saveRecord
}
