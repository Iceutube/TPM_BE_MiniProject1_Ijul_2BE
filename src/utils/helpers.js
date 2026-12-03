const VALID_CATEGORIES = ['Strategi', 'Party', 'Keluarga', 'Co-op', 'Kartu'];
const VALID_STATUSES = ['Dipinjam', 'Dikembalikan', 'Terlambat'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Membuat ID unik sederhana untuk setiap catatan peminjaman.
 * @param {string} prefix
 * @returns {string}
 */
export const generateId = (prefix = 'BG') => {
  const randomPart = Math.floor(100 + Math.random() * 900);
  const timePart = String(Date.now()).slice(-3);
  return `${prefix}-${timePart}${randomPart}`;
};

/**
 * Memvalidasi input form peminjaman board game.
 * @param {Object} rawInput
 * @returns {{ isValid: boolean, errors: Record<string, string>, sanitizedData: Object }}
 */
export const validateLoanInput = (rawInput) => {
  const {
    gameName = '',
    category = '',
    borrowerName = '',
    borrowerEmail = '',
    durationDays = '',
    status = ''
  } = rawInput;

  const trimmedGame = gameName.trim();
  const trimmedBorrower = borrowerName.trim();
  const trimmedEmail = borrowerEmail.trim();
  const parsedDuration = Number(durationDays);

  const errors = {};

  if (!trimmedGame) {
    errors.gameName = 'Nama board game wajib diisi.';
  } else if (trimmedGame.length < 2) {
    errors.gameName = 'Nama board game minimal 2 karakter.';
  }

  if (!VALID_CATEGORIES.includes(category)) {
    errors.category = 'Pilih kategori board game yang valid.';
  }

  if (!trimmedBorrower) {
    errors.borrowerName = 'Nama peminjam wajib diisi.';
  } else if (trimmedBorrower.length < 2) {
    errors.borrowerName = 'Nama peminjam minimal 2 karakter.';
  }

  if (!trimmedEmail) {
    errors.borrowerEmail = 'Email peminjam wajib diisi.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.borrowerEmail = 'Format email tidak valid (contoh: nama@domain.com).';
  }

  if (durationDays === '' || Number.isNaN(parsedDuration)) {
    errors.durationDays = 'Durasi pinjam wajib diisi angka.';
  } else if (!Number.isInteger(parsedDuration) || parsedDuration < 1 || parsedDuration > 30) {
    errors.durationDays = 'Durasi pinjam harus antara 1 sampai 30 hari.';
  }

  if (!VALID_STATUSES.includes(status)) {
    errors.status = 'Pilih status peminjaman yang valid.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitizedData: {
      gameName: trimmedGame,
      category,
      borrowerName: trimmedBorrower,
      borrowerEmail: trimmedEmail,
      durationDays: parsedDuration,
      status
    }
  };
};

/**
 * Memformat durasi hari menjadi teks yang mudah dibaca.
 * @param {number} days
 * @returns {string}
 */
export const formatDuration = (days) => `${days} hari`;
