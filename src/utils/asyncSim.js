export const delay = (ms = 450) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const simulateAsyncOperation = async (
  actionFn,
  {
    delayMs = 450,
    shouldFail = false,
    errorMessage = 'Gagal terhubung ke server simulasi. Silakan coba lagi.'
  } = {}
) => {
  await delay(delayMs);

  if (shouldFail) {
    throw new Error(errorMessage);
  }

  return actionFn();
};
