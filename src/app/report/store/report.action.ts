import {createAction, props} from "@ngrx/store";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ApplicationError} from "@app/shared/models/application-error.model";

export const DOWNLOAD_JASPER_REPORT = '[Report] Download Jasper Report';
export const DOWNLOAD_JASPER_REPORT_SUCCESS = '[Report] Download Jasper Report Success';
export const DOWNLOAD_JASPER_REPORT_ERROR = '[Report] DownloadPdf Jasper Report Error';

export const DOWNLOAD_WORD_REPORT = '[Report] Download Word Report';
export const DOWNLOAD_WORD_REPORT_SUCCESS = '[Report] Download Word Report Success';
export const DOWNLOAD_WORD_REPORT_ERROR = '[Report] Download Word Report Error';

export const DOWNLOAD_EXCEL_REPORT = '[Report] Download Excel Report';
export const DOWNLOAD_EXCEL_REPORT_SUCCESS = '[Report] Download Excel Report Success';
export const DOWNLOAD_EXCEL_REPORT_ERROR = '[Report] Download Excel Report Error';


export const downloadPdfReportAction = createAction(
    DOWNLOAD_JASPER_REPORT,
    props<{ reportName: string, params: { [key: string]: any } }>());

export const downloadJasperReportAction = createAction(
    DOWNLOAD_JASPER_REPORT,
    props<{ reportName: string, params: { [key: string]: any } }>());

export const downloadJapserReportSuccessAction = createAction(
    DOWNLOAD_JASPER_REPORT_SUCCESS,
    props<ApplicationSuccess>());

export const downloadJasperReportErrorAction = createAction(
    DOWNLOAD_JASPER_REPORT_ERROR,
    props<ApplicationError>());

export const downloadWordReportAction = createAction(
    DOWNLOAD_WORD_REPORT,
    props<{ wordReportName: string, params: { [key: string]: any } }>());

export const downloadWordReportSuccessAction = createAction(
    DOWNLOAD_WORD_REPORT_SUCCESS,
    props<ApplicationSuccess>());

export const downloadWordReportErrorAction = createAction(
    DOWNLOAD_WORD_REPORT_ERROR,
    props<ApplicationError>());

export const downloadExcelReportAction = createAction(
    DOWNLOAD_EXCEL_REPORT,
    props<{ excelReportName: string, params: { [key: string]: any } }>());

export const downloadExcelReportSuccessAction = createAction(
    DOWNLOAD_EXCEL_REPORT_SUCCESS,
    props<ApplicationSuccess>());

export const downloadExcelReportErrorAction = createAction(
    DOWNLOAD_EXCEL_REPORT_ERROR,
    props<ApplicationError>());

