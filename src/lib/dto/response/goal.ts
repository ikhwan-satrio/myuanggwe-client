export class GoalData {
	id: string = '';
	name: string = '';
	targetAmount: number = 0;
	currentAmount: number = 0;
	deadline?: string | null = null;
	wallet?: { name: string } | null = null;

	constructor(data?: Partial<GoalData>) {
		if (data) {
			Object.assign(this, data);
		}
	}
}

export class GoalListResponse {
	goalList: GoalData[] = [];
	message?: string;

	constructor(data?: Partial<GoalListResponse>) {
		if (data?.goalList) {
			this.goalList = data.goalList.map(goal => new GoalData(goal));
		}
		this.message = data?.message;
	}
}
