;(function () {
  var themeId = localStorage.getItem("opencode-theme-id")
  if (!themeId) {
    // 设置默认主题为 liquiddark
    themeId = "liquiddark"
    localStorage.setItem("opencode-theme-id", themeId)
  }

  var scheme = localStorage.getItem("opencode-color-scheme")
  if (!scheme) {
    scheme = "dark" // 默认使用暗色模式
    localStorage.setItem("opencode-color-scheme", scheme)
  }
  var isDark = scheme === "dark" || (scheme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)
  var mode = isDark ? "dark" : "light"

  // 设置主题属性
  document.documentElement.dataset.theme = themeId
  document.documentElement.dataset.colorScheme = mode

  if (themeId === "oc-1") return

  var css = localStorage.getItem("opencode-theme-css-" + themeId + "-" + mode)
  if (css) {
    var style = document.createElement("style")
    style.id = "oc-theme-preload"
    style.textContent =
      ":root{color-scheme:" +
      mode +
      ";--text-mix-blend-mode:" +
      (isDark ? "plus-lighter" : "multiply") +
      ";" +
      css +
      "}"
    document.head.appendChild(style)
  }
})()
