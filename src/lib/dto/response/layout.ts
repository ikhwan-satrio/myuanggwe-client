import type { User, Session } from 'better-auth';
import { OrganizationData } from './organization';

export class LayoutData {
	user: User | null = null;
	session: Session | null = null;
	organizations: OrganizationData[] = [];
	activeOrg: OrganizationData | null = null;
	message?: string;

	constructor(data?: Partial<LayoutData>) {
		if (data) {
			Object.assign(this, data);
			if (data.organizations) {
				this.organizations = data.organizations.map((org) => new OrganizationData(org));
			}
			if (data.activeOrg) {
				this.activeOrg = new OrganizationData(data.activeOrg);
			}
		}
	}
}
