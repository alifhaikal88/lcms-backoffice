import {Action, createReducer, on} from '@ngrx/store';
import {DisbursementState, initState} from "@app/payment/disbursements/store/disbursement.state";
import {
    findDisbursementByUuidSuccessAction,
    findDisbursementItemsSuccessAction,
    findPagedDisbursementsSuccessAction, findSequenceGeneratorsAction, findSequenceGeneratorsSuccessAction,
    findUndisbursedVouchersSuccessAction,
} from "@app/payment/disbursements/store/disbursement.action";


const reducer = createReducer(
    initState,
    on(findPagedDisbursementsSuccessAction, (state, result) => {
        return {...state, disbursementResult: result};
    }),
    on(findDisbursementByUuidSuccessAction, (state, disbursement) => {
        return {...state, disbursement: disbursement};
    }),
    on(findDisbursementItemsSuccessAction, (state, {items}) => {
        return {...state, disbursementItems: items};
    }),
    on(findUndisbursedVouchersSuccessAction, (state, {vouchers}) => {
        return {...state, undisbursedVouchers: vouchers};
    }),
    on(findSequenceGeneratorsSuccessAction, (state, {generators}) => {
        return {...state, sequenceGenerators: generators};
    }),
);

export function disbursementReducer(state: DisbursementState | undefined, action: Action) {
    return reducer(state, action);
}
