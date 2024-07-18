import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {AuthenticationService} from '@app/services/authentication.service';
import {environment} from "@app/environments/environment";

@Injectable()
export class ReportService {

    private REPORT_SERVLET: string = environment.endpoint + '/servlet';
    private REPORT_API: string = environment.endpoint + '/api/report';

    constructor(private http: HttpClient, private authenticationService: AuthenticationService) {
    }

    // ===================================================================================================================
    // REPORT
    // ===================================================================================================================

    downloadJasperReport(reportName: string, params: { [key: string]: any }): Observable<string> {
        const params_ = this.buildParams(reportName, params);
        const jwtToken = this.authenticationService.getToken();
        return of(this.REPORT_SERVLET + '/report?report=' + params_ + `&access_token=${jwtToken}`);
    }


    private buildParams(reportName: string, params): string {
        return reportName + '&' + Object.entries(params).map(p => p.join('=')).join('&');
    }
}
