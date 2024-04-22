import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AuthenticatedStaff} from '../shared/models/authenticated-staff.model';
import {User, UserResult} from '../shared/models/user.model';
import {AUTH_STAFF, AUTH_USER} from '../app.constants';
import {ApplicationSuccess} from '../shared/models/application-success.model';
import {Staff, StaffResult} from "../shared/models/staff.model";
import {StaffRegisterer} from "../shared/models/staff-registerer.model";
import {UserDetail} from "../shared/models/user-registerer.model";
import {StaffDetail} from "../shared/models/staff-detail.model";
import {PasswordResetter} from "../shared/models/password-resetter.model";
import {environment} from "@app/environments/environment";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {formatDate} from "@app/utils";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {TaskQuerier} from "@app/shared/models/task-querier.model";
import {
    UserOnboardingApplication,
    UserOnboardingApplicationRecordSummary,
    UserOnboardingApplicationRecordSummaryResult,
    UserOnboardingApplicationResult,
    UserOnboardingApplicationTaskSummary,
    UserOnboardingApplicationTaskSummaryResult
} from "@app/shared/models/user-onboarding-application.model";
import {Group, GroupResult} from "@app/shared/models/group.model";
import {GroupMember} from "@app/shared/models/group-member.model";
import {AuthorizedModule} from "@app/shared/models/authorized-module.model";
import {AuthenticatedUser} from "@app/shared/models/authenticated-user.model";
import {TaskCount} from "@app/shared/models/task-count.model";
import {
    UserTransferApplication,
    UserTransferApplicationRecordSummary,
    UserTransferApplicationRecordSummaryResult, UserTransferApplicationResult,
    UserTransferApplicationTaskSummary,
    UserTransferApplicationTaskSummaryResult
} from "@app/shared/models/user-transfer-application.model";
import {UserOnboardingApplicationTaskStarter} from "@app/shared/models/user-onboarding-application-task-starter.model";
import {
    UserTransferApplicationTaskPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-task.page";
import {UserTransferApplicationTaskStarter} from "@app/shared/models/user-transfer-application-task-starter.model";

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
        const url = encodeURI(`${this.ENDPOINT_API}/users?filter=${filter}&page=${page}`);
        return this.http.get<UserResult>(url);
    }

    lookupUsers(filter: string): Observable<User[]> {
        const url = encodeURI(`${this.ENDPOINT_API}/users/lookup?filter=${filter}`);
        return this.http.get<User[]>(url);
    }

    findUserByUsername(username: string): Observable<User> {
        const url = `${this.ENDPOINT_API}/users/${username}`;
        return this.http.get<User>(url);
    }

    findUserFormByUsername(username: string): Observable<UserDetail> {
        const url = `${this.ENDPOINT_API}/users/${username}/form`;
        return this.http.get<UserDetail>(url);
    }

    saveUser(user: UserDetail): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/users`;
        return this.http.post<ApplicationSuccess>(url, user);
    }

    updateUser(user: UserDetail): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/users/${user.name}`;
        return this.http.put<ApplicationSuccess>(url, user);
    }

    removeUser(user: User): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/users/${user.name}`;
        return this.http.delete<ApplicationSuccess>(url);
    }

    // business

    registerUser(user: UserDetail): Observable<ApplicationSuccess> {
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
    // USER ONBOARDING APPLICATION
    // =================================================================================================================

    findUserOnboardingApplicationByReferenceNo(referenceNo: string): Observable<UserOnboardingApplication> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/${referenceNo}`;
        return this.http.get<UserOnboardingApplication>(url);
    }

    findAssignedUserOnboardingApplications(filter: string, page: number): Observable<UserOnboardingApplicationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<UserOnboardingApplicationTaskSummaryResult>(url);
    }

    findPooledUserOnboardingApplications(filter: string, page: number): Observable<UserOnboardingApplicationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<UserOnboardingApplicationTaskSummaryResult>(url);
    }

    findArchivedUserOnboardingApplications(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, page: number): Observable<UserOnboardingApplicationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/user-onboarding-applications/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<UserOnboardingApplicationRecordSummaryResult>(url);
    }

    findUserOnboardingApplicationTaskByTaskId(taskId: string): Observable<UserOnboardingApplicationTaskSummary> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/view-task/${taskId}`;
        console.log(url);
        return this.http.get<UserOnboardingApplicationTaskSummary>(url);
    }

    findUserOnboardingApplicationRecordByRecordId(recordId: string): Observable<UserOnboardingApplicationRecordSummary> {
        return this.http.get<UserOnboardingApplicationRecordSummary>(
            this.ENDPOINT_API + '/user-onboarding-applications/view-record/' + recordId
        );
    }

    findPagedUserOnboardingApplications(filter: string, page: number): Observable<UserOnboardingApplicationResult> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications?filter=${filter}&page=${page}`;
        return this.http.get<UserOnboardingApplicationResult>(url);
    }

    startUserOnboardingApplicationTask(starter: UserOnboardingApplicationTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeUserOnboardingApplicationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseUserOnboardingApplicationTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimUserOnboardingApplicationTask(taskIds: string[]) {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/claim-task`;
        return this.http.post(url, taskIds);
    }

    removeUserOnboardingApplicationTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/remove-task/${taskId}`;
        // return this.http.post(url, null);
        return this.http.post(url, remover);
    }

    updateUserOnboardingApplication(withdrawal: UserOnboardingApplication): Observable<UserOnboardingApplication> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/${withdrawal.referenceNo}`;
        return this.http.put<UserOnboardingApplication>(url, withdrawal);
    }

    queryUserOnboardingApplicationTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countUserOnboardingApplicationTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/user-onboarding-applications/task-count`;
        return this.http.get<TaskCount>(url);
    }

    // =================================================================================================================
    // USER TRANSFER APPLICATION
    // =================================================================================================================

    findUserTransferApplicationByReferenceNo(referenceNo: string): Observable<UserTransferApplication> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/${referenceNo}`;
        return this.http.get<UserTransferApplication>(url);
    }

    findAssignedUserTransferApplications(filter: string, page: number): Observable<UserTransferApplicationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/assigned-tasks?filter=${filter}&page=${page}`;
        return this.http.get<UserTransferApplicationTaskSummaryResult>(url);
    }

    findPooledUserTransferApplications(filter: string, page: number): Observable<UserTransferApplicationTaskSummaryResult> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/pooled-tasks?filter=${filter}&page=${page}`;
        return this.http.get<UserTransferApplicationTaskSummaryResult>(url);
    }

    findArchivedUserTransferApplications(filter: string, fromDate: Date, toDate: Date, flowState: FlowState, page: number): Observable<UserTransferApplicationRecordSummaryResult> {
        let url = `${this.ENDPOINT_API}/user-transfer-applications/archived-records?filter=${filter}`;
        url += page ? `&page=` + page : `&page=1`;
        if (flowState) {
            url += `&state=${flowState}`;
        } else {
            url += `&state=`;
        }
        url += fromDate ? `&fromDate=` + formatDate(fromDate) : `&fromDate=` + formatDate(new Date());
        url += toDate ? `&toDate=` + formatDate(toDate) : `&toDate=` + formatDate(new Date());
        return this.http.get<UserTransferApplicationRecordSummaryResult>(url);
    }

    findUserTransferApplicationTaskByTaskId(taskId: string): Observable<UserTransferApplicationTaskSummary> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/view-task/${taskId}`;
        console.log(url);
        return this.http.get<UserTransferApplicationTaskSummary>(url);
    }

    findUserTransferApplicationRecordByRecordId(recordId: string): Observable<UserTransferApplicationRecordSummary> {
        return this.http.get<UserTransferApplicationRecordSummary>(
            this.ENDPOINT_API + '/user-transfer-applications/view-record/' + recordId
        );
    }

    findPagedUserTransferApplications(filter: string, page: number): Observable<UserTransferApplicationResult> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications?filter=${filter}&page=${page}`;
        return this.http.get<UserTransferApplicationResult>(url);
    }

    startUserTransferApplicationTask(starter: UserTransferApplicationTaskStarter): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/start-task`;
        return this.http.post<ApplicationSuccess>(url, starter);
    }

    completeUserTransferApplicationTask(taskId: string): Observable<ApplicationSuccess> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/complete-task/${taskId}`;
        return this.http.post<ApplicationSuccess>(url, null);
    }

    releaseUserTransferApplicationTask(taskId: string) {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/release-task/${taskId}`;
        return this.http.post(url, null);
    }

    claimUserTransferApplicationTask(taskIds: string[]) {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/claim-task`;
        return this.http.post(url, taskIds);
    }

    removeUserTransferApplicationTask(taskId: string, remover: TaskRemover) {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/remove-task/${taskId}`;
        // return this.http.post(url, null);
        return this.http.post(url, remover);
    }

    updateUserTransferApplication(withdrawal: UserTransferApplication): Observable<UserTransferApplication> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/${withdrawal.referenceNo}`;
        return this.http.put<UserTransferApplication>(url, withdrawal);
    }

    queryUserTransferApplicationTask(taskId: string, task: TaskQuerier) {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/query/${taskId}`;
        return this.http.post(url, {
            queryComment: task.queryComment
        });
    }

    countUserTransferApplicationTask(): Observable<TaskCount> {
        const url = `${this.ENDPOINT_API}/user-transfer-applications/task-count`;
        return this.http.get<TaskCount>(url);
    }
}
