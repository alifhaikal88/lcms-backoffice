import {downloadJasperReportAction, downloadJapserReportSuccessAction} from "@app/report/store/report.action";
import {createReducer, on} from "@ngrx/store";
import {initState} from "@app/report/store/report.state";

export const reportReducer = createReducer(
    initState,
    on(downloadJasperReportAction, (state, result) => {
        return {...state, downloading: true};
    }),
    on(downloadJapserReportSuccessAction, (state, result) => {
        return {...state, downloading: false};
    }),
);
