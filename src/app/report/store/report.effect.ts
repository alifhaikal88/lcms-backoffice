import {catchError, map, switchMap, tap} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ReportService} from '@app/services/report.service';
import {MessageService} from "primeng/api";
import {of} from "rxjs";
import {
    downloadJasperReportAction,
    downloadJasperReportErrorAction,
    downloadJapserReportSuccessAction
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
            ofType(downloadJasperReportAction),
            switchMap(action =>
                this.reportService.downloadJasperReport(action.reportName, action.params).pipe(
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
                    map(() => downloadJapserReportSuccessAction({ message: 'Report downloaded successfully.', result: 'success', status: 'ok' })),
                    catchError(err => of(downloadJasperReportErrorAction({  status: 'failed', message: 'unknwown' })))
                )
            )
        )
    );}
