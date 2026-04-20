const GL_MAP = {
  // Expense accounts
  legal: { code: '6100', name: 'Legal Expense' },
  rent: { code: '6200', name: 'Rent Expense' },
  salary: { code: '6300', name: 'Salary Expense' },
  utilities: { code: '6500', name: 'Utilities Expense' },
  
  // Asset accounts
  bank: { code: '1000', name: 'Bank' },
  cash: { code: '1000', name: 'Cash' },
  
  // Revenue account
  revenue: { code: '4000', name: 'Revenue' },
}

module.exports = {
  GL_MAP,
}
