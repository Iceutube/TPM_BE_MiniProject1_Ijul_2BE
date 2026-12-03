/**
 * Menunggu selama durasi tertentu menggunakan Promise & setTimeout.
 * Digunakan untuk menyimulasikan latensi jaringan/database non-blocking.
 * @param {number} ms
 * @returns {Promise<void>}
 */
export const delay = (ms = 450) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Menjalankan operasi simulasi async dengan opsi kegagalan (untuk uji try...catch).
 * @template T
 * @param {() => T} actionFn
 * @param {{ delayMs?: number, shouldFail?: boolean, errorMessage?: string }} options
 * @returns {Promise<T>}
 */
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
