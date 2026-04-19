export class OrganizationData {
	id: string = '';
	name: string = '';
	slug: string = '';
	logo?: string | null = null;
	metadata?: any | null = null;
	createdAt: Date | string = new Date();
	updatedAt: Date | string = new Date();

	constructor(data?: Partial<OrganizationData>) {
		if (data) {
			Object.assign(this, data);
		}
	}
}
