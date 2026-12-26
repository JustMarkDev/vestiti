export function check(condition, message) {
  if (!condition) throw new Error(message);
}

export function assertText(actual, expected, label) {
  const text = String(actual ?? "");
  check(
    text.toLowerCase().includes(expected.toLowerCase()),
    `${label}: atteso "${expected}", trovato "${text.replace(/\s+/g, " ").slice(0, 400)}"`,
  );
}
