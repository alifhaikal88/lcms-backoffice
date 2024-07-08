import {Action, createReducer, on} from '@ngrx/store';
import {
    checkEducationWithdrawalEligibilityAction,
    checkEducationWithdrawalEligibilitySuccessAction,
    checkHajjWithdrawalEligibilityAction,
    checkHajjWithdrawalEligibilitySuccessAction,
    checkHousingWithdrawalEligibilityAction,
    checkHousingWithdrawalEligibilitySuccessAction,
    checkProgramWithdrawalEligibilityAction,
    checkProgramWithdrawalEligibilitySuccessAction,
    findAssignedEducationWithdrawalsSuccessAction,
    findAssignedHajjWithdrawalsSuccessAction,
    findAssignedHousingWithdrawalsSuccessAction,
    findAssignedProgramWithdrawalsSuccessAction,
    findEducationWithdrawalByReferenceNoSuccessAction,
    findEducationWithdrawalDocumentChecklistsSuccessAction,
    findEducationWithdrawalDocumentsSuccessAction,
    findEducationWithdrawalTaskByTaskIdSuccessAction,
    findHajjWithdrawalByReferenceNoSuccessAction,
    findHajjWithdrawalDocumentChecklistsSuccessAction,
    findHajjWithdrawalDocumentsSuccessAction,
    findHajjWithdrawalTaskByTaskIdSuccessAction,
    findHousingWithdrawalByReferenceNoSuccessAction,
    findHousingWithdrawalDocumentChecklistsSuccessAction,
    findHousingWithdrawalDocumentsSuccessAction,
    findHousingWithdrawalTaskByTaskIdSuccessAction,
    findPagedEducationWithdrawalsSuccessAction,
    findPagedHajjWithdrawalsSuccessAction,
    findPagedHousingWithdrawalsSuccessAction,
    findPagedProgramWithdrawalsSuccessAction,
    findPooledEducationWithdrawalsSuccessAction,
    findPooledHajjWithdrawalsSuccessAction,
    findPooledHousingWithdrawalsSuccessAction,
    findPooledProgramWithdrawalsSuccessAction,
    findProgramWithdrawalByReferenceNoSuccessAction,
    findProgramWithdrawalDocumentChecklistsSuccessAction,
    findProgramWithdrawalDocumentsSuccessAction,
    findProgramWithdrawalTaskByTaskIdSuccessAction,
    lookupWithdrawalTrackerByWithdrawalNoSuccessAction,
    lookupWithdrawalTrackersByMilitaryNoSuccessAction,
    lookupWithdrawalTrackersByNricNoSuccessAction,
} from "@app/frontdesk/withdrawals/store/withdrawal.action";
import {initWithdrawalEligibilityResult} from "@app/shared/models/withdrawal-eligibility-result.model";
import {initState, WithdrawalState} from "@app/frontdesk/withdrawals/store/withdrawal.state";


function lookupWithdrawalTrackerByMilitaryIdSuccessAction() {

}

const reducer = createReducer(
    initState,
    on(lookupWithdrawalTrackerByWithdrawalNoSuccessAction, (state, tracker) => {
        return {...state, withdrawalTracker: tracker};
    }),
    on(lookupWithdrawalTrackersByMilitaryNoSuccessAction, (state, {trackers}) => {
        return {...state, withdrawalTrackers: trackers};
    }),
    on(lookupWithdrawalTrackersByNricNoSuccessAction, (state, {trackers}) => {
        return {...state, withdrawalTrackers: trackers};
    }),
    on(checkProgramWithdrawalEligibilityAction, (state, checker) => {
        return {...state, programWithdrawalEligibilityResult: initWithdrawalEligibilityResult};
    }),
    on(checkProgramWithdrawalEligibilitySuccessAction, (state, result) => {
        return {...state, programWithdrawalEligibilityResult: result};
    }),
    on(findPagedProgramWithdrawalsSuccessAction, (state, result) => {
        return {...state, programWithdrawalResult: result};
    }),
    on(findAssignedProgramWithdrawalsSuccessAction, (state, result) => {
        return {...state, programWithdrawalTaskResult: result};
    }),
    on(findPooledProgramWithdrawalsSuccessAction, (state, result) => {
        return {...state, programWithdrawalTaskResult: result};
    }),
    on(findProgramWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, programWithdrawalTask: result};
    }),
    on(findProgramWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, programWithdrawal: result};
    }),
    on(findProgramWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, programWithdrawalDocuments: documents};
    }),
    on(findProgramWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, programWithdrawalDocumentChecklists: checklists};
    }),
    on(checkHajjWithdrawalEligibilityAction, (state, checker) => {
        return {...state, hajjWithdrawalEligibilityResult: initWithdrawalEligibilityResult};
    }),
    on(checkHajjWithdrawalEligibilitySuccessAction, (state, result) => {
        return {...state, hajjWithdrawalEligibilityResult: result};
    }),
    on(findPagedHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalResult: result};
    }),
    on(findAssignedHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTaskResult: result};
    }),
    on(findPooledHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTaskResult: result};
    }),
    on(findHajjWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTask: result};
    }),
    on(findHajjWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, hajjWithdrawal: result};
    }),
    on(findHajjWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, hajjWithdrawalDocuments: documents};
    }),
    on(findHajjWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, hajjWithdrawalDocumentChecklists: checklists};
    }),
    on(checkHousingWithdrawalEligibilityAction, (state, checker) => {
        return {...state, housingWithdrawalEligibilityResult: initWithdrawalEligibilityResult};
    }),
    on(checkHousingWithdrawalEligibilitySuccessAction, (state, result) => {
        return {...state, housingWithdrawalEligibilityResult: result};
    }),
    on(findPagedHousingWithdrawalsSuccessAction, (state, result) => {
        return {...state, housingWithdrawalResult: result};
    }),
    on(findAssignedHousingWithdrawalsSuccessAction, (state, result) => {
        return {...state, housingWithdrawalTaskResult: result};
    }),
    on(findPooledHousingWithdrawalsSuccessAction, (state, result) => {
        return {...state, housingWithdrawalTaskResult: result};
    }),
    on(findHousingWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, housingWithdrawalTask: result};
    }),
    on(findHousingWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, housingWithdrawal: result};
    }),
    on(findHousingWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, housingWithdrawalDocuments: documents};
    }),
    on(findHousingWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, housingWithdrawalDocumentChecklists: checklists};
    }),
    on(checkEducationWithdrawalEligibilityAction, (state, checker) => {
        return {...state, educationWithdrawalEligibilityResult: initWithdrawalEligibilityResult};
    }),
    on(checkEducationWithdrawalEligibilitySuccessAction, (state, result) => {
        return {...state, educationWithdrawalEligibilityResult: result};
    }),
    on(findPagedEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalResult: result};
    }),
    on(findAssignedEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalTaskResult: result};
    }),
    on(findPooledEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalTaskResult: result};
    }),
    on(findEducationWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, educationWithdrawalTask: result};
    }),
    on(findEducationWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, educationWithdrawal: result};
    }),
    on(findEducationWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, educationWithdrawalDocuments: documents};
    }),
    on(findEducationWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, educationWithdrawalDocumentChecklists: checklists};
    }),
);

export function withdrawalReducer(state: WithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
