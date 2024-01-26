export interface ReportModel {
    name?: string;
    title: string;
    params?: ReportParamType[];
    outputType?: ReportOutputType; // report format, default PDF
    outputTarget?: ReportOutputTarget;
    url?: string;
    children?: ReportModel[];
}

export enum ReportOutputType {
    P_PDF = 'PDF',
    P_EXCEL = 'jxls',
    // P_NATIVE_EXCEL = 'xlsx', // format not supported yet
    // P_WORD = 'docx' // format not supported
}

export enum ReportOutputTarget {
    P_FILE = 'P_FILE',  // navigate to another page, ReportModel.url is required
    P_PAGE = 'P_PAGE',  // generate report file, ReportModel.outputType is required, default PDF
}

export enum ReportParamType {
    P_FROM_DATE = 'P_FROM_DATE',
    P_TO_DATE = 'P_TO_DATE',
    P_YEAR = 'P_YEAR',
    P_MONTH = 'P_MONTH',
    P_EXPORT_JXLS = 'P_EXPORT_JXLS',
}
