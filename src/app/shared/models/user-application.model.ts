import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Department} from "@app/shared/models/department.model";

export interface UserApplication extends FlowObject {
    name: string;
    email: string;
    department: Department | null;
}

export interface UserApplicationResult {
    totalSize: number;
    data: UserApplication[];
}

export interface UserApplicationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface UserApplicationSearchSummary {
    referenceNo: string;
    description: string;
    name: string;
    email: string;
}

export interface UserApplicationSearchSummaryResult {
    totalSize: number;
    data: UserApplicationSearchSummary[];
}

export interface UserApplicationRecordSummaryResult {
    totalSize: number;
    data: UserApplicationRecordSummary[];
}

export interface UserApplicationTaskSummary extends Task {
    document: UserApplication;
    name: string;
    email: string;
}

export interface UserApplicationTaskSummaryResult {
    totalSize: number;
    data: UserApplicationTaskSummary[];
}

export const initUserApplicationResult: UserApplicationResult = {
    data: [], totalSize: 0
};

export const initUserApplicationTaskResult: UserApplicationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initUserApplicationRecordResult: UserApplicationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initUserApplication: UserApplication = {
    uuid: "",
    description: "",
    referenceNo: "",
    name: "",
    email: "",
    department: null,
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initUserApplications: UserApplication[] = [];

export const initUserApplicationTaskSummary: UserApplicationTaskSummary = {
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
    document: initUserApplication,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
