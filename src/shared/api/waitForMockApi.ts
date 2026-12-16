export async function waitForMockApi() {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 350));

  if (!navigator.onLine) {
    throw new Error("Проверьте подключение к сети и повторите попытку.");
  }
}
