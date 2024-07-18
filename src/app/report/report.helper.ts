import {
    downloadExcelReportAction,
    downloadJasperReportAction,
    downloadWordReportAction
} from "@app/report/store/report.action";
import {Store} from "@ngrx/store";
import {Injectable} from "@angular/core";
import {Router} from "@angular/router";
import {ReportModel, ReportOutputType} from "@app/shared/models/report.model";

@Injectable({
    providedIn: 'root'
})
export class ReportHelper {

    constructor(protected store: Store<any>, public router: Router) {
    }

    openReport(selectedReport: ReportModel, params: any) {
        const reportType = this.determineReportType(selectedReport.outputType);
        const reportName = selectedReport.name;

        if (!params._$type) params._$type = "pdf";

        if (reportType === ReportOutputType.P_PDF)
            this.downloadJasperReport(reportName, params);
        else if (reportType === ReportOutputType.P_EXCEL)
            this.downloadJasperReport(reportName, params);
        else if (reportType === ReportOutputType.P_LINK)
            this.router.navigate([selectedReport.url], {queryParams: params});
        else console.log('unknown report type ' + reportType)
    }

    determineReportType(reportOutputType: ReportOutputType): ReportOutputType {
        if (reportOutputType === undefined) return ReportOutputType.P_PDF;
        if (reportOutputType === null) return ReportOutputType.P_PDF;
        return reportOutputType;
    }

    findReportModel(name: string, reports: ReportModel[]): ReportModel {
        let selectedReport: ReportModel = null;
        for (let r of reports) {
            if (r.children) {
                selectedReport = r.children.filter((v) => v.name === name)[0];
                if (selectedReport) return selectedReport;
            }
        }
        return reports.filter((v) => v.name === name)[0];
    }

    // Jasper Report
    downloadJasperReport(reportName: string, params: any) {
        this.store.dispatch(downloadJasperReportAction({
            reportName: reportName,
            params: params
        }));
    }

    // Excel (apache excel)
    downloadExcelReport(reportName: string, params: any) {
        this.store.dispatch(downloadExcelReportAction({
            excelReportName: reportName,
            params: params
        }));
    }

    // Ms Word (docx4j)
    downloadWordReport(reportName: string, params: any) {
        this.store.dispatch(downloadWordReportAction({
            wordReportName: reportName,
            params: params
        }));
    }
}
