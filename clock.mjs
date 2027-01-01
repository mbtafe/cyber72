// Fixed durations use elapsed time. Calendar months preserve local wall time.
export function deadline(start, {hours, months, days}) {
  const end = new Date(start)
  if (days != null) return end.setDate(end.getDate()+days)
  if (hours != null) return +end + hours * 3600000
  const day = end.getDate()
  end.setMonth(end.getMonth() + months, 1)
  const last = new Date(end.getFullYear(), end.getMonth()+1, 0)
  end.setDate(Math.min(day, last.getDate()))
  return +end
}

export function remaining(end, now = Date.now()) {
  const seconds = Math.ceil((end-now)/1000)
  if (seconds <= 0) return null
  return [Math.floor(seconds/3600), Math.floor(seconds/60)%60, seconds%60]
    .map(n => String(n).padStart(2,'0')).join(':')
}

export function applicable(tree, answers) {
  return tree.clocks.filter(c => Object.entries(c.applies_if)
    .every(([key, values])=>values.includes(answers[key])))
}
export function due(tree, id, start, seen = new Set()) {
  if (id === 'awareness') return start
  const clock = tree.clocks.find(c=>c.id===id)
  if (!clock || seen.has(id)) throw Error('Invalid anchor '+id)
  return deadline(due(tree,clock.anchor,start,seen.add(id)),clock.offset)
}
