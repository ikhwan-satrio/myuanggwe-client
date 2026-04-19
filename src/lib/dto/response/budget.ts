export class BudgetData {
  id: string = '';
  amount: number = 0;
  period: 'monthly' | 'yearly' = 'monthly';
  categoryId: string = '';
  category: {
    name: string;
    icon?: string | null;
  } = { name: '' };
  currentSpending: number = 0;

  constructor(data?: Partial<BudgetData>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}

export class BudgetListResponse {
  budgetList: BudgetData[] = [];
  message?: string;

  constructor(data?: Partial<BudgetListResponse>) {
    if (data?.budgetList) {
      this.budgetList = data.budgetList.map(b => new BudgetData(b));
    }
    this.message = data?.message;
  }
}
