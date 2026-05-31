import { Organization } from '../types';
export declare class OrganizationModel {
    create(name: string): Promise<Organization>;
    findById(id: string): Promise<Organization | null>;
    findByName(name: string): Promise<Organization | null>;
}
export declare const organizationModel: OrganizationModel;
//# sourceMappingURL=organization.model.d.ts.map