// Fixed durations use elapsed time. Calendar months preserve local wall time.
export function deadline(start, {hours, months, days}) {
  const end = new Date(start)
  if (days != null) return end.setDate(end.getDate()+days)
  if (hours != null) return +end + hours * 3600000
  const day = end.getDate()
  end.setMonth(end.getMonth() + months, 1)
  const last = new Date(end.getFullYear(), end.getMonth()+1, 0)
  end.setDate(Math.min(day, last.getDate()))
  end.setHours(23,59,59,999)
  return +end
}

const clockFace = seconds => [Math.floor(seconds/3600), Math.floor(seconds/60)%60, seconds%60]
  .map(n => String(n).padStart(2,'0')).join(':')
export function remaining(end, now = Date.now()) {
  const seconds = Math.ceil((end-now)/1000)
  return seconds <= 0 ? null : clockFace(seconds)
}
export const elapsed = (start, now = Date.now()) => clockFace(Math.max(0, Math.floor((now-start)/1000)))

export function applicable(tree, answers) {
  return tree.clocks.filter(c => Object.entries(c.applies_if)
    .every(([key, values])=>values.includes(answers[key])))
}
// A prior deadline is never evidence that the prior report was filed.
export function due(clock, times) {
  if (clock.no_fixed_term) return {state:'now'}
  const start = times[clock.anchor]
  if (!Number.isFinite(start)) return {state:'waiting'}
  let end = deadline(start,clock.offset)
  if (clock.id === 'dora-initial' && clock.earlier_of && Number.isFinite(times.classification)) {
    const second = deadline(times.classification,clock.earlier_of.offset)
    end = times.classification > end ? second : Math.min(end, second)
  }
  return {state:'running',end}
}
