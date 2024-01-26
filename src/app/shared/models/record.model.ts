import {FlowObject} from '@app/shared/models/flow-object.model';
import {Permission} from "@app/shared/models/permission.model";

export interface Record extends FlowObject {
    recordId?: string;
    permission?: Permission;
}
