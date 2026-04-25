import type { User, Session } from 'better-auth';
import { OrganizationData } from './organization';

export class LayoutData {
  user: User | null;
  session: Session | null;
  organizations: OrganizationData[];
  activeOrg: any | null;

  constructor(data?: any) {
    this.user = data?.user ?? null;
    this.session = data?.session ?? null;
    this.organizations = data?.organizations ?? [];
    this.activeOrg = data?.activeOrg ?? null;
  }

  // ✅ Tambah method ini
  toPlain() {
    return {
      user: this.user,
      session: this.session,
      organizations: this.organizations,
      activeOrg: this.activeOrg,
    };
  }
}
