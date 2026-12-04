import { formatDuration } from '../utils/helpers.js';

const FIELD_MAP = [
  { key: 'gameName', inputId: '#gameName', errorId: '#errorGameName' },
  { key: 'category', inputId: '#category', errorId: '#errorCategory' },
  { key: 'borrowerName', inputId: '#borrowerName', errorId: '#errorBorrowerName' },
  { key: 'borrowerEmail', inputId: '#borrowerEmail', errorId: '#errorBorrowerEmail' },
  { key: 'durationDays', inputId: '#durationDays', errorId: '#errorDurationDays' },
  { key: 'status', inputId: '#status', errorId: '#errorStatus' }
];

const STATUS_CLASS_MAP = {
  Dipinjam: 'status-dipinjam',
  Dikembalikan: 'status-dikembalikan',
  Terlambat: 'status-terlambat'
};

const createLoanRow = (loan) => {
  const { id, gameName, category, borrowerName, borrowerEmail, durationDays, status } = loan;

  const tr = document.createElement('tr');
  tr.dataset.id = id;

  const tdGame = document.createElement('td');

  const gameHead = document.createElement('div');
  gameHead.className = 'game-head';

  const gameTitle = document.createElement('span');
  gameTitle.className = 'cell-primary';
  gameTitle.textContent = gameName;

  const ticketCode = document.createElement('span');
  ticketCode.className = 'ticket-id';
  ticketCode.textContent = id;

  gameHead.append(gameTitle, ticketCode);

  const categoryMeta = document.createElement('span');
  categoryMeta.className = 'category-meta';
  categoryMeta.textContent = category;

  tdGame.append(gameHead, categoryMeta);

  const tdBorrower = document.createElement('td');
  const borrowerEl = document.createElement('span');
  borrowerEl.className = 'cell-primary';
  borrowerEl.textContent = borrowerName;

  const emailEl = document.createElement('span');
  emailEl.className = 'cell-secondary';
  emailEl.textContent = borrowerEmail;

  tdBorrower.append(borrowerEl, emailEl);

  const tdDuration = document.createElement('td');
  tdDuration.className = 'cell-duration';
  tdDuration.textContent = formatDuration(durationDays);

  const tdStatus = document.createElement('td');
  const statusEl = document.createElement('span');
  statusEl.className = `status-label ${STATUS_CLASS_MAP[status] || ''}`;

  const statusDot = document.createElement('span');
  statusDot.className = 'status-dot';
  statusDot.setAttribute('aria-hidden', 'true');

  const statusText = document.createElement('span');
  statusText.textContent = status;

  statusEl.append(statusDot, statusText);
  tdStatus.appendChild(statusEl);

  const tdActions = document.createElement('td');
  tdActions.className = 'col-actions';

  const actionGroup = document.createElement('div');
  actionGroup.className = 'action-buttons';

  const editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.className = 'btn btn-sm btn-edit';
  editBtn.dataset.action = 'edit';
  editBtn.dataset.id = id;
  editBtn.textContent = 'Edit';

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn btn-sm btn-delete';
  deleteBtn.dataset.action = 'delete';
  deleteBtn.dataset.id = id;
  deleteBtn.textContent = 'Hapus';

  actionGroup.append(editBtn, deleteBtn);
  tdActions.appendChild(actionGroup);

  tr.append(tdGame, tdBorrower, tdDuration, tdStatus, tdActions);
  return tr;
};

export const renderLoanTable = (loans, totalCount) => {
  const tbody = document.querySelector('#loanTableBody');
  const emptyState = document.querySelector('#emptyState');
  const subtitle = document.querySelector('#listSubtitle');

  const fragment = document.createDocumentFragment();
  loans.forEach((loan) => {
    fragment.appendChild(createLoanRow(loan));
  });

  tbody.replaceChildren(fragment);

  const isEmpty = loans.length === 0;
  emptyState.classList.toggle('hidden', !isEmpty);
  subtitle.textContent = `${loans.length} / ${totalCount} catatan`;
};

export const renderStats = ({ total, borrowed, returned, overdue }) => {
  document.querySelector('#statTotal').textContent = String(total);
  document.querySelector('#statBorrowed').textContent = String(borrowed);
  document.querySelector('#statReturned').textContent = String(returned);
  document.querySelector('#statOverdue').textContent = String(overdue);
};

export const renderFormErrors = (errors) => {
  FIELD_MAP.forEach(({ key, inputId, errorId }) => {
    const inputEl = document.querySelector(inputId);
    const errorEl = document.querySelector(errorId);
    const message = errors[key] || '';

    errorEl.textContent = message;
    inputEl.classList.toggle('input-error', Boolean(message));
  });
};

export const clearFormErrors = () => {
  renderFormErrors({});
};

export const populateFormForEdit = (loan) => {
  const { id, gameName, category, borrowerName, borrowerEmail, durationDays, status } = loan;

  document.querySelector('#loanId').value = id;
  document.querySelector('#gameName').value = gameName;
  document.querySelector('#category').value = category;
  document.querySelector('#borrowerName').value = borrowerName;
  document.querySelector('#borrowerEmail').value = borrowerEmail;
  document.querySelector('#durationDays').value = String(durationDays);
  document.querySelector('#status').value = status;

  document.querySelector('#formTitle').textContent = 'Edit catatan';
  const modeBadge = document.querySelector('#formModeBadge');
  modeBadge.textContent = id;
  modeBadge.classList.add('is-editing');

  document.querySelector('#submitBtn').textContent = 'Simpan perubahan';
  document.querySelector('#cancelEditBtn').classList.remove('hidden');

  clearFormErrors();
  document.querySelector('#gameName').focus();
};

export const resetFormMode = () => {
  const form = document.querySelector('#loanForm');
  form.reset();
  document.querySelector('#loanId').value = '';
  document.querySelector('#status').value = 'Dipinjam';

  document.querySelector('#formTitle').textContent = 'Catat peminjaman';
  const modeBadge = document.querySelector('#formModeBadge');
  modeBadge.textContent = 'Baru';
  modeBadge.classList.remove('is-editing');

  document.querySelector('#submitBtn').textContent = 'Simpan catatan';
  document.querySelector('#cancelEditBtn').classList.add('hidden');

  clearFormErrors();
};

export const setLoadingState = (isLoading, message = 'Memproses') => {
  const indicator = document.querySelector('#loadingIndicator');
  const loadingText = document.querySelector('#loadingText');
  const submitBtn = document.querySelector('#submitBtn');
  const cancelBtn = document.querySelector('#cancelEditBtn');

  loadingText.textContent = message;
  indicator.classList.toggle('hidden', !isLoading);
  submitBtn.disabled = isLoading;
  cancelBtn.disabled = isLoading;
};

export const showToast = (message, type = 'info') => {
  const container = document.querySelector('#toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
};
