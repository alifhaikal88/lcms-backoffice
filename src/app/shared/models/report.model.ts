export interface ReportModel {
    name?: string;
    title: string;
    params?: ReportParamType[];
    outputType?: ReportOutputType; // report format, default PDF
    url?: string;
    children?: ReportModel[];
}

export enum ReportOutputType {
    // Jasper -> PDF
    P_PDF = 'PDF',
    // Jasper -> Excel
    P_EXCEL = 'jxls',
    // Native Word
    P_NATIVE_WORD = 'docx',
    // Native Excel
    // P_NATIVE_EXCEL = 'xlsx'
    // navigate to another page
    P_LINK = "link"
}

export enum ReportParamType {
    P_FROM_DATE = 'P_FROM_DATE',
    P_TO_DATE = 'P_TO_DATE',
    P_YEAR = 'P_YEAR',
    P_MONTH = 'P_MONTH',
    P_EXPORT_JXLS = 'P_EXPORT_JXLS',
}
