import {Pipe, PipeTransform} from '@angular/core';
import {FlowState} from "@app/shared/models/flow-state.enum";

@Pipe({name: 'flowStateToActionPipe'})
export class FlowStateToActionPipe implements PipeTransform {

    transform(value: FlowState): any {
        if (!value) {
            return value;
        }

        switch (FlowState[value.toString() as keyof typeof FlowState]) {
            case FlowState[FlowState.NEW] : {
                return 'New';
            }
            case FlowState[FlowState.DRAFTED] : {
                return 'Request';
            }
            case FlowState[FlowState.REQUESTED] : {
                return 'Register';
            }
            case FlowState[FlowState.REGISTERED] : {
                return 'Verify';
            }
            case FlowState[FlowState.VERIFIED] : {
                return 'Check';
            }
            case FlowState[FlowState.CHECKED] : {
                return 'Approve';
            }
            case FlowState[FlowState.APPROVED] : {
                return 'Complete';
            }
            default: {

                return value;
            }
        }
    }
}
