import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AuthenticatedStaff} from '../shared/models/authenticated-staff.model';
import {User, UserResult} from '../shared/models/user.model';
import {AUTH_STAFF} from '../app.constants';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {Staff, StaffResult} from "../shared/models/staff.model";
import {StaffRegisterer} from "../shared/models/staff-registerer.model";
import {UserRegisterer} from "../shared/models/user-registerer.model";
import {StaffDetail} from "../shared/models/staff-detail.model";
import {PasswordResetter} from "../shared/models/password-resetter.model";
import {environment} from "@app/environments/environment";

@Injectable()
export class IdentityService {
    private ENDPOINT_API: string = environment.endpoint + '/api/identity';

    protected roles: string[] = [];
    public token: string = "";

    constructor(private http: HttpClient) {
    }

    getAuthenticatedStaff(): AuthenticatedStaff {
        let item: string | null = localStorage.getItem(AUTH_STAFF);
        return JSON.parse(`${item}`);
    }

    authenticatedStaff(): Observable<AuthenticatedStaff> {
        const url = `${this.ENDPOINT_API}/authenticated-staff`;
        return this.http.get<AuthenticatedStaff>(url);
    }

    // ============================================================================================
    // USER
    // ============================================================================================

    findPagedUsers(filter: string, page: number): Observable<UserResult> {
        console.log('findPagedUsers');
        const url = encodeURI(`${this.ENDPOINT_API}/users?filter=${filter}&page=${page}`);
        return this.http.get<UserResult>(url);
    }

    findUserByUsername(username: string): Observable<User> {
        const url = `${this.ENDPOINT_API}/users/${username}`;
        return this.http.get<User>(url);
    }

    findUserFormByUsername(username: string): Observable<UserRegisterer> {
        const url = `${this.ENDPOINT_API}/users/${username}/form`;
        return this.http.get<UserRegisterer>(url);
    }

    saveUser(user: UserRegisterer): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/users`;
        return this.http.post<ApplicationSuccess>(url, user);
    }

    updateUser(user: UserRegisterer): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/users/${user.name}`;
        return this.http.put<ApplicationSuccess>(url, user);
    }

    removeUser(user: User): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/users/${user.name}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business

    registerUser(user: UserRegisterer): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/users/register`;
        return this.http.post<ApplicationSuccess>(url, user);
    }


    // ============================================================================================
    // STAFF
    // ============================================================================================

    findStaffs(filter: string): Observable<Staff[]> {
        const url = `${this.ENDPOINT_API}/staffs?filter=${filter}`;
        return this.http.get<Staff[]>(url);
    }

    findPagedStaff(filter: string, page: number): Observable<StaffResult> {
        const url = encodeURI(`${this.ENDPOINT_API}/paged-staffs?filter=${filter}&page=${page}`);
        return this.http.get<StaffResult>(url);
    }

    findStaffByUsername(username: string): Observable<Staff> {
        const url = `${this.ENDPOINT_API}/staffs/${username}`;
        return this.http.get<Staff>(url);
    }

    findStaffDetailByUsername(username: string): Observable<StaffDetail> {
        const url = `${this.ENDPOINT_API}/staffs/${username}/detail`;
        return this.http.get<StaffDetail>(url);
    }

    saveStaff(staff: StaffRegisterer): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/staffs`;
        return this.http.post<ApplicationSuccess>(url, staff);
    }

    updateStaff(staff: StaffRegisterer): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/staffs/${staff.name}`;
        return this.http.put<ApplicationSuccess>(url, staff);
    }

    removeStaff(staff: Staff): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/staffs/${staff.name}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    resetPasswordStaff(staff: StaffDetail, resetter: PasswordResetter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/staffs/${staff.name}/reset-password`;
        return this.http.post<ApplicationSuccess>(url, resetter);
    }

    // business

    registerStaff(staff: StaffRegisterer): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/staffs/register`;
        return this.http.post<ApplicationSuccess>(url, staff);
    }

    activateStaff(staff: StaffDetail): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/staffs/${staff.name}/activate`;
        return this.http.post<ApplicationSuccess>(url, staff);
    }

    deactivateStaff(staff: StaffDetail): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/staffs/${staff.name}/deactivate`;
        return this.http.post<ApplicationSuccess>(url, staff);
    }

}
