async function showState(night) {
  await Promise.all([
    chrome.action.setIcon({path: night ? "moon.png" : "sun.png"}),
    chrome.action.setTitle({title: "FunPay Night Lite — " +
      (night ? "выключить" : "включить") + " тёмную тему"})
  ])
}

async function refresh() {
  const {night} = await chrome.storage.local.get({night: true})
  await showState(night)
}

let queue = Promise.resolve()
chrome.action.onClicked.addListener(() => {
  queue = queue.then(async () => {
    const {night} = await chrome.storage.local.get({night: true})
    await chrome.storage.local.set({night: !night})
    await showState(!night)
  }).catch(console.error)
  return queue
})
chrome.runtime.onInstalled.addListener(refresh)
chrome.runtime.onStartup.addListener(refresh)
