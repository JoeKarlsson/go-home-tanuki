// Sends a Plausible custom event. public/analytics.js defines window.plausible
// (a queue until the script loads); bots and headless browsers never get it.
export function trackEvent(name, props) {
  window.plausible?.(name, props && { props });
}

// Scores are in the thousands after a few seconds of flight (distance alone
// adds about 120 a second), so the buckets follow that scale
export function scoreBucket(score) {
  if (score < 100) return '0-99';
  if (score < 1000) return '100-999';
  if (score < 5000) return '1000-4999';
  return '5000+';
}
