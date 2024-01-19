import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {FlowObject} from "@app/shared/models/flow-object.model";

export interface Task extends FlowObject {
    taskId: string;
    taskName: string;
    assignee: string;
    createdDate?: Date;
}
