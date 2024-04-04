import {
    downloadPdfReportAction, downloadPdfReportSuccessAction
} from "@app/report/store/report.action";
import {Action, createReducer, on} from "@ngrx/store";
import {initState, ReportState} from "@app/report/store/report.state";

const reducer = createReducer(
    initState,
    on(downloadPdfReportAction, (state, result) => {
        return {...state, downloading: true};
    }),
    on(downloadPdfReportSuccessAction, (state, result) => {
        return {...state, downloading: false};
    }),
);
