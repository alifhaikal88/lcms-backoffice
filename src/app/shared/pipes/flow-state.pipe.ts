import {Pipe, PipeTransform} from '@angular/core';
import {FlowState} from "@app/shared/models/flow-state.enum";

@Pipe({name: 'flowStatePipe'})
export class FlowStatePipe implements PipeTransform {

    transform(value: FlowState): any {
        if (!value) {
            return value;
        }

        switch (FlowState[value.toString() as keyof typeof FlowState]) {
            case FlowState[FlowState.NEW] : {
                return 'New';
            }
            case FlowState[FlowState.DRAFTED] : {
                return 'Drafted';
            }
            case FlowState[FlowState.PREPARED] : {
                return 'Prepared';
            }
            case FlowState[FlowState.REQUESTED] : {
                return 'Requested';
            }
            case FlowState[FlowState.REGISTERED] : {
                return 'Registered';
            }
            case FlowState[FlowState.VERIFIED] : {
                return 'Verified';
            }
            case FlowState[FlowState.CHECKED] : {
                return 'Checked';
            }
            case FlowState[FlowState.APPROVED] : {
                return 'Approved';
            }
            case FlowState[FlowState.COMPLETED] : {
                return 'Completed';
            }
            case FlowState[FlowState.REMOVED] : {
                return 'Removed';
            }
            case FlowState[FlowState.QUERIED] : {
                return 'Quiried';
            }
            case FlowState[FlowState.CANCELLED] : {
                return 'Cancelled';
            }
            default: {

                return value;
            }
        }
    }
}
