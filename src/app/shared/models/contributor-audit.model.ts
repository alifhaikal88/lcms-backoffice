import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {User} from "@app/shared/models/user.model";

export interface ContributorAudit extends MetaObject {
    description: string;
    auditedDate: Date;
    user: User | null;
}

export interface ContributorAuditResult {
    data: ContributorAudit[];
    totalSize: number;
    page: number;
}

export const initContributorBeneficiaries: ContributorAudit[] = [];

export const initContributorAudit: ContributorAudit = {
    auditedDate: undefined, description: "", user: undefined

};

export const initContributorAudits: ContributorAudit[] = [];
export const initContributorAuditResult: ContributorAuditResult = {
    data: [], totalSize: 0, page: 0
};


