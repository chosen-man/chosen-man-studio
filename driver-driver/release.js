// Both pages link to GitHub's latest release until its production APK is verified.
// Keep these checks in sync with AppRelease.fromGitHub in the Android app.
(() => {
  const repo = 'chosen-man/driver-driver'
  const releases = 'https://github.com/' + repo + '/releases'
  const version = /^v(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})$/
  let lastCheck = 0

  function productionApk(release) {
    const tag = release?.tag_name
    if (release.draft !== false || release.prerelease !== false ||
        typeof tag !== 'string' || !version.test(tag) ||
        release.html_url !== releases + '/tag/' + tag || !Array.isArray(release.assets)) return

    const name = 'Driver-Driver-' + tag + '.apk'
    const url = releases + '/download/' + tag + '/' + name
    if (release.assets.some(asset => asset?.name === name && asset.state === 'uploaded' &&
        Number.isSafeInteger(asset.size) && asset.size > 0 && asset.browser_download_url === url)) {
      return { tag, url }
    }
  }

  function show(apk) {
    const destination = apk ? apk.url : releases + '/latest'
    document.querySelectorAll('[data-dd-download]').forEach(link => { link.href = destination })
    const label = document.querySelector('[data-dd-version]')
    if (label.matches('a')) {
      label.textContent = apk ? apk.tag : 'Latest release'
    } else {
      label.hidden = !apk
      label.textContent = apk ? ' / ' + apk.tag : ''
    }

    const script = document.getElementById('site-schema')
    const metadata = JSON.parse(script.textContent)
    const app = (metadata['@graph'] || [metadata]).find(item => item['@id'] === 'https://chosenman.studio/#driver-driver')
    if (!app) return
    app.downloadUrl = destination
    if (apk) app.softwareVersion = apk.tag.slice(1)
    else delete app.softwareVersion
    script.textContent = JSON.stringify(metadata)
  }

  async function refresh() {
    const now = Date.now()
    if (now >= lastCheck && now - lastCheck < 60000) return
    lastCheck = now
    // A tab restored after a release should never keep pointing at the old file.
    if (document.querySelector('[data-dd-download]').href !== releases + '/latest') show(null)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 6000)
    try {
      const result = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
        credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal: controller.signal
      })
      if (!result.ok) return
      const apk = productionApk(await result.json())
      if (apk) show(apk)
    } catch {
      // Network errors, API rate limits and missing assets all leave /latest usable.
    } finally {
      clearTimeout(timeout)
    }
  }

  refresh()
  window.addEventListener('pageshow', event => { if (event.persisted) refresh() })
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() })
})()
