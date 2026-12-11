/**
 * Intercept unmodified primary-button clicks on semantic <a href="..."> links
 * for instant History API SPA navigation, while preserving Cmd/Ctrl/Shift/Alt
 * clicks, middle-clicks, and native crawler link discovery.
 */
export function isModifiedEvent(e) {
  return Boolean(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}

export function handleSpaClick(e, onNavigate) {
  if (e.defaultPrevented || e.button !== 0 || isModifiedEvent(e)) {
    return
  }
  e.preventDefault()
  onNavigate()
}
