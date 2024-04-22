import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Department} from "@app/shared/models/department.model";
import {User} from "@app/shared/models/user.model";

export interface UserTransferApplication extends FlowObject {
    user: User;
    fromDepartment: Department | null;
    toDepartment: Department | null;
}

export interface UserTransferApplicationResult {
    totalSize: number;
    data: UserTransferApplication[];
}

export interface UserTransferApplicationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface UserTransferApplicationSearchSummary {
    referenceNo: string;
    description: string;
    name: string;
    email: string;
}

export interface UserTransferApplicationSearchSummaryResult {
    totalSize: number;
    data: UserTransferApplicationSearchSummary[];
}

export interface UserTransferApplicationRecordSummaryResult {
    totalSize: number;
    data: UserTransferApplicationRecordSummary[];
}

export interface UserTransferApplicationTaskSummary extends Task {
    document: UserTransferApplication;
    name: string;
    email: string;
}

export interface UserTransferApplicationTaskSummaryResult {
    totalSize: number;
    data: UserTransferApplicationTaskSummary[];
}

export const initUserTransferApplicationResult: UserTransferApplicationResult = {
    data: [], totalSize: 0
};

export const initUserTransferApplicationTaskResult: UserTransferApplicationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initUserTransferApplicationRecordResult: UserTransferApplicationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initUserTransferApplication: UserTransferApplication = {
    fromDepartment: undefined, toDepartment: undefined, user: undefined,
    uuid: "",
    description: "",
    referenceNo: "",
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initUserTransferApplications: UserTransferApplication[] = [];

export const initUserTransferApplicationTaskSummary: UserTransferApplicationTaskSummary = {
    uuid: "",
    candidate: "",
    createdDate: undefined,
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    name: "",
    email: "",
    document: initUserTransferApplication,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
