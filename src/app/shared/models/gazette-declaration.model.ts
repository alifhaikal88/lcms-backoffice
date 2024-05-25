import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {FlowObject} from "@app/shared/models/flow-object.model";

export interface GazetteDeclaration extends FlowObject {
    totalAmount: number;
}

export interface GazetteDeclarationResult {
    totalSize: number;
    data: GazetteDeclaration[];
}

export interface GazetteDeclarationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface GazetteDeclarationSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface GazetteDeclarationSearchSummaryResult {
    totalSize: number;
    data: GazetteDeclarationSearchSummary[];
}

export interface GazetteDeclarationRecordSummaryResult {
    totalSize: number;
    data: GazetteDeclarationRecordSummary[];
}

export interface GazetteDeclarationTaskSummary extends Task {
    document: GazetteDeclaration;
    referenceNo: string;
    description: string;
    totalAmount: number;
}

export interface GazetteDeclarationTaskSummaryResult {
    totalSize: number;
    data: GazetteDeclarationTaskSummary[];
}

export const initGazetteDeclarationResult: GazetteDeclarationResult = {
    data: [], totalSize: 0
};

export const initGazetteDeclarationTaskResult: GazetteDeclarationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initGazetteDeclarationRecordResult: GazetteDeclarationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initGazetteDeclaration: GazetteDeclaration = {
    totalAmount: 0,
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: ""
};

export const initGazetteDeclarations: GazetteDeclaration[] = [];

export const initGazetteDeclarationTaskSummary: GazetteDeclarationTaskSummary = {
    uuid: "",
    cancelComment: "",
    candidate: "",
    createdDate: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    removeComment: "",
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    document: initGazetteDeclaration,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    totalAmount: 0,
};
