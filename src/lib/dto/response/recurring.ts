export class RecurringData {
	id: string = '';
	amount: number = 0;
	type: 'income' | 'expense' | 'transfer' = 'expense';
	description?: string | null = null;
	frequency: 'daily' | 'weekly' | 'monthly' | 'yearly' = 'monthly';
	startDate: string | number = '';
	nextRunDate: string | number = '';
	isActive: boolean = true;
	wallet: { name: string } = { name: '' };
	category?: { name: string; icon?: string | null } | null = null;
	toWallet?: { name: string } | null = null;

	constructor(data?: Partial<RecurringData>) {
		if (data) {
			Object.assign(this, data);
		}
	}
}

export class RecurringListResponse {
	recurringList: RecurringData[] = [];
	message?: string;

	constructor(data?: Partial<RecurringListResponse>) {
		if (data?.recurringList) {
			this.recurringList = data.recurringList.map(item => new RecurringData(item));
		}
		this.message = data?.message;
	}
}
