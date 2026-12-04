import { generateId } from '../utils/helpers.js';

const INITIAL_LOANS = [
  {
    id: 'BG-101',
    gameName: 'Uno',
    category: 'Multiplayer',
    borrowerName: 'Test 1',
    borrowerEmail: 'test1@example.com',
    durationDays: 7,
    status: 'Dipinjam',
    createdAt: '2026-12-01'
  },
  {
    id: 'BG-102',
    gameName: 'Chess',
    category: 'Strategi',
    borrowerName: 'Test 2',
    borrowerEmail: 'test2@example.com',
    durationDays: 3,
    status: 'Dikembalikan',
    createdAt: '2026-11-28'
  },
  {
    id: 'BG-103',
    gameName: 'Werewolf',
    category: 'Co-op',
    borrowerName: 'Test 3',
    borrowerEmail: 'test3@example.com',
    durationDays: 5,
    status: 'Terlambat',
    createdAt: '2026-11-22'
  }
];

let loans = [];

export const initLoans = (seedData = INITIAL_LOANS) => {
  loans = seedData.map((item) => ({ ...item }));
  return getLoans();
};

export const getLoans = () => loans.map((item) => ({ ...item }));

export const getLoanById = (id) => {
  const found = loans.find((item) => item.id === id);
  return found ? { ...found } : undefined;
};

export const addLoan = (payload) => {
  const newLoan = {
    id: generateId('BG'),
    ...payload,
    createdAt: new Date().toISOString().slice(0, 10)
  };

  loans.push(newLoan);
  return { ...newLoan };
};

export const updateLoan = (id, updates) => {
  const index = loans.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new Error(`Data peminjaman dengan ID ${id} tidak ditemukan.`);
  }

  loans[index] = {
    ...loans[index],
    ...updates
  };

  return { ...loans[index] };
};

export const deleteLoan = (id) => {
  const target = loans.find((item) => item.id === id);
  if (!target) {
    throw new Error(`Data peminjaman dengan ID ${id} tidak ditemukan.`);
  }

  loans = loans.filter((item) => item.id !== id);
  return { ...target };
};

export const filterLoans = ({ keyword = '', category = 'ALL', status = 'ALL' } = {}) => {
  const normalizedKeyword = keyword.trim().toLowerCase();

  return loans.filter(({ gameName, borrowerName, borrowerEmail, category: itemCat, status: itemStatus }) => {
    const matchesKeyword =
      normalizedKeyword === '' ||
      gameName.toLowerCase().includes(normalizedKeyword) ||
      borrowerName.toLowerCase().includes(normalizedKeyword) ||
      borrowerEmail.toLowerCase().includes(normalizedKeyword);

    const matchesCategory = category === 'ALL' || itemCat === category;
    const matchesStatus = status === 'ALL' || itemStatus === status;

    return matchesKeyword && matchesCategory && matchesStatus;
  });
};

export const getSummaryStats = () => {
  const summary = {
    total: loans.length,
    borrowed: 0,
    returned: 0,
    overdue: 0
  };

  loans.forEach(({ status }) => {
    if (status === 'Dipinjam') summary.borrowed += 1;
    if (status === 'Dikembalikan') summary.returned += 1;
    if (status === 'Terlambat') summary.overdue += 1;
  });

  return summary;
};

export { INITIAL_LOANS };
