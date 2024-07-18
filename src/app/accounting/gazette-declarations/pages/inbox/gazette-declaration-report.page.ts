import {Component} from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {Store} from "@ngrx/store";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingService} from "@app/services/accounting.service";
import {ReportModel, ReportOutputTarget, ReportOutputType, ReportParamType} from "@app/shared/models/report.model";
import {Observable} from "rxjs";
import {IdentityService} from "@app/services/identity.service";
import {AuthenticatedUser} from "@app/shared/models/authenticated-user.model";
import {formatDate} from "@app/utils";
import {ReportConstants} from "@app/report/report.constants";
import {downloadJasperReportAction} from "@app/report/store/report.action";

@Component({
    selector: 'gazette-declaration-report',
    templateUrl: './gazette-declaration-report.page.html',
})
export class GazetteDeclarationReportPage {
    isReportDownloading$: Observable<any>;
    selectedReport: ReportModel;
    reports: ReportModel[] = [
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
        {
            name: ReportConstants.WDL_0001,
            title: 'Some report',
            params: [ReportParamType.P_FROM_DATE, ReportParamType.P_EXPORT_JXLS]
        },
    ];
    reportForm: FormGroup;
    title = 'Reports';

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: AccountingService,
                public identityService: IdentityService) {
    }

    ngOnInit() {
        this.createForm();
        // this.isReportDownloading$ = this.store.pipe(select(selectIsReportDownloading));
        var authUser: Observable<AuthenticatedUser> = this.identityService.authenticatedUser();
        // this.reportForm.patchValue({P_PREPARER_NAME: authUser.realName, P_PREPARER_POSITION: ''});
    }

    selectReport(name: any) {
        this.selectedReport = null;
        for (let r of this.reports) {
            if (r.children) {
                this.selectedReport = r.children.filter((v) => v.name === name)[0];
                if (this.selectedReport) return;
            }
        }
        this.selectedReport = this.reports.filter((v) => v.name === name)[0];
    }

    private createForm() {
        this.reportForm = this.fb.group({
            P_DATE: [new Date()],
            P_FROM_DATE: [new Date(new Date().getFullYear(), 0)],
            P_MONTH: [1],
            P_TO_DATE: [new Date()],
            P_YEAR: [new Date().getFullYear()],
        });
    }

    resetForm() {
        this.reportForm.reset({
            P_DATE: [new Date()],
            P_FROM_DATE: [new Date(new Date().getFullYear(), 0)],
            P_MONTH: [1],
            P_TO_DATE: [new Date()],
            P_YEAR: [new Date().getFullYear()],
        });
    }

    private buildParams(params): any[] {
        var param = [];
        for (const [key, value] of Object.entries(params)) {
            if (key === '_$type') continue;
            if (param)
                param.push(value);
            // if (param)
            //     param = param + '/' + value;
            // else
            //     param = value;
        }

        return param;
    }

    generateReport(selectedReport: ReportModel) {
        var params: any = {};
        // let format = this.reportForm.get("P_EXPORT_FORMAT").value;
        // if (!format)
        //     format = "pdf";

        params._$type = "pdf";
        var reportName: string = selectedReport.name;

        for (let i = 0; i < selectedReport.params.length; i++) {
            var reportParamType = selectedReport.params[i];
            if (reportParamType === ReportParamType.P_MONTH) params.P_MONTH = this.reportForm.get("P_MONTH").value;
            else if (reportParamType === ReportParamType.P_YEAR) params.P_YEAR = this.reportForm.get("P_YEAR").value;
            else if (reportParamType === ReportParamType.P_FROM_DATE) params.P_FROM_DATE = formatDate(this.reportForm.value.P_FROM_DATE);
            else if (reportParamType === ReportParamType.P_TO_DATE) params.P_TO_DATE = formatDate(this.reportForm.value.P_TO_DATE);
        }

        var reportType: ReportOutputType = selectedReport.outputType;
        if (reportType === undefined) reportType = ReportOutputType.P_PDF;
        if (reportType === null) reportType = ReportOutputType.P_PDF;

        var reportTarget: ReportOutputTarget = selectedReport.outputTarget;
        if (reportTarget === undefined) reportTarget = ReportOutputTarget.P_FILE;
        if (reportTarget === null) reportTarget = ReportOutputTarget.P_FILE;
        // if (format === 'jxls') {
        //     reportType = ReportOutputType.P_EXCEL;
        // }

        if (reportTarget === ReportOutputTarget.P_FILE) {
            if (reportType === ReportOutputType.P_PDF)
                this.downloadPDFReport(reportName, params);
            else if (reportType === ReportOutputType.P_EXCEL)
                this.downloadExcelReport(reportName, params);
            else console.log('unknown report type ' + reportType)
        } else {
            this.router.navigate([selectedReport.url], {queryParams: params});
        }

    }

    private downloadPDFReport(reportName: string, params: any) {
        this.store.dispatch(downloadJasperReportAction({
            reportName: reportName,
            params: params
        }));
    }

    private downloadExcelReport(reportName: string, params: any) {
        // this.store.dispatch(downloadExcelReportAction({
        //     excelReportName: reportName,
        //     params: params
        // }));
    }

    private downloadWordReport(reportName: string, params: any) {
        // this.store.dispatch(downloadWordReportAction({
        //     wordReportName: reportName,
        //     params: params
        // }));
    }

}
