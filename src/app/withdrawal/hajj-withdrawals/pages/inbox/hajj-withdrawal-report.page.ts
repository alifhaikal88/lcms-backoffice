import {Component} from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {ReportModel, ReportOutputTarget, ReportOutputType, ReportParamType} from "@app/shared/models/report.model";
import {Observable} from "rxjs";
import {IdentityService} from "@app/services/identity.service";
import {AuthenticatedUser} from "@app/shared/models/authenticated-user.model";
import {formatDate} from "@app/utils";
import {ReportConstants} from "@app/report/report.constants";
import {ReportHelper} from "@app/report/report.helper";

@Component({
    selector: 'hajj-withdrawal-report',
    templateUrl: './hajj-withdrawal-report.page.html',
})
export class HajjWithdrawalReportPage {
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
                public reportHelper: ReportHelper,
                public identityService: IdentityService
    ) {
    }

    ngOnInit() {
        this.createForm();
        // this.isReportDownloading$ = this.store.pipe(select(selectIsReportDownloading));
        var authUser: Observable<AuthenticatedUser> = this.identityService.authenticatedUser();
        // this.reportForm.patchValue({P_PREPARER_NAME: authUser.realName, P_PREPARER_POSITION: ''});
    }

    selectReport(name: any) {
        this.selectedReport = this.reportHelper.findReportModel(name, this.reports);
    }

    private createForm() {
        this.reportForm = this.fb.group({
            P_DATE: [new Date()],
            P_FROM_DATE: [new Date(new Date().getFullYear(), 0)],
            P_MONTH: [1],
            P_TO_DATE: [new Date()],
            P_YEAR: [new Date().getFullYear()],
            P_EXPORT_FORMAT: [null],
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

    generateReport(selectedReport: ReportModel) {
        var params: any = {};

        params._$type = this.reportForm.get("P_EXPORT_FORMAT").value;
        for (let i = 0; i < selectedReport.params.length; i++) {
            var reportParamType = selectedReport.params[i];
            if (reportParamType === ReportParamType.P_MONTH) params.P_MONTH = this.reportForm.get("P_MONTH").value;
            else if (reportParamType === ReportParamType.P_YEAR) params.P_YEAR = this.reportForm.get("P_YEAR").value;
            else if (reportParamType === ReportParamType.P_FROM_DATE) params.P_FROM_DATE = formatDate(this.reportForm.value.P_FROM_DATE);
            else if (reportParamType === ReportParamType.P_TO_DATE) params.P_TO_DATE = formatDate(this.reportForm.value.P_TO_DATE);
        }

        this.reportHelper.openReport(selectedReport, params);
    }

}
