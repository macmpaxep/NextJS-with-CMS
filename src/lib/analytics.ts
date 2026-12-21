declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void;
  }
}

// Конверсия: успешно отправленная заявка с сайта
export function trackOrderCreated() {
  try {
    window.oaiq?.("measure", "order_created", { type: "contents" });
  } catch {
    // аналитика не должна ломать форму
  }
}
