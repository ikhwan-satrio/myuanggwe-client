export class DashboardData {
	walletList: any[] = [];
	totalBalance: number = 0;
	walletCount: number = 0;
	monthlyIncome: number = 0;
	monthlyExpense: number = 0;
	recentTransactions: any[] = [];
	message?: string;

	constructor(data?: Partial<DashboardData>) {
		if (data) {
			Object.assign(this, data);
		}
	}
}
