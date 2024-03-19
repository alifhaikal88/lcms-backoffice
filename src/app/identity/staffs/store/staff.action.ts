import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Staff, StaffResult} from '@app/shared/models/staff.model';
import {StaffRegisterer} from "@app/shared/models/staff-registerer.model";
import {StaffDetail} from "@app/shared/models/staff-detail.model";
import {PasswordResetter} from "@app/shared/models/password-resetter.model";

export const FIND_PAGED_STAFF = '[Staff] Find Paged staff';
export const FIND_PAGED_STAFF_SUCCESS = '[Staff] Find Paged staff Success';
export const FIND_PAGED_STAFF_ERROR = '[Staff] Find Paged staff Error';
export const FIND_STAFFS = '[Staff] Find Staffs';
export const FIND_STAFFS_SUCCESS = '[Staff] Find Staffs Success';
export const FIND_STAFFS_ERROR = '[Staff] Find Staffs Error';
export const FIND_STAFF_BY_STAFF_NO = '[Staff] Find staff By staff no';
export const FIND_STAFF_BY_STAFF_NO_SUCCESS = '[Staff] Find staff By staff no Success';
export const FIND_STAFF_BY_STAFF_NO_ERROR = '[Staff] Find staff By staff no Error';
export const FIND_STAFF_BY_USERNAME = '[Staff] Find Staff By Username';
export const FIND_STAFF_BY_USERNAME_SUCCESS = '[Staff] Find Staff By Username Success';
export const FIND_STAFF_BY_USERNAME_ERROR = '[Staff] Find Staff By Username Error';
export const FIND_STAFF_DETAIL_BY_USERNAME = '[Staff] Find Staff Detail By Username';
export const FIND_STAFF_DETAIL_BY_USERNAME_SUCCESS = '[Staff] Find Staff Detail By Username Success';
export const FIND_STAFF_DETAIL_BY_USERNAME_ERROR = '[Staff] Find Staff Detail By Username Error';
export const SAVE_STAFF = '[Staff] Save staff';
export const SAVE_STAFF_SUCCESS = '[Staff] Save staff Success';
export const SAVE_STAFF_ERROR = '[Staff] Save staff Error';
export const UPDATE_STAFF = '[Staff] Update staff';
export const UPDATE_STAFF_SUCCESS = '[Staff] Update staff Success';
export const UPDATE_STAFF_ERROR = '[Staff] Update staff Error';
export const REMOVE_STAFF = '[Staff] Remove staff';
export const REMOVE_STAFF_SUCCESS = '[Staff] Remove staff Success';
export const REMOVE_STAFF_ERROR = '[Staff] Remove staff Error';
export const RESET_PASSWORD_STAFF = '[Staff] Reset_password staff';
export const RESET_PASSWORD_STAFF_SUCCESS = '[Staff] Reset_password staff Success';
export const RESET_PASSWORD_STAFF_ERROR = '[Staff] Reset_password staff Error';

// business
export const ACTIVATE_STAFF = '[Staff] Activate staff';
export const ACTIVATE_STAFF_SUCCESS = '[Staff] Activate staff Success';
export const ACTIVATE_STAFF_ERROR = '[Staff] Activate staff Error';
export const DEACTIVATE_STAFF = '[Staff] Deactivate staff';
export const DEACTIVATE_STAFF_SUCCESS = '[Staff] Deactivate staff Success';
export const DEACTIVATE_STAFF_ERROR = '[Staff] Deactivate staff Error';

export const NAVIGATE_TO_USERS_LIST = '[Staff] Navigate to List View';

export const findStaffsAction = createAction(
    FIND_STAFFS,
    props<{ filter: string }>());

export const findStaffsSuccessAction = createAction(
    FIND_STAFFS_SUCCESS,
    props<{ staffs: Staff[] }>());

export const findStaffsErrorAction = createAction(
    FIND_STAFFS_ERROR,
    props<ApplicationError>());

export const findPagedStaffAction = createAction(
    FIND_PAGED_STAFF,
    props<{ filter: string, page: number }>());

export const findPagedStaffSuccessAction = createAction(
    FIND_PAGED_STAFF_SUCCESS,
    props<StaffResult>());

export const findPagedStaffErrorAction = createAction(
    FIND_PAGED_STAFF_ERROR,
    props<ApplicationError>());

export const findStaffDetailByUsernameAction = createAction(
    FIND_STAFF_DETAIL_BY_USERNAME,
    props<{ name: string }>());

export const findStaffDetailByUsernameSuccessAction = createAction(
    FIND_STAFF_DETAIL_BY_USERNAME_SUCCESS,
    props<StaffDetail>());

export const findStaffDetailByUsernameErrorAction = createAction(
    FIND_STAFF_DETAIL_BY_USERNAME_ERROR,
    props<ApplicationError>());


export const findStaffByUsernameAction = createAction(
    FIND_STAFF_BY_USERNAME,
    props<{ username: string }>());

export const findStaffByUsernameSuccessAction = createAction(
    FIND_STAFF_BY_USERNAME_SUCCESS,
    props<Staff>());

export const findStaffByUsernameErrorAction = createAction(
    FIND_STAFF_BY_USERNAME_ERROR,
    props<ApplicationError>());

export const registerStaffAction = createAction(
    SAVE_STAFF,
    props<StaffRegisterer>());

export const registerStaffSuccessAction = createAction(
    SAVE_STAFF_SUCCESS,
    props<ApplicationSuccess>());

export const registerStaffErrorAction = createAction(
    SAVE_STAFF_ERROR,
    props<ApplicationError>());

export const updateStaffAction = createAction(
    UPDATE_STAFF,
    props<StaffRegisterer>());

export const updateStaffSuccessAction = createAction(
    UPDATE_STAFF_SUCCESS,
    props<ApplicationSuccess>());

export const updateStaffErrorAction = createAction(
    UPDATE_STAFF_ERROR,
    props<ApplicationError>());

export const removeStaffAction = createAction(
    REMOVE_STAFF,
    props<Staff>());

export const removeStaffSuccessAction = createAction(
    REMOVE_STAFF_SUCCESS,
    props<ApplicationSuccess>());

export const removeStaffErrorAction = createAction(
    REMOVE_STAFF_ERROR,
    props<ApplicationError>());


export const resetPasswordStaffAction = createAction(
    RESET_PASSWORD_STAFF,
    props<{ staff: StaffDetail, resetter: PasswordResetter }>());

export const resetPasswordStaffSuccessAction = createAction(
    RESET_PASSWORD_STAFF_SUCCESS,
    props<ApplicationSuccess>());

export const resetPasswordStaffErrorAction = createAction(
    RESET_PASSWORD_STAFF_ERROR,
    props<ApplicationError>());

// business

export const activateStaffAction = createAction(
    ACTIVATE_STAFF,
    props<StaffDetail>());

export const activateStaffSuccessAction = createAction(
    ACTIVATE_STAFF_SUCCESS,
    props<ApplicationSuccess>());

export const activateStaffErrorAction = createAction(
    ACTIVATE_STAFF_ERROR,
    props<ApplicationError>());

export const deactivateStaffAction = createAction(
    DEACTIVATE_STAFF,
    props<StaffDetail>());

export const deactivateStaffSuccessAction = createAction(
    DEACTIVATE_STAFF_SUCCESS,
    props<ApplicationSuccess>());

export const deactivateStaffErrorAction = createAction(
    DEACTIVATE_STAFF_ERROR,
    props<ApplicationError>());


// navigate
export const navigateToStaffListAction = createAction(
    NAVIGATE_TO_USERS_LIST);



