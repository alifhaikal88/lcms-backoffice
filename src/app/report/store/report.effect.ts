import {map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {Actions, createEffect, Effect, ofType} from '@ngrx/effects';
import {ReportService} from '@app/services/report.service';
import {catchError} from 'rxjs/internal/operators';
import {MessageService} from "primeng/api";
import {
    findPartnerPaymentByReferenceNoAction, findPartnerPaymentByReferenceNoErrorAction,
    findPartnerPaymentByReferenceNoSuccessAction
} from "@app/payment/partner-payments/store/partner-payment.action";
import {of} from "rxjs";
import {toastErrorAction} from "@app/shared/store/toast.action";
import {
    downloadPdfReportAction,
    downloadPdfReportErrorAction,
    downloadPdfReportSuccessAction
} from "@app/report/store/report.action";
import {Store} from "@ngrx/store";

@Injectable()
export class ReportEffects {
    constructor(private action$: Actions,
                private store: Store<any>,
                private messageService: MessageService,
                private reportService: ReportService) {
    }

    // ===================================================================================================================
    // REPORT
    // ===================================================================================================================

    downloadPdfReport = createEffect(() =>
        this.action$.pipe(
            ofType(downloadPdfReportAction),
            switchMap(action =>
                this.reportService.downloadReport(action.reportName, action.params).pipe(
                    tap(url => {
                        const pwa = window.open(url, '_blank');
                        // Checking immediately may not give accurate results for 'pwa.closed'
                        // hence waiting a bit before checking.
                        setTimeout(() => {
                            if (!pwa || pwa.closed || typeof pwa.closed === 'undefined') {
                                alert('Please disable your Pop-up blocker and try again.');
                            }
                        }, 500);
                    }),
                    map(() => downloadPdfReportSuccessAction({ message: 'Report downloaded successfully.' })),
                    catchError(err => of(downloadPdfReportErrorAction({ error: err })))
                )
            )
        )
    );}
