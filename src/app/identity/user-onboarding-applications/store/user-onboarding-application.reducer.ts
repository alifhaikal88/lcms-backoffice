import {Action, createReducer, on} from '@ngrx/store';
import {initUserOnboardingApplicationTaskSummary,} from '@app/shared/models/user-onboarding-application.model';
import {
    countUserOnboardingApplicationTaskSuccessAction,
    findArchivedUserOnboardingApplicationsSuccessAction,
    findAssignedUserOnboardingApplicationsSuccessAction,
    findPagedUserOnboardingApplicationsSuccessAction,
    findPooledUserOnboardingApplicationsSuccessAction,
    findUserOnboardingApplicationByReferenceNoSuccessAction,
    findUserOnboardingApplicationTaskByTaskIdSuccessAction,
    loadUserOnboardingApplicationAction,
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';
import {initState, UserOnboardingApplicationState} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.state';


const reducer = createReducer(
    initState,
    on(findPagedUserOnboardingApplicationsSuccessAction, (state, result) => {
        return {...state, userOnboardingApplicationResult: result};
    }),
    on(findAssignedUserOnboardingApplicationsSuccessAction, (state, result) => {
        return {...state, userOnboardingApplicationTaskResult: result};
    }),
    on(findPooledUserOnboardingApplicationsSuccessAction, (state, result) => {
        return {...state, userOnboardingApplicationTaskResult: result};
    }),
    on(findArchivedUserOnboardingApplicationsSuccessAction, (state, result) => {
        return {...state, userOnboardingApplicationRecordResult: result};
    }),
    on(countUserOnboardingApplicationTaskSuccessAction, (state, count) => {
        return {...state, userOnboardingApplicationTaskCount: count};
    }),
    on(findUserOnboardingApplicationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, userOnboardingApplicationTask: result};
    }),
    on(loadUserOnboardingApplicationAction, (state, result) => {
        return {...state, userOnboardingApplication: result};
    }),
    on(findUserOnboardingApplicationByReferenceNoSuccessAction, (state, result) => {
        return {...state, userOnboardingApplication: result};
    }),
);

export function userOnboardingApplicationReducer(state: UserOnboardingApplicationState | undefined, action: Action) {
    return reducer(state, action);
}
