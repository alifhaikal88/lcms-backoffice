import {Injectable} from '@angular/core';
import {HttpBackend, HttpClient} from '@angular/common/http';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {Observable} from 'rxjs';
import {PasswordRecovery} from '../shared/models/password-recovery.model';
import {environment} from "@app/environments/environment";

@Injectable()
export class RecoveryService {

    private RECOVERY_API: string = environment.endpoint + '/api/recovery';
    private http: HttpClient;

    constructor(public handler: HttpBackend) {
        this.http = new HttpClient(handler);
    }

    // ===================================================================================================================
    // PASSWORD RECOVERY
    // ===================================================================================================================

    passwordRecovery(recovery: PasswordRecovery): Observable<ApplicationSuccess> {
        console.log(recovery);
        const url = `${this.RECOVERY_API}/forget-password`;
        return this.http.post<ApplicationSuccess>(url, recovery);
    }

    resetPassword(token: string, password: string): Observable<ApplicationSuccess> {
        const url = this.RECOVERY_API + `/reset-password/${token}/${password}`;
        return this.http.put<ApplicationSuccess>(url, null);
    }
}
