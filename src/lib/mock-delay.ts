export function mockDelay(ms = 300 + Math.random() * 200) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
