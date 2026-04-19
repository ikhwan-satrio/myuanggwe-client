export class CategoryData {
	id: string = '';
	name: string = '';
	type: 'income' | 'expense' = 'expense';
	icon?: string | null = null;

	constructor(data?: Partial<CategoryData>) {
		if (data) {
			Object.assign(this, data);
		}
	}
}

export class CategoryListResponse {
	categoryList: CategoryData[] = [];
	message?: string;

	constructor(data?: Partial<CategoryListResponse>) {
		if (data?.categoryList) {
			this.categoryList = data.categoryList.map(cat => new CategoryData(cat));
		}
		this.message = data?.message;
	}
}
