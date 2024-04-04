import {createAction, props} from "@ngrx/store";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ApplicationError} from "@app/shared/models/application-error.model";

export const DOWNLOAD_PDF_REPORT = '[Report] Download Pdf Report';
export const DOWNLOAD_PDF_REPORT_SUCCESS = '[Report] Download Pdf Report Success';
export const DOWNLOAD_PDF_REPORT_ERROR = '[Report] DownloadPdf Pdf Report Error';

export const DOWNLOAD_WORD_REPORT = '[Report] Download Word Report';
export const DOWNLOAD_WORD_REPORT_SUCCESS = '[Report] Download Word Report Success';
export const DOWNLOAD_WORD_REPORT_ERROR = '[Report] Download Word Report Error';

export const DOWNLOAD_EXCEL_REPORT = '[Report] Download Excel Report';
export const DOWNLOAD_EXCEL_REPORT_SUCCESS = '[Report] Download Excel Report Success';
export const DOWNLOAD_EXCEL_REPORT_ERROR = '[Report] Download Excel Report Error';


export const downloadPdfReportAction = createAction(
    DOWNLOAD_PDF_REPORT,
    props<{ reportName: string, params: { [key: string]: any } }>());

export const downloadPdfReportSuccessAction = createAction(
    DOWNLOAD_PDF_REPORT_SUCCESS,
    props<ApplicationSuccess>());

export const downloadPdfReportErrorAction = createAction(
    DOWNLOAD_PDF_REPORT_ERROR,
    props<ApplicationError>());

