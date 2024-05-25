import {createSelector} from '@ngrx/store';
import {selectAccountingModuleState} from '@app/accounting/accounting.state';

export const selectGazetteDeclarationState = createSelector(selectAccountingModuleState, state => state.gazetteDeclarationState);
export const selectGazetteDeclarationResult = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationResult);
export const selectGazetteDeclaration = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclaration);
export const selectGazetteDeclarationTaskCount = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationTaskCount);
export const selectGazetteDeclarationAssignedTaskResult = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationTaskResult);
export const selectGazetteDeclarationPooledTaskResult = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationTaskResult);
export const selectGazetteDeclarationTask = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationTask);
export const selectGazetteDeclarationRecordResult = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationRecordResult);
export const selectGazetteDeclarationAccounts = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationAccounts);
export const selectGazetteDeclarationVouchers = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationVouchers);
export const selectGazetteDeclarationTransactions = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationTransactions);
export const selectGazetteDeclarationDocuments = createSelector(selectGazetteDeclarationState, state => state.gazetteDeclarationDocuments);
export const selectDormantContributorAccounts = createSelector(selectGazetteDeclarationState, state => state.dormantContributorAccounts);
export const selectDormantVouchers = createSelector(selectGazetteDeclarationState, state => state.dormantVouchers);
