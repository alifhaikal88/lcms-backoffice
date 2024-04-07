import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AuthenticatedStaff} from '../shared/models/authenticated-staff.model';
import {User, UserResult} from '../shared/models/user.model';
import {AUTH_STAFF, AUTH_USER} from '../app.constants';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {Staff, StaffResult} from "../shared/models/staff.model";
import {StaffRegisterer} from "../shared/models/staff-registerer.model";
import {UserRegisterer} from "../shared/models/user-registerer.model";
import {StaffDetail} from "../shared/models/staff-detail.model";
import {PasswordResetter} from "../shared/models/password-resetter.model";
import {environment} from "@app/environments/environment";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {
    UserApplication,
    UserApplicationRecordSummary,
    UserApplicationRecordSummaryResult,
    UserApplicationResult,
    UserApplicationTaskSummary,
    UserApplicationTaskSummaryResult
} from "@app/shared/models/user-application.model";
import {Group, GroupResult} from "@app/shared/models/group.model";
import {GroupMember} from "@app/shared/models/group-member.model";
import {AuthorizedModule} from "@app/shared/models/authorized-module.model";
import {AuthenticatedUser} from "@app/shared/models/authenticated-user.model";

@Injectable()
export class IdentityService {
    private ENDPOINT_API: string = environment.endpoint + '/api/identity';

    protected roles: string[] = [];
    public token: string = "";

    constructor(private http: HttpClient) {
    }

    getAuthenticatedUser(): AuthenticatedUser {
        let item: string | null = localStorage.getItem(AUTH_USER);
        return JSON.parse(`${item}`);
    }
    getAuthenticatedStaff(): AuthenticatedStaff {
        let item: string | null = localStorage.getItem(AUTH_STAFF);
        return JSON.parse(`${item}`);
    }

    authenticatedUser(): Observable<AuthenticatedUser> {
        const url = `${this.ENDPOINT_API}/authenticated-user`;
        return this.http.get<AuthenticatedUser>(url);
    }

    authenticatedStaff(): Observable<AuthenticatedStaff> {
        const url = `${this.ENDPOINT_API}/authenticated-staff`;
        return this.http.get<AuthenticatedStaff>(url);
    }

    authorizedModules(): Observable<AuthorizedModule[]> {
        const url = `${this.ENDPOINT_API}/authorized-modules`;
        return this.http.get<AuthorizedModule[]>(url);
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

    // ===================================================================================================================
    // GROUP
    // ===================================================================================================================

    findPagedGroups(filter: string, page: number): Observable<GroupResult> {
        const url = `${this.ENDPOINT_API}/groups?filter=${filter}&page=${page}`;
        return this.http.get<GroupResult>(url);
    }

    findGroups(): Observable<Group[]> {
        const url = `${this.ENDPOINT_API}/groups`;
        return this.http.get<Group[]>(url);
    }

    findGroupByName(name: string): Observable<Group> {
        const url = `${this.ENDPOINT_API}/groups/${name}`;
        return this.http.get<Group>(url);
    }

    findGroupById(id: number): Observable<Group> {
        const url = `${this.ENDPOINT_API}/groups/${id}`;
        return this.http.get<Group>(url);
    }

    findGroupMembers(group: Group): Observable<GroupMember[]> {
        const url = `${this.ENDPOINT_API}/groups/${group.id}/group-members`;
        return this.http.get<GroupMember[]>(url);
    }

    saveGroup(group: Group): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/groups`;
        return this.http.post<ApplicationSuccess>(url, group);
    }

    updateGroup(group: Group): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/groups/${group.name}`;
        return this.http.put<ApplicationSuccess>(url, group);
    }

    removeGroup(group: Group): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/groups/${group.name}`;
        return this.http.delete<ApplicationSuccess>(url)
    }

    addGroupMember(group: Group, groupMember: GroupMember): Observable<ApplicationSuccess> {
        let principal = groupMember.principal;
        const url = `${this.ENDPOINT_API}/groups/${group.id}/group-members`;
        return this.http.post<ApplicationSuccess>(url, principal);
    }

    updateGroupMember(group: Group, groupMember: GroupMember): Observable<ApplicationSuccess> {
        let principal = groupMember.principal;
        const url = `${this.ENDPOINT_API}/groups/${group.id}/group-members`;
        return this.http.put<ApplicationSuccess>(url, principal);
    }

    deleteGroupMember(group: Group, groupMember: GroupMember): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/groups/${group.id}/group-members/${groupMember.principal.id}`;
        return this.http.delete<ApplicationSuccess>(url);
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


    // =================================================================================================================
    // USER APPLICATION
    // =================================================================================================================

    findUserApplicationByReferenceNo(referenceNo: string): Observable<UserApplication> {
        const url = `${this.ENDPOINT_API}/user-applications/${referenceNo}`;
        return this.http.get<UserApplication>(url);
    }

    findAssignedUserApplications(filter: string, page: number): Observable<UserApplicationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/user-applications/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<UserApplicationTaskSummaryResult>(url);
    }

    findPooledUserApplications(filter: string, page: number): Observable<UserApplicationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/user-applications/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<UserApplicationTaskSummaryResult>(url);
    }

    findRecordUserApplications(filter: string, page: number, flowState: FlowState, fromDate: Date, toDate: Date): Observable<UserApplicationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/user-applications/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<UserApplicationRecordSummaryResult>(url);
    }

    findUserApplicationTaskByTaskId(taskId: string): Observable<UserApplicationTaskSummary> {
        const url = `${this.ENDPOINT_API}/user-applications/view-task/${taskId}`;
        console.log(url);
        return this.http.get<UserApplicationTaskSummary>(url);
    }

    findUserApplicationRecordByRecordId(recordId: string): Observable<UserApplicationRecordSummary> {
        return this.http.get<UserApplicationRecordSummary>(
            this.ENDPOINT_API + '/user-applications/view-record/' + recordId
        );
    }

    findPagedUserApplications(filter: string, page: number): Observable<UserApplicationResult> {
        const url = `${this.ENDPOINT_API}/user-applications?filter=${filter}&page=${page}`;
        return this.http.get<UserApplicationResult>(url);
    }

    startUserApplicationTask(withdrawal: UserApplication): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/user-applications/start-task`;
        return this.http.post<ApplicationSuccess>(url, withdrawal);
    }

    completeUserApplicationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/user-applications/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseUserApplicationTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/user-applications/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimUserApplicationTask(taskIds: string[]) {
        const url = `${this.ENDPOINT_API}/user-applications/claim-task`;
        return this.http.post(url, taskIds);
    }

    removeUserApplicationTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/user-applications/remove-task/${taskId}`;
        // return this.http.post(url, null);
        return this.http.post(url, remover);
    }

    updateUserApplication(withdrawal: UserApplication): Observable<UserApplication> {
        const url = `${this.ENDPOINT_API}/user-applications/${withdrawal.referenceNo}`;
        return this.http.put<UserApplication>(url, withdrawal);
    }

    queryUserApplicationTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/user-applications/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countAssignedUserApplicationTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/user-applications/count-assigned-task`;
        return this.http.get<number>(url);
    }

    countPooledUserApplicationTask(): Observable<number> {
        const url = `${this.ENDPOINT_API}/user-applications/count-pooled-task`;
        return this.http.get<number>(url);
    }
}
