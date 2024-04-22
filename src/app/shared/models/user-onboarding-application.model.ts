import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Department} from "@app/shared/models/department.model";

export interface UserOnboardingApplication extends FlowObject {
    name: string;
    email: string;
    department: Department | null;
}

export interface UserOnboardingApplicationResult {
    totalSize: number;
    data: UserOnboardingApplication[];
}

export interface UserOnboardingApplicationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface UserOnboardingApplicationSearchSummary {
    referenceNo: string;
    description: string;
    name: string;
    email: string;
}

export interface UserOnboardingApplicationSearchSummaryResult {
    totalSize: number;
    data: UserOnboardingApplicationSearchSummary[];
}

export interface UserOnboardingApplicationRecordSummaryResult {
    totalSize: number;
    data: UserOnboardingApplicationRecordSummary[];
}

export interface UserOnboardingApplicationTaskSummary extends Task {
    document: UserOnboardingApplication;
    name: string;
    email: string;
}

export interface UserOnboardingApplicationTaskSummaryResult {
    totalSize: number;
    data: UserOnboardingApplicationTaskSummary[];
}

export const initUserOnboardingApplicationResult: UserOnboardingApplicationResult = {
    data: [], totalSize: 0
};

export const initUserOnboardingApplicationTaskResult: UserOnboardingApplicationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initUserOnboardingApplicationRecordResult: UserOnboardingApplicationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initUserOnboardingApplication: UserOnboardingApplication = {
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

export const initUserOnboardingApplications: UserOnboardingApplication[] = [];

export const initUserOnboardingApplicationTaskSummary: UserOnboardingApplicationTaskSummary = {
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
    document: initUserOnboardingApplication,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
