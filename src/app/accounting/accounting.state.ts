import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {ContributorJournalState} from "@app/accounting/contributor-journals/store/contributor-journal.state";
import {contributorJournalReducer} from "@app/accounting/contributor-journals/store/contributor-journal.reducer";
import {monthlyClosingReducer} from "@app/accounting/monthly-closings/store/monthly-closing.reducer";
import {MonthlyClosingState} from "@app/accounting/monthly-closings/store/monthly-closing.state";

export const FEATURE_NAME = 'accounting';
export const selectAccountingModuleState = createFeatureSelector<AccountingModuleState>(
    FEATURE_NAME
);

export interface AccountingModuleState {
    contributorJournalState:ContributorJournalState;
    monthlyClosingState:MonthlyClosingState;
}

export const reducers: ActionReducerMap<AccountingModuleState> = {
    contributorJournalState: contributorJournalReducer,
    monthlyClosingState: monthlyClosingReducer,
};

export interface State extends AppState {
    accounting: AccountingModuleState;
}
