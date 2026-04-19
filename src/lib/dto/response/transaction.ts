export class TransactionData {
  id: string = '';
  type: 'income' | 'expense' | 'transfer' = 'expense';
  amount: number = 0;
  description?: string | null = null;
  date: string = new Date().toISOString();
  walletId: string = '';
  categoryId?: string | null = null;
  toWalletId?: string | null = null;
  wallet: { id: string; name: string } = { id: '', name: '' };
  category?: { name: string; icon?: string | null } | null = null;
  toWallet?: { id: string; name: string } | null = null;

  constructor(data?: Partial<TransactionData>) {
    if (data) {
      Object.assign(this, {
        ...data,
        // normalize date ke string apapun bentuknya
        date: data.date
          ? typeof data.date === 'string'
            ? data.date
            : new Date(data.date).toISOString()
          : new Date().toISOString()
      });
    }
  }
}

export class TransactionListResponse {
  transactionList: TransactionData[] = [];
  message?: string;

  constructor(data?: Partial<TransactionListResponse>) {
    if (data?.transactionList) {
      this.transactionList = data.transactionList.map((tx) => new TransactionData(tx));
    }
    this.message = data?.message;
  }
}
