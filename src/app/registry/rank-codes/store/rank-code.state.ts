import {
    initRankCode,
    initRankCodeResult,
    initRankCodes,
    RankCode,
    RankCodeResult
} from '@app/shared/models/rank-code.model';

export interface RankCodeState {
    rankCodeResult: RankCodeResult;
    rankCodes: RankCode[];
    rankCode: RankCode;
}

export const initState: RankCodeState = {
    rankCode: initRankCode,
    rankCodes: initRankCodes,
    rankCodeResult: initRankCodeResult,
};
