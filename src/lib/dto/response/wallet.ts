export class WalletData {
	id: string = '';
	name: string = '';
	type: 'cash' | 'bank' | 'credit_card' = 'cash';
	balance: number = 0;
	currency: string = 'IDR';

	constructor(data?: Partial<WalletData>) {
		if (data) {
			Object.assign(this, data);
		}
	}
}

export class WalletListResponse {
	walletList: WalletData[] = [];
	message?: string;

	constructor(data?: Partial<WalletListResponse>) {
		if (data?.walletList) {
			this.walletList = data.walletList.map(w => new WalletData(w));
		}
		this.message = data?.message;
	}
}
