import {Action, createReducer, on} from '@ngrx/store';
import {
    countGazetteDeclarationTaskSuccessAction,
    findArchivedGazetteDeclarationsSuccessAction,
    findAssignedGazetteDeclarationsSuccessAction,
    findPagedGazetteDeclarationsSuccessAction,
    findGazetteDeclarationByReferenceNoSuccessAction,
    findGazetteDeclarationTaskByTaskIdSuccessAction,
    findPooledGazetteDeclarationsSuccessAction,
    loadGazetteDeclarationAction,
    findGazetteDeclarationAccountsSuccessAction,
    findGazetteDeclarationTransactionsSuccessAction,
    findDormantVouchersSuccessAction,
    findDormantContributorAccountsSuccessAction,
    findGazetteDeclarationDocumentsSuccessAction,
    findGazetteDeclarationVouchersSuccessAction,
} from '@app/accounting/gazette-declarations/store/gazette-declaration.action';
import {initState, GazetteDeclarationState} from '@app/accounting/gazette-declarations/store/gazette-declaration.state';


const reducer = createReducer(
    initState,
    on(findPagedGazetteDeclarationsSuccessAction, (state, result) => {
        return {...state, gazetteDeclarationResult: result};
    }),
    on(findAssignedGazetteDeclarationsSuccessAction, (state, result) => {
        return {...state, gazetteDeclarationTaskResult: result};
    }),
    on(findPooledGazetteDeclarationsSuccessAction, (state, result) => {
        return {...state, gazetteDeclarationTaskResult: result};
    }),
    on(findArchivedGazetteDeclarationsSuccessAction, (state, result) => {
        return {...state, gazetteDeclarationRecordResult: result};
    }),
    on(countGazetteDeclarationTaskSuccessAction, (state, count) => {
        return {...state, gazetteDeclarationTaskCount: count};
    }),
    on(findGazetteDeclarationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, gazetteDeclarationTask: result};
    }),
    on(loadGazetteDeclarationAction, (state, result) => {
        return {...state, gazetteDeclaration: result};
    }),
    on(findGazetteDeclarationByReferenceNoSuccessAction, (state, result) => {
        return {...state, gazetteDeclaration: result};
    }),
    on(findGazetteDeclarationAccountsSuccessAction, (state, {accounts}) => {
        return {...state, gazetteDeclarationAccounts: accounts};
    }),
    on(findGazetteDeclarationVouchersSuccessAction, (state, {vouchers}) => {
        return {...state, gazetteDeclarationVouchers: vouchers};
    }),
    on(findGazetteDeclarationTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, gazetteDeclarationTransactions: transactions};
    }),
    on(findGazetteDeclarationDocumentsSuccessAction, (state, {documents}) => {
        return {...state, gazetteDeclarationDocuments: documents};
    }),
    on(findDormantContributorAccountsSuccessAction, (state, {accounts}) => {
        return {...state, dormantContributorAccounts: accounts};
    }),
    on(findDormantVouchersSuccessAction, (state, {vouchers}) => {
        return {...state, dormantVouchers: vouchers};
    }),
);

export function gazetteDeclarationReducer(state: GazetteDeclarationState | undefined, action: Action) {
    return reducer(state, action);
}
