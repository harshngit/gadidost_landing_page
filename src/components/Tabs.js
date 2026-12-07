// Arrow-key / Home / End navigation for any element with role="tablist".
export function handleTabKeys(e, count, current, select) {
  const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
  let next = null
  if (e.key in keys) next = (current + keys[e.key] + count) % count
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = count - 1
  if (next === null) return
  e.preventDefault()
  select(next)
  e.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus()
}

export function tabProps(group, index, active) {
  return {
    role: 'tab',
    id: `${group}-tab-${index}`,
    'aria-selected': active,
    'aria-controls': `${group}-panel`,
    tabIndex: active ? 0 : -1,
  }
}

export function panelProps(group, index) {
  return {
    role: 'tabpanel',
    id: `${group}-panel`,
    'aria-labelledby': `${group}-tab-${index}`,
  }
}
