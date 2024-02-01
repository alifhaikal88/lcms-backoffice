import {FlowObject} from "@app/shared/models/flow-object.model";

export interface Task extends FlowObject { // todo: extend flowState?
    taskId: string;
    taskName: string;
    assignee: string;
    createdDate?: Date;
    referenceNo:string;
    sourceNo:string;
    description:string;
    candidate:string;
}
