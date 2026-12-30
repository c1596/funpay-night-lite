(() => {
  let changed = false
  function apply(night) {
    document.documentElement.toggleAttribute("data-fpn-night", night)
  }
  function start() {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local" || !changes.night) return
      changed = true
      apply(changes.night.newValue !== false)
    })
    chrome.storage.local.get({night: true}).then(({night}) => {
      if (!changed) apply(night)
    })
  }
  if (document.documentElement) start()
  else {
    const observer = new MutationObserver(() => {
      if (!document.documentElement) return
      observer.disconnect()
      start()
    })
    observer.observe(document, {childList:true})
  }
})()
