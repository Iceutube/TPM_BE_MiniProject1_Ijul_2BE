import {
  initLoans,
  getLoans,
  getLoanById,
  addLoan,
  updateLoan,
  deleteLoan,
  filterLoans,
  getSummaryStats
} from './data/state.js';
import { validateLoanInput } from './utils/helpers.js';
import { simulateAsyncOperation } from './utils/asyncSim.js';
import {
  renderLoanTable,
  renderStats,
  renderFormErrors,
  clearFormErrors,
  populateFormForEdit,
  resetFormMode,
  setLoadingState,
  showToast
} from './ui/render.js';

const filterState = {
  keyword: '',
  category: 'ALL',
  status: 'ALL'
};

/**
 * Memperbarui tabel dan statistik berdasarkan state & filter saat ini.
 */
const refreshView = () => {
  const allLoans = getLoans();
  const filteredLoans = filterLoans(filterState);
  renderLoanTable(filteredLoans, allLoans.length);
  renderStats(getSummaryStats());
};

/**
 * Mengambil nilai input form sebagai objek polos.
 * @returns {Object}
 */
const readFormValues = () => ({
  id: document.querySelector('#loanId').value.trim(),
  gameName: document.querySelector('#gameName').value,
  category: document.querySelector('#category').value,
  borrowerName: document.querySelector('#borrowerName').value,
  borrowerEmail: document.querySelector('#borrowerEmail').value,
  durationDays: document.querySelector('#durationDays').value,
  status: document.querySelector('#status').value
});

/**
 * Menangani submit form untuk Tambah atau Edit data secara async.
 * @param {SubmitEvent} event
 */
const handleFormSubmit = async (event) => {
  event.preventDefault();

  const { id, ...rawInput } = readFormValues();
  const { isValid, errors, sanitizedData } = validateLoanInput(rawInput);

  if (!isValid) {
    renderFormErrors(errors);
    showToast('Periksa kembali isian formulir yang ditandai merah.', 'error');
    return;
  }

  clearFormErrors();
  const isEditMode = Boolean(id);

  setLoadingState(true, isEditMode ? 'Menyimpan perubahan...' : 'Menyimpan peminjaman...');

  try {
    const savedLoan = await simulateAsyncOperation(
      () => (isEditMode ? updateLoan(id, sanitizedData) : addLoan(sanitizedData)),
      { delayMs: 500 }
    );

    resetFormMode();
    refreshView();
    showToast(
      isEditMode
        ? `Peminjaman "${savedLoan.gameName}" berhasil diperbarui.`
        : `Peminjaman "${savedLoan.gameName}" berhasil ditambahkan.`,
      'success'
    );
  } catch (error) {
    console.error('[DiceDesk] Error saat menyimpan:', error);
    showToast(error.message, 'error');
  } finally {
    setLoadingState(false);
  }
};

/**
 * Menangani klik tombol Edit dan Hapus pada tabel menggunakan event delegation.
 * @param {MouseEvent} event
 */
const handleTableAction = async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const { action, id } = button.dataset;

  if (action === 'edit') {
    const loan = getLoanById(id);
    if (!loan) {
      showToast('Data peminjaman tidak ditemukan.', 'error');
      return;
    }
    populateFormForEdit(loan);
    return;
  }

  if (action === 'delete') {
    const loan = getLoanById(id);
    if (!loan) {
      showToast('Data peminjaman tidak ditemukan.', 'error');
      return;
    }

    const confirmed = window.confirm(
      `Hapus catatan peminjaman "${loan.gameName}" oleh ${loan.borrowerName}?`
    );
    if (!confirmed) return;

    setLoadingState(true, 'Menghapus catatan...');

    try {
      const removed = await simulateAsyncOperation(() => deleteLoan(id), {
        delayMs: 400
      });

      if (document.querySelector('#loanId').value === id) {
        resetFormMode();
      }

      refreshView();
      showToast(`Catatan "${removed.gameName}" berhasil dihapus.`, 'info');
    } catch (error) {
      console.error('[DiceDesk] Error saat menghapus:', error);
      showToast(error.message, 'error');
    } finally {
      setLoadingState(false);
    }
  }
};

/**
 * Memuat data awal secara async untuk menyimulasikan fetch dari API/database.
 */
const bootstrapApp = async () => {
  setLoadingState(true, 'Memuat data peminjaman...');

  try {
    await simulateAsyncOperation(() => initLoans(), {
      delayMs: 500,
      shouldFail: false
    });
    refreshView();
  } catch (error) {
    console.error('[DiceDesk] Gagal memuat data awal:', error);
    showToast('Gagal memuat data awal.', 'error');
  } finally {
    setLoadingState(false);
  }
};

/**
 * Mendaftarkan seluruh event listener aplikasi.
 */
const bindEvents = () => {
  const form = document.querySelector('#loanForm');
  const cancelEditBtn = document.querySelector('#cancelEditBtn');
  const tableBody = document.querySelector('#loanTableBody');
  const searchInput = document.querySelector('#searchInput');
  const filterCategory = document.querySelector('#filterCategory');
  const filterStatus = document.querySelector('#filterStatus');

  form.addEventListener('submit', handleFormSubmit);
  cancelEditBtn.addEventListener('click', resetFormMode);
  tableBody.addEventListener('click', handleTableAction);

  searchInput.addEventListener('input', (event) => {
    filterState.keyword = event.target.value;
    refreshView();
  });

  filterCategory.addEventListener('change', (event) => {
    filterState.category = event.target.value;
    refreshView();
  });

  filterStatus.addEventListener('change', (event) => {
    filterState.status = event.target.value;
    refreshView();
  });
};

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  bootstrapApp();
});
