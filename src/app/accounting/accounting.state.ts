import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {
    ContributorAccountJournalState
} from "@app/accounting/contributor-account-journals/store/contributor-account-journal.state";
import {
    contributorAccountJournalReducer
} from "@app/accounting/contributor-account-journals/store/contributor-account-journal.reducer";
import {monthlyClosingReducer} from "@app/accounting/monthly-closings/store/monthly-closing.reducer";
import {MonthlyClosingState} from "@app/accounting/monthly-closings/store/monthly-closing.state";
import {yearlyClosingReducer} from "@app/accounting/yearly-closings/store/yearly-closing.reducer";
import {YearlyClosingState} from "@app/accounting/yearly-closings/store/yearly-closing.state";
import {GazetteDeclarationState} from "@app/accounting/gazette-declarations/store/gazette-declaration.state";
import {gazetteDeclarationReducer} from "@app/accounting/gazette-declarations/store/gazette-declaration.reducer";
import {
    ContributorAccountRolloverState
} from "@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.state";
import {
    contributorAccountRolloverReducer
} from "@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.reducer";

export const FEATURE_NAME = 'accounting';
export const selectAccountingModuleState = createFeatureSelector<AccountingModuleState>(
    FEATURE_NAME
);

export interface AccountingModuleState {
    contributorAccountJournalState: ContributorAccountJournalState;
    contributorAccountRolloverState: ContributorAccountRolloverState;
    yearlyClosingState: YearlyClosingState;
    monthlyClosingState: MonthlyClosingState;
    gazetteDeclarationState: GazetteDeclarationState;
}

export const reducers: ActionReducerMap<AccountingModuleState> = {
    contributorAccountJournalState: contributorAccountJournalReducer,
    contributorAccountRolloverState: contributorAccountRolloverReducer,
    yearlyClosingState: yearlyClosingReducer,
    monthlyClosingState: monthlyClosingReducer,
    gazetteDeclarationState: gazetteDeclarationReducer,
};

export interface State extends AppState {
    accounting: AccountingModuleState;
}
