import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {User} from "@app/shared/models/user.model";

export interface ContributorServiceAudit extends MetaObject {
    description: string;
    auditedDate: Date;
    user: User | null;
}

export interface ContributorServiceAuditResult {
    data: ContributorServiceAudit[];
    totalSize: number;
    page: number;
}

export const initContributorServiceAudit: ContributorServiceAudit = {
    auditedDate: undefined, description: "", user: undefined

};

export const initContributorServiceAudits: ContributorServiceAudit[] = [];
export const initContributorServiceAuditResult: ContributorServiceAuditResult = {
    data: [], totalSize: 0, page: 0
};


