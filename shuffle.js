// Fisher–Yates works on a copy so callers can also pass live DOM collections.
export function shuffled(items) {
  const order = Array.from(items);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
