/** Move an item from one index to another in an array. */
export function reorderList(items, fromIndex, toIndex) {
  if (fromIndex === toIndex) return items
  const next = [...items]
  const [removed] = next.splice(fromIndex, 1)
  next.splice(toIndex, 0, removed)
  return next
}
