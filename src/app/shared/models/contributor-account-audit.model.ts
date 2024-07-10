import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {User} from "@app/shared/models/user.model";

export interface ContributorAccountAudit extends MetaObject {
    description: string;
    auditedDate: Date;
    user: User | null;
}

export interface ContributorAccountAuditResult {
    data: ContributorAccountAudit[];
    totalSize: number;
    page: number;
}

export const initContributorAccountAudit: ContributorAccountAudit = {
    auditedDate: undefined, description: "", user: undefined

};

export const initContributorAccountAudits: ContributorAccountAudit[] = [];
export const initContributorAccountAuditResult: ContributorAccountAuditResult = {
    data: [], totalSize: 0, page: 0
};


