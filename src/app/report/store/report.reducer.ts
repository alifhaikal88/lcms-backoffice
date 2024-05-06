import {downloadPdfReportAction, downloadPdfReportSuccessAction} from "@app/report/store/report.action";
import {createReducer, on} from "@ngrx/store";
import {initState} from "@app/report/store/report.state";

const reducer = createReducer(
    initState,
    on(downloadPdfReportAction, (state, result) => {
        return {...state, downloading: true};
    }),
    on(downloadPdfReportSuccessAction, (state, result) => {
        return {...state, downloading: false};
    }),
);
