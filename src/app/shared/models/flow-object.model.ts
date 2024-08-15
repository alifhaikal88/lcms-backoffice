import {FlowState} from './flow-state.enum';
import {MetaObject} from './meta-object.model';
import {Flowdata} from "./flowdata.model";

export interface FlowObject extends MetaObject {
    uuid: string;
    referenceNo: string;
    sourceNo: string;
    description: string;
    removeComment?: string;
    queryComment?: string;
    cancelComment?: string;
    flowState: FlowState;
    flowdata: Flowdata;
    queryFlowState?: FlowState;
}
