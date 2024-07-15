import {
    Dividend,
    DividendResult,
    initDividend,
    initDividendResult
} from '@app/shared/models/dividend.model';

export interface DividendState {
    dividendResult: DividendResult;
    dividend: Dividend;
}

export const initState: DividendState = {
    dividendResult: initDividendResult,
    dividend: initDividend,
};
