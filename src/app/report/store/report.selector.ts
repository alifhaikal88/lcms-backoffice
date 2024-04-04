import {createSelector} from '@ngrx/store';
import {selectReportModuleState} from "@app/report/report.state";

export const selectReportState = createSelector(selectReportModuleState, state => state.reportState);
