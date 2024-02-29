import {FlowState} from './flow-state.enum';
import {MetaObject} from './meta-object.model';
import {FlowData} from "./flow-data.model";

export interface FlowObject extends MetaObject {
    uuid: string;
    referenceNo: string;
    sourceNo: string;
    description: string;
    removeComment?: string;
    queryComment?: string;
    cancelComment?: string;
    flowState: FlowState;
    flowData: FlowData;
    queryFlowState?: FlowState;
}
