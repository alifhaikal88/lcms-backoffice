import {createAction, props} from '@ngrx/store';
import {
    ProgramWithdrawal,
    ProgramWithdrawalResult,
    ProgramWithdrawalTaskSummary,
    ProgramWithdrawalTaskSummaryResult
} from '@app/shared/models/program-withdrawal.model';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ProgramWithdrawalTaskStarter} from "@app/shared/models/program-withdrawal-task-starter.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";
import {WithdrawalEligibilityResult} from "@app/shared/models/withdrawal-eligibility-result.model";
import {ProgramWithdrawalEligibilityChecker} from "@app/shared/models/program-withdrawal-eligibility-checker.model";
import {
    HajjWithdrawal,
    HajjWithdrawalResult,
    HajjWithdrawalTaskSummary,
    HajjWithdrawalTaskSummaryResult
} from "@app/shared/models/hajj-withdrawal.model";
import {HajjWithdrawalEligibilityChecker} from "@app/shared/models/hajj-withdrawal-eligibility-checker.model";
import {HajjWithdrawalTaskStarter} from "@app/shared/models/hajj-withdrawal-task-starter.model";
import {
    HousingWithdrawal,
    HousingWithdrawalResult,
    HousingWithdrawalTaskSummary,
    HousingWithdrawalTaskSummaryResult
} from "@app/shared/models/housing-withdrawal.model";
import {HousingWithdrawalEligibilityChecker} from "@app/shared/models/housing-withdrawal-eligibility-checker.model";
import {HousingWithdrawalTaskStarter} from "@app/shared/models/housing-withdrawal-task-starter.model";
import {
    EducationWithdrawal,
    EducationWithdrawalResult,
    EducationWithdrawalTaskSummary,
    EducationWithdrawalTaskSummaryResult
} from "@app/shared/models/education-withdrawal.model";
import {EducationWithdrawalEligibilityChecker} from "@app/shared/models/education-withdrawal-eligibility-checker.model";
import {EducationWithdrawalTaskStarter} from "@app/shared/models/education-withdrawal-task-starter.model";
import {WithdrawalTracker} from "@app/shared/models/withdrawal-tracker.model";


// withdrawal tracker
export const LOOKUP_WITHDRAWAL_TRACKER_BY_WITHDRAWAL_NO = '[Withdrawal]Lookup Withdrawal Tracker';
export const LOOKUP_WITHDRAWAL_TRACKER_BY_WITHDRAWAL_NO_SUCCESS = '[Withdrawal]Lookup Withdrawal Tracker Success';
export const LOOKUP_WITHDRAWAL_TRACKER_BY_WITHDRAWAL_NO_ERROR = '[Withdrawal]Lookup Withdrawal Tracker Error';
export const LOOKUP_WITHDRAWAL_TRACKERS_BY_MILITARY_NO = '[Withdrawal]Lookup Withdrawal Trackers bY military no';
export const LOOKUP_WITHDRAWAL_TRACKERS_BY_MILITARY_NO_SUCCESS = '[Withdrawal]Lookup Withdrawal Trackers bY military idSuccess';
export const LOOKUP_WITHDRAWAL_TRACKERS_BY_MILITARY_NO_ERROR = '[Withdrawal]Lookup Withdrawal Trackers  bY military idError';
export const LOOKUP_WITHDRAWAL_TRACKERS_BY_NRIC_NO = '[Withdrawal]Lookup Withdrawal Trackers bY nric no';
export const LOOKUP_WITHDRAWAL_TRACKERS_BY_NRIC_NO_SUCCESS = '[Withdrawal]Lookup Withdrawal Trackers bY nric idSuccess';
export const LOOKUP_WITHDRAWAL_TRACKERS_BY_NRIC_NO_ERROR = '[Withdrawal]Lookup Withdrawal Trackers  bY nric idError';


// program
export const FIND_ASSIGNED_PROGRAM_WITHDRAWALS = '[Withdrawal]Find Assigned ProgramWithdrawals';
export const FIND_ASSIGNED_PROGRAM_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Assigned ProgramWithdrawals Success';
export const FIND_ASSIGNED_PROGRAM_WITHDRAWALS_ERROR = '[Withdrawal]Find Assigned ProgramWithdrawals Error';
export const FIND_POOLED_PROGRAM_WITHDRAWALS = '[Withdrawal]Find Pooled ProgramWithdrawals';
export const FIND_POOLED_PROGRAM_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Pooled ProgramWithdrawals Success';
export const FIND_POOLED_PROGRAM_WITHDRAWALS_ERROR = '[Withdrawal]Find Pooled ProgramWithdrawals Error';
export const FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID = '[Withdrawal]Find ProgramWithdrawal Task By Task Id';
export const FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[Withdrawal]Find ProgramWithdrawal Task By Task Id Success';
export const FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[Withdrawal]Find ProgramWithdrawal Task By Task Id Error';
export const CHECK_PROGRAM_WITHDRAWAL_ELIGIBILITY = '[Withdrawal] Check ProgramWithdrawal Eligibility';
export const CHECK_PROGRAM_WITHDRAWAL_ELIGIBILITY_SUCCESS = '[Withdrawal] Check ProgramWithdrawal Eligibility Success';
export const CHECK_PROGRAM_WITHDRAWAL_ELIGIBILITY_ERROR = '[Withdrawal] Check ProgramWithdrawal Eligibility Error';
export const START_PROGRAM_WITHDRAWAL_TASK = '[Withdrawal] Start ProgramWithdrawal Task';
export const START_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Start ProgramWithdrawal Task Success';
export const START_PROGRAM_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Start ProgramWithdrawal Task Error';
export const COMPLETE_PROGRAM_WITHDRAWAL_TASK = '[Withdrawal]Complete ProgramWithdrawal Task';
export const COMPLETE_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Complete ProgramWithdrawal Task Success';
export const COMPLETE_PROGRAM_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Complete ProgramWithdrawal Task Error';
export const CANCEL_PROGRAM_WITHDRAWAL_TASK = '[Withdrawal]Cancel ProgramWithdrawal Task';
export const CANCEL_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Cancel ProgramWithdrawal Task Success';
export const CANCEL_PROGRAM_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Cancel ProgramWithdrawal Task Error';
export const REMOVE_PROGRAM_WITHDRAWAL_TASK = '[Withdrawal]Remove ProgramWithdrawal Task';
export const REMOVE_PROGRAM_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Remove ProgramWithdrawal Task Success';
export const REMOVE_PROGRAM_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Remove ProgramWithdrawal Task Error';
export const FIND_PAGED_PROGRAM_WITHDRAWALS = '[Withdrawal]Find Paged ProgramWithdrawals';
export const FIND_PAGED_PROGRAM_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Paged ProgramWithdrawals Success';
export const FIND_PAGED_PROGRAM_WITHDRAWALS_ERROR = '[Withdrawal]Find Paged ProgramWithdrawals Error';
export const FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO = '[Withdrawal]Find Assigned ProgramWithdrawal By Reference No';
export const FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[Withdrawal]Find Assigned ProgramWithdrawal By Reference No Success';
export const FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[Withdrawal]Find Assigned ProgramWithdrawal By Reference No Error';
export const UPDATE_PROGRAM_WITHDRAWAL = '[Withdrawal]Update ProgramWithdrawal';
export const UPDATE_PROGRAM_WITHDRAWAL_SUCCESS = '[Withdrawal]Update ProgramWithdrawal Success';
export const UPDATE_PROGRAM_WITHDRAWAL_ERROR = '[Withdrawal]Update ProgramWithdrawal Error';
// documents
export const FIND_PROGRAM_WITHDRAWAL_DOCUMENTS = '[Withdrawal]Find  Program Withdrawal Doc';
export const FIND_PROGRAM_WITHDRAWAL_DOCUMENTS_SUCCESS = '[Withdrawal]Find Program  Withdrawal Doc By Id Success';
export const FIND_PROGRAM_WITHDRAWAL_DOCUMENTS_ERROR = '[Withdrawal]Find  Program Withdrawal Doc By Id Error';
export const PICKUP_PROGRAM_WITHDRAWAL_DOCUMENT = '[Withdrawal]Pickup  Program Withdrawal Document';
export const PICKUP_PROGRAM_WITHDRAWAL_DOCUMENT_SUCCESS = '[Withdrawal]Pickup  Program Withdrawal Document Success';
export const PICKUP_PROGRAM_WITHDRAWAL_DOCUMENT_ERROR = '[Withdrawal]Pickup  Program Withdrawal Document Error';
// document checklist
export const FIND_PROGRAM_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[Withdrawal]Find  Program Withdrawal Doc Checklist';
export const FIND_PROGRAM_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[Withdrawal]Find  Program Withdrawal Doc Checklist By Id Success';
export const FIND_PROGRAM_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[Withdrawal]Find  Program Withdrawal Doc Checklist By Id Error';


// hajj
export const FIND_ASSIGNED_HAJJ_WITHDRAWALS = '[Withdrawal]Find Assigned HajjWithdrawals';
export const FIND_ASSIGNED_HAJJ_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Assigned HajjWithdrawals Success';
export const FIND_ASSIGNED_HAJJ_WITHDRAWALS_ERROR = '[Withdrawal]Find Assigned HajjWithdrawals Error';
export const FIND_POOLED_HAJJ_WITHDRAWALS = '[Withdrawal]Find Pooled HajjWithdrawals';
export const FIND_POOLED_HAJJ_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Pooled HajjWithdrawals Success';
export const FIND_POOLED_HAJJ_WITHDRAWALS_ERROR = '[Withdrawal]Find Pooled HajjWithdrawals Error';
export const FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID = '[Withdrawal]Find HajjWithdrawal Task By Task Id';
export const FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[Withdrawal]Find HajjWithdrawal Task By Task Id Success';
export const FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[Withdrawal]Find HajjWithdrawal Task By Task Id Error';
export const CHECK_HAJJ_WITHDRAWAL_ELIGIBILITY = '[Withdrawal] Check HajjWithdrawal Eligibility';
export const CHECK_HAJJ_WITHDRAWAL_ELIGIBILITY_SUCCESS = '[Withdrawal] Check HajjWithdrawal Eligibility Success';
export const CHECK_HAJJ_WITHDRAWAL_ELIGIBILITY_ERROR = '[Withdrawal] Check HajjWithdrawal Eligibility Error';
export const START_HAJJ_WITHDRAWAL_TASK = '[Withdrawal] Start HajjWithdrawal Task';
export const START_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Start HajjWithdrawal Task Success';
export const START_HAJJ_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Start HajjWithdrawal Task Error';
export const COMPLETE_HAJJ_WITHDRAWAL_TASK = '[Withdrawal]Complete HajjWithdrawal Task';
export const COMPLETE_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Complete HajjWithdrawal Task Success';
export const COMPLETE_HAJJ_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Complete HajjWithdrawal Task Error';
export const CANCEL_HAJJ_WITHDRAWAL_TASK = '[Withdrawal]Cancel HajjWithdrawal Task';
export const CANCEL_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Cancel HajjWithdrawal Task Success';
export const CANCEL_HAJJ_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Cancel HajjWithdrawal Task Error';
export const REMOVE_HAJJ_WITHDRAWAL_TASK = '[Withdrawal]Remove HajjWithdrawal Task';
export const REMOVE_HAJJ_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Remove HajjWithdrawal Task Success';
export const REMOVE_HAJJ_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Remove HajjWithdrawal Task Error';
export const FIND_PAGED_HAJJ_WITHDRAWALS = '[Withdrawal]Find Paged HajjWithdrawals';
export const FIND_PAGED_HAJJ_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Paged HajjWithdrawals Success';
export const FIND_PAGED_HAJJ_WITHDRAWALS_ERROR = '[Withdrawal]Find Paged HajjWithdrawals Error';
export const FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO = '[Withdrawal]Find Assigned HajjWithdrawal By Reference No';
export const FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[Withdrawal]Find Assigned HajjWithdrawal By Reference No Success';
export const FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[Withdrawal]Find Assigned HajjWithdrawal By Reference No Error';
export const UPDATE_HAJJ_WITHDRAWAL = '[Withdrawal]Update HajjWithdrawal';
export const UPDATE_HAJJ_WITHDRAWAL_SUCCESS = '[Withdrawal]Update HajjWithdrawal Success';
export const UPDATE_HAJJ_WITHDRAWAL_ERROR = '[Withdrawal]Update HajjWithdrawal Error';
// documents
export const FIND_HAJJ_WITHDRAWAL_DOCUMENTS = '[Withdrawal]Find Hajj Withdrawal Doc';
export const FIND_HAJJ_WITHDRAWAL_DOCUMENTS_SUCCESS = '[Withdrawal]Find Hajj  Withdrawal Doc By Id Success';
export const FIND_HAJJ_WITHDRAWAL_DOCUMENTS_ERROR = '[Withdrawal]Find Hajj  Withdrawal Doc By Id Error';
export const PICKUP_HAJJ_WITHDRAWAL_DOCUMENT = '[Withdrawal]Pickup Hajj  Withdrawal Document';
export const PICKUP_HAJJ_WITHDRAWAL_DOCUMENT_SUCCESS = '[Withdrawal]Pickup Hajj  Withdrawal Document Success';
export const PICKUP_HAJJ_WITHDRAWAL_DOCUMENT_ERROR = '[Withdrawal]Pickup Hajj  Withdrawal Document Error';
// document checklist
export const FIND_HAJJ_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[Withdrawal]Find Hajj  Withdrawal Doc Checklist';
export const FIND_HAJJ_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[Withdrawal]Find Hajj  Withdrawal Doc Checklist By Id Success';
export const FIND_HAJJ_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[Withdrawal]Find Hajj  Withdrawal Doc Checklist By Id Error';


// housing
export const FIND_ASSIGNED_HOUSING_WITHDRAWALS = '[Withdrawal]Find Assigned HousingWithdrawals';
export const FIND_ASSIGNED_HOUSING_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Assigned HousingWithdrawals Success';
export const FIND_ASSIGNED_HOUSING_WITHDRAWALS_ERROR = '[Withdrawal]Find Assigned HousingWithdrawals Error';
export const FIND_POOLED_HOUSING_WITHDRAWALS = '[Withdrawal]Find Pooled HousingWithdrawals';
export const FIND_POOLED_HOUSING_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Pooled HousingWithdrawals Success';
export const FIND_POOLED_HOUSING_WITHDRAWALS_ERROR = '[Withdrawal]Find Pooled HousingWithdrawals Error';
export const FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID = '[Withdrawal]Find HousingWithdrawal Task By Task Id';
export const FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[Withdrawal]Find HousingWithdrawal Task By Task Id Success';
export const FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[Withdrawal]Find HousingWithdrawal Task By Task Id Error';
export const CHECK_HOUSING_WITHDRAWAL_ELIGIBILITY = '[Withdrawal] Check HousingWithdrawal Eligibility';
export const CHECK_HOUSING_WITHDRAWAL_ELIGIBILITY_SUCCESS = '[Withdrawal] Check HousingWithdrawal Eligibility Success';
export const CHECK_HOUSING_WITHDRAWAL_ELIGIBILITY_ERROR = '[Withdrawal] Check HousingWithdrawal Eligibility Error';
export const START_HOUSING_WITHDRAWAL_TASK = '[Withdrawal] Start HousingWithdrawal Task';
export const START_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Start HousingWithdrawal Task Success';
export const START_HOUSING_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Start HousingWithdrawal Task Error';
export const COMPLETE_HOUSING_WITHDRAWAL_TASK = '[Withdrawal]Complete HousingWithdrawal Task';
export const COMPLETE_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Complete HousingWithdrawal Task Success';
export const COMPLETE_HOUSING_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Complete HousingWithdrawal Task Error';
export const CANCEL_HOUSING_WITHDRAWAL_TASK = '[Withdrawal]Cancel HousingWithdrawal Task';
export const CANCEL_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Cancel HousingWithdrawal Task Success';
export const CANCEL_HOUSING_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Cancel HousingWithdrawal Task Error';
export const REMOVE_HOUSING_WITHDRAWAL_TASK = '[Withdrawal]Remove HousingWithdrawal Task';
export const REMOVE_HOUSING_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Remove HousingWithdrawal Task Success';
export const REMOVE_HOUSING_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Remove HousingWithdrawal Task Error';
export const FIND_PAGED_HOUSING_WITHDRAWALS = '[Withdrawal]Find Paged HousingWithdrawals';
export const FIND_PAGED_HOUSING_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Paged HousingWithdrawals Success';
export const FIND_PAGED_HOUSING_WITHDRAWALS_ERROR = '[Withdrawal]Find Paged HousingWithdrawals Error';
export const FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO = '[Withdrawal]Find Assigned HousingWithdrawal By Reference No';
export const FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[Withdrawal]Find Assigned HousingWithdrawal By Reference No Success';
export const FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[Withdrawal]Find Assigned HousingWithdrawal By Reference No Error';
export const UPDATE_HOUSING_WITHDRAWAL = '[Withdrawal]Update HousingWithdrawal';
export const UPDATE_HOUSING_WITHDRAWAL_SUCCESS = '[Withdrawal]Update HousingWithdrawal Success';
export const UPDATE_HOUSING_WITHDRAWAL_ERROR = '[Withdrawal]Update HousingWithdrawal Error';
// documents
export const FIND_HOUSING_WITHDRAWAL_DOCUMENTS = '[Withdrawal]Find Housing Withdrawal Doc';
export const FIND_HOUSING_WITHDRAWAL_DOCUMENTS_SUCCESS = '[Withdrawal]Find Housing  Withdrawal Doc By Id Success';
export const FIND_HOUSING_WITHDRAWAL_DOCUMENTS_ERROR = '[Withdrawal]Find Housing  Withdrawal Doc By Id Error';
export const PICKUP_HOUSING_WITHDRAWAL_DOCUMENT = '[Withdrawal]Pickup Housing  Withdrawal Document';
export const PICKUP_HOUSING_WITHDRAWAL_DOCUMENT_SUCCESS = '[Withdrawal]Pickup Housing  Withdrawal Document Success';
export const PICKUP_HOUSING_WITHDRAWAL_DOCUMENT_ERROR = '[Withdrawal]Pickup Housing  Withdrawal Document Error';
// document checklist
export const FIND_HOUSING_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[Withdrawal]Find Housing  Withdrawal Doc Checklist';
export const FIND_HOUSING_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[Withdrawal]Find Housing  Withdrawal Doc Checklist By Id Success';
export const FIND_HOUSING_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[Withdrawal]Find Housing  Withdrawal Doc Checklist By Id Error';


// education
export const FIND_ASSIGNED_EDUCATION_WITHDRAWALS = '[Withdrawal]Find Assigned EducationWithdrawals';
export const FIND_ASSIGNED_EDUCATION_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Assigned EducationWithdrawals Success';
export const FIND_ASSIGNED_EDUCATION_WITHDRAWALS_ERROR = '[Withdrawal]Find Assigned EducationWithdrawals Error';
export const FIND_POOLED_EDUCATION_WITHDRAWALS = '[Withdrawal]Find Pooled EducationWithdrawals';
export const FIND_POOLED_EDUCATION_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Pooled EducationWithdrawals Success';
export const FIND_POOLED_EDUCATION_WITHDRAWALS_ERROR = '[Withdrawal]Find Pooled EducationWithdrawals Error';
export const FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID = '[Withdrawal]Find EducationWithdrawal Task By Task Id';
export const FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS = '[Withdrawal]Find EducationWithdrawal Task By Task Id Success';
export const FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_ERROR = '[Withdrawal]Find EducationWithdrawal Task By Task Id Error';
export const CHECK_EDUCATION_WITHDRAWAL_ELIGIBILITY = '[Withdrawal] Check EducationWithdrawal Eligibility';
export const CHECK_EDUCATION_WITHDRAWAL_ELIGIBILITY_SUCCESS = '[Withdrawal] Check EducationWithdrawal Eligibility Success';
export const CHECK_EDUCATION_WITHDRAWAL_ELIGIBILITY_ERROR = '[Withdrawal] Check EducationWithdrawal Eligibility Error';
export const START_EDUCATION_WITHDRAWAL_TASK = '[Withdrawal] Start EducationWithdrawal Task';
export const START_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Start EducationWithdrawal Task Success';
export const START_EDUCATION_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Start EducationWithdrawal Task Error';
export const COMPLETE_EDUCATION_WITHDRAWAL_TASK = '[Withdrawal]Complete EducationWithdrawal Task';
export const COMPLETE_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Complete EducationWithdrawal Task Success';
export const COMPLETE_EDUCATION_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Complete EducationWithdrawal Task Error';
export const CANCEL_EDUCATION_WITHDRAWAL_TASK = '[Withdrawal]Cancel EducationWithdrawal Task';
export const CANCEL_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Cancel EducationWithdrawal Task Success';
export const CANCEL_EDUCATION_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Cancel EducationWithdrawal Task Error';
export const REMOVE_EDUCATION_WITHDRAWAL_TASK = '[Withdrawal]Remove EducationWithdrawal Task';
export const REMOVE_EDUCATION_WITHDRAWAL_TASK_SUCCESS = '[Withdrawal]Remove EducationWithdrawal Task Success';
export const REMOVE_EDUCATION_WITHDRAWAL_TASK_ERROR = '[Withdrawal]Remove EducationWithdrawal Task Error';
export const FIND_PAGED_EDUCATION_WITHDRAWALS = '[Withdrawal]Find Paged EducationWithdrawals';
export const FIND_PAGED_EDUCATION_WITHDRAWALS_SUCCESS = '[Withdrawal]Find Paged EducationWithdrawals Success';
export const FIND_PAGED_EDUCATION_WITHDRAWALS_ERROR = '[Withdrawal]Find Paged EducationWithdrawals Error';
export const FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO = '[Withdrawal]Find Assigned EducationWithdrawal By Reference No';
export const FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS = '[Withdrawal]Find Assigned EducationWithdrawal By Reference No Success';
export const FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_ERROR = '[Withdrawal]Find Assigned EducationWithdrawal By Reference No Error';
export const UPDATE_EDUCATION_WITHDRAWAL = '[Withdrawal]Update EducationWithdrawal';
export const UPDATE_EDUCATION_WITHDRAWAL_SUCCESS = '[Withdrawal]Update EducationWithdrawal Success';
export const UPDATE_EDUCATION_WITHDRAWAL_ERROR = '[Withdrawal]Update EducationWithdrawal Error';
// documents
export const FIND_EDUCATION_WITHDRAWAL_DOCUMENTS = '[Withdrawal]Find Education Withdrawal Doc';
export const FIND_EDUCATION_WITHDRAWAL_DOCUMENTS_SUCCESS = '[Withdrawal]Find Education  Withdrawal Doc By Id Success';
export const FIND_EDUCATION_WITHDRAWAL_DOCUMENTS_ERROR = '[Withdrawal]Find Education  Withdrawal Doc By Id Error';
export const PICKUP_EDUCATION_WITHDRAWAL_DOCUMENT = '[Withdrawal]Pickup Education  Withdrawal Document';
export const PICKUP_EDUCATION_WITHDRAWAL_DOCUMENT_SUCCESS = '[Withdrawal]Pickup Education  Withdrawal Document Success';
export const PICKUP_EDUCATION_WITHDRAWAL_DOCUMENT_ERROR = '[Withdrawal]Pickup  Education Withdrawal Document Error';
// document checklist
export const FIND_EDUCATION_WITHDRAWAL_DOCUMENT_CHECKLISTS = '[Withdrawal]Find Education  Withdrawal Doc Checklist';
export const FIND_EDUCATION_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS = '[Withdrawal]Find Education  Withdrawal Doc Checklist By Id Success';
export const FIND_EDUCATION_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR = '[Withdrawal]Find Education  Withdrawal Doc Checklist By Id Error';


//
export const lookupWithdrawalTrackerByWithdrawalNoAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKER_BY_WITHDRAWAL_NO,
    props<{ withdrawalNo: string }>());


export const lookupWithdrawalTrackerByWithdrawalNoSuccessAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKER_BY_WITHDRAWAL_NO_SUCCESS,
    props<WithdrawalTracker>());

export const lookupWithdrawalTrackerByWithdrawalNoErrorAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKER_BY_WITHDRAWAL_NO_ERROR,
    props<ApplicationError>());

export const lookupWithdrawalTrackersByMilitaryNoAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKERS_BY_MILITARY_NO,
    props<{ militaryNo: string }>());


export const lookupWithdrawalTrackersByMilitaryNoSuccessAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKERS_BY_MILITARY_NO_SUCCESS,
    props<{ trackers: WithdrawalTracker[] }>());

export const lookupWithdrawalTrackersByMilitaryNoErrorAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKERS_BY_MILITARY_NO_ERROR,
    props<ApplicationError>());

export const lookupWithdrawalTrackersByNricNoAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKERS_BY_NRIC_NO,
    props<{ nricNo: string }>());


export const lookupWithdrawalTrackersByNricNoSuccessAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKERS_BY_NRIC_NO_SUCCESS,
    props<{ trackers: WithdrawalTracker[] }>());

export const lookupWithdrawalTrackersByNricNoErrorAction = createAction(
    LOOKUP_WITHDRAWAL_TRACKERS_BY_NRIC_NO_ERROR,
    props<ApplicationError>());


// program
export const findProgramWithdrawalByReferenceNoAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findProgramWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<ProgramWithdrawal>());

export const findProgramWithdrawalByReferenceNoErrorAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedProgramWithdrawalsAction = createAction(
    FIND_ASSIGNED_PROGRAM_WITHDRAWALS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedProgramWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalTaskSummaryResult>());

export const findAssignedProgramWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledProgramWithdrawalsAction = createAction(
    FIND_POOLED_PROGRAM_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledProgramWithdrawalsSuccessAction = createAction(
    FIND_POOLED_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalTaskSummaryResult>());

export const findPooledProgramWithdrawalsErrorAction = createAction(
    FIND_POOLED_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPagedProgramWithdrawalsAction = createAction(
    FIND_PAGED_PROGRAM_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedProgramWithdrawalsSuccessAction = createAction(
    FIND_PAGED_PROGRAM_WITHDRAWALS_SUCCESS,
    props<ProgramWithdrawalResult>());

export const findPagedProgramWithdrawalsErrorAction = createAction(
    FIND_PAGED_PROGRAM_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findProgramWithdrawalTaskByTaskIdAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findProgramWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<ProgramWithdrawalTaskSummary>());

export const findProgramWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const completeProgramWithdrawalTaskAction = createAction(
    COMPLETE_PROGRAM_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeProgramWithdrawalTaskSuccessAction = createAction(
    COMPLETE_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeProgramWithdrawalTaskErrorAction = createAction(
    COMPLETE_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const cancelProgramWithdrawalTaskAction = createAction(
    CANCEL_PROGRAM_WITHDRAWAL_TASK,
    props<ProgramWithdrawalTaskSummary>());

export const cancelProgramWithdrawalTaskSuccessAction = createAction(
    CANCEL_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelProgramWithdrawalTaskErrorAction = createAction(
    CANCEL_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const checkProgramWithdrawalEligibilityAction = createAction(
    CHECK_PROGRAM_WITHDRAWAL_ELIGIBILITY,
    props<ProgramWithdrawalEligibilityChecker>());

export const checkProgramWithdrawalEligibilitySuccessAction = createAction(
    CHECK_PROGRAM_WITHDRAWAL_ELIGIBILITY_SUCCESS,
    props<WithdrawalEligibilityResult>());

export const checkProgramWithdrawalEligibilityErrorAction = createAction(
    CHECK_PROGRAM_WITHDRAWAL_ELIGIBILITY_ERROR,
    props<ApplicationError>());

export const startProgramWithdrawalTaskAction = createAction(
    START_PROGRAM_WITHDRAWAL_TASK,
    props<ProgramWithdrawalTaskStarter>());

export const startProgramWithdrawalTaskSuccessAction = createAction(
    START_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startProgramWithdrawalTaskErrorAction = createAction(
    START_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateProgramWithdrawalAction = createAction(
    UPDATE_PROGRAM_WITHDRAWAL,
    props<ProgramWithdrawal>());

export const updateProgramWithdrawalSuccessAction = createAction(
    UPDATE_PROGRAM_WITHDRAWAL_SUCCESS,
    props<ProgramWithdrawal>());

export const updateProgramWithdrawalErrorAction = createAction(
    UPDATE_PROGRAM_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeProgramWithdrawalTaskAction = createAction(
    REMOVE_PROGRAM_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeProgramWithdrawalTaskSuccessAction = createAction(
    REMOVE_PROGRAM_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeProgramWithdrawalTaskErrorAction = createAction(
    REMOVE_PROGRAM_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

//  document
export const findProgramWithdrawalDocumentsAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_DOCUMENTS,
    props<ProgramWithdrawal>());

export const findProgramWithdrawalDocumentsSuccessAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findProgramWithdrawalDocumentsErrorAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupProgramWithdrawalDocumentAction = createAction(
    PICKUP_PROGRAM_WITHDRAWAL_DOCUMENT,
    props<ProgramWithdrawal>());

export const pickupProgramWithdrawalDocumentSuccessAction = createAction(
    PICKUP_PROGRAM_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupProgramWithdrawalDocumentErrorAction = createAction(
    PICKUP_PROGRAM_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());

// document checklist
export const findProgramWithdrawalDocumentChecklistsAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<ProgramWithdrawal>());

export const findProgramWithdrawalDocumentChecklistsSuccessAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS,
    props<{ checklists: WithdrawalDocumentChecklist[] }>());

export const findProgramWithdrawalDocumentChecklistsErrorAction = createAction(
    FIND_PROGRAM_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR,
    props<ApplicationError>());

// hajj
export const findHajjWithdrawalByReferenceNoAction = createAction(
    FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findHajjWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<HajjWithdrawal>());

export const findHajjWithdrawalByReferenceNoErrorAction = createAction(
    FIND_HAJJ_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedHajjWithdrawalsAction = createAction(
    FIND_ASSIGNED_HAJJ_WITHDRAWALS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedHajjWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalTaskSummaryResult>());

export const findAssignedHajjWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledHajjWithdrawalsAction = createAction(
    FIND_POOLED_HAJJ_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledHajjWithdrawalsSuccessAction = createAction(
    FIND_POOLED_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalTaskSummaryResult>());

export const findPooledHajjWithdrawalsErrorAction = createAction(
    FIND_POOLED_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPagedHajjWithdrawalsAction = createAction(
    FIND_PAGED_HAJJ_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedHajjWithdrawalsSuccessAction = createAction(
    FIND_PAGED_HAJJ_WITHDRAWALS_SUCCESS,
    props<HajjWithdrawalResult>());

export const findPagedHajjWithdrawalsErrorAction = createAction(
    FIND_PAGED_HAJJ_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findHajjWithdrawalTaskByTaskIdAction = createAction(
    FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findHajjWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<HajjWithdrawalTaskSummary>());

export const findHajjWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_HAJJ_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const completeHajjWithdrawalTaskAction = createAction(
    COMPLETE_HAJJ_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeHajjWithdrawalTaskSuccessAction = createAction(
    COMPLETE_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeHajjWithdrawalTaskErrorAction = createAction(
    COMPLETE_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const cancelHajjWithdrawalTaskAction = createAction(
    CANCEL_HAJJ_WITHDRAWAL_TASK,
    props<HajjWithdrawalTaskSummary>());

export const cancelHajjWithdrawalTaskSuccessAction = createAction(
    CANCEL_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelHajjWithdrawalTaskErrorAction = createAction(
    CANCEL_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const checkHajjWithdrawalEligibilityAction = createAction(
    CHECK_HAJJ_WITHDRAWAL_ELIGIBILITY,
    props<HajjWithdrawalEligibilityChecker
    >());

export const checkHajjWithdrawalEligibilitySuccessAction = createAction(
    CHECK_HAJJ_WITHDRAWAL_ELIGIBILITY_SUCCESS,
    props<WithdrawalEligibilityResult>());

export const checkHajjWithdrawalEligibilityErrorAction = createAction(
    CHECK_HAJJ_WITHDRAWAL_ELIGIBILITY_ERROR,
    props<ApplicationError>());

export const startHajjWithdrawalTaskAction = createAction(
    START_HAJJ_WITHDRAWAL_TASK,
    props<HajjWithdrawalTaskStarter>());

export const startHajjWithdrawalTaskSuccessAction = createAction(
    START_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startHajjWithdrawalTaskErrorAction = createAction(
    START_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateHajjWithdrawalAction = createAction(
    UPDATE_HAJJ_WITHDRAWAL,
    props<HajjWithdrawal>());

export const updateHajjWithdrawalSuccessAction = createAction(
    UPDATE_HAJJ_WITHDRAWAL_SUCCESS,
    props<HajjWithdrawal>());

export const updateHajjWithdrawalErrorAction = createAction(
    UPDATE_HAJJ_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeHajjWithdrawalTaskAction = createAction(
    REMOVE_HAJJ_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeHajjWithdrawalTaskSuccessAction = createAction(
    REMOVE_HAJJ_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeHajjWithdrawalTaskErrorAction = createAction(
    REMOVE_HAJJ_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

//  document
export const findHajjWithdrawalDocumentsAction = createAction(
    FIND_HAJJ_WITHDRAWAL_DOCUMENTS,
    props<HajjWithdrawal>());

export const findHajjWithdrawalDocumentsSuccessAction = createAction(
    FIND_HAJJ_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findHajjWithdrawalDocumentsErrorAction = createAction(
    FIND_HAJJ_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupHajjWithdrawalDocumentAction = createAction(
    PICKUP_HAJJ_WITHDRAWAL_DOCUMENT,
    props<HajjWithdrawal>());

export const pickupHajjWithdrawalDocumentSuccessAction = createAction(
    PICKUP_HAJJ_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupHajjWithdrawalDocumentErrorAction = createAction(
    PICKUP_HAJJ_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());

// document checklist
export const findHajjWithdrawalDocumentChecklistsAction = createAction(
    FIND_HAJJ_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<HajjWithdrawal>());

export const findHajjWithdrawalDocumentChecklistsSuccessAction = createAction(
    FIND_HAJJ_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS,
    props<{ checklists: WithdrawalDocumentChecklist[] }>());

export const findHajjWithdrawalDocumentChecklistsErrorAction = createAction(
    FIND_HAJJ_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR,
    props<ApplicationError>());


// housing
export const findHousingWithdrawalByReferenceNoAction = createAction(
    FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findHousingWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<HousingWithdrawal>());

export const findHousingWithdrawalByReferenceNoErrorAction = createAction(
    FIND_HOUSING_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedHousingWithdrawalsAction = createAction(
    FIND_ASSIGNED_HOUSING_WITHDRAWALS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedHousingWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalTaskSummaryResult>());

export const findAssignedHousingWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledHousingWithdrawalsAction = createAction(
    FIND_POOLED_HOUSING_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledHousingWithdrawalsSuccessAction = createAction(
    FIND_POOLED_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalTaskSummaryResult>());

export const findPooledHousingWithdrawalsErrorAction = createAction(
    FIND_POOLED_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPagedHousingWithdrawalsAction = createAction(
    FIND_PAGED_HOUSING_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedHousingWithdrawalsSuccessAction = createAction(
    FIND_PAGED_HOUSING_WITHDRAWALS_SUCCESS,
    props<HousingWithdrawalResult>());

export const findPagedHousingWithdrawalsErrorAction = createAction(
    FIND_PAGED_HOUSING_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findHousingWithdrawalTaskByTaskIdAction = createAction(
    FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findHousingWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<HousingWithdrawalTaskSummary>());

export const findHousingWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_HOUSING_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const completeHousingWithdrawalTaskAction = createAction(
    COMPLETE_HOUSING_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeHousingWithdrawalTaskSuccessAction = createAction(
    COMPLETE_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeHousingWithdrawalTaskErrorAction = createAction(
    COMPLETE_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const cancelHousingWithdrawalTaskAction = createAction(
    CANCEL_HOUSING_WITHDRAWAL_TASK,
    props<HousingWithdrawalTaskSummary>());

export const cancelHousingWithdrawalTaskSuccessAction = createAction(
    CANCEL_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelHousingWithdrawalTaskErrorAction = createAction(
    CANCEL_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const checkHousingWithdrawalEligibilityAction = createAction(
    CHECK_HOUSING_WITHDRAWAL_ELIGIBILITY,
    props<HousingWithdrawalEligibilityChecker
    >());

export const checkHousingWithdrawalEligibilitySuccessAction = createAction(
    CHECK_HOUSING_WITHDRAWAL_ELIGIBILITY_SUCCESS,
    props<WithdrawalEligibilityResult>());

export const checkHousingWithdrawalEligibilityErrorAction = createAction(
    CHECK_HOUSING_WITHDRAWAL_ELIGIBILITY_ERROR,
    props<ApplicationError>());

export const startHousingWithdrawalTaskAction = createAction(
    START_HOUSING_WITHDRAWAL_TASK,
    props<HousingWithdrawalTaskStarter>());

export const startHousingWithdrawalTaskSuccessAction = createAction(
    START_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startHousingWithdrawalTaskErrorAction = createAction(
    START_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateHousingWithdrawalAction = createAction(
    UPDATE_HOUSING_WITHDRAWAL,
    props<HousingWithdrawal>());

export const updateHousingWithdrawalSuccessAction = createAction(
    UPDATE_HOUSING_WITHDRAWAL_SUCCESS,
    props<HousingWithdrawal>());

export const updateHousingWithdrawalErrorAction = createAction(
    UPDATE_HOUSING_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeHousingWithdrawalTaskAction = createAction(
    REMOVE_HOUSING_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeHousingWithdrawalTaskSuccessAction = createAction(
    REMOVE_HOUSING_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeHousingWithdrawalTaskErrorAction = createAction(
    REMOVE_HOUSING_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

//  document
export const findHousingWithdrawalDocumentsAction = createAction(
    FIND_HOUSING_WITHDRAWAL_DOCUMENTS,
    props<HousingWithdrawal>());

export const findHousingWithdrawalDocumentsSuccessAction = createAction(
    FIND_HOUSING_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findHousingWithdrawalDocumentsErrorAction = createAction(
    FIND_HOUSING_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupHousingWithdrawalDocumentAction = createAction(
    PICKUP_HOUSING_WITHDRAWAL_DOCUMENT,
    props<HousingWithdrawal>());

export const pickupHousingWithdrawalDocumentSuccessAction = createAction(
    PICKUP_HOUSING_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupHousingWithdrawalDocumentErrorAction = createAction(
    PICKUP_HOUSING_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());

// document checklist
export const findHousingWithdrawalDocumentChecklistsAction = createAction(
    FIND_HOUSING_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<HousingWithdrawal>());

export const findHousingWithdrawalDocumentChecklistsSuccessAction = createAction(
    FIND_HOUSING_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS,
    props<{ checklists: WithdrawalDocumentChecklist[] }>());

export const findHousingWithdrawalDocumentChecklistsErrorAction = createAction(
    FIND_HOUSING_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR,
    props<ApplicationError>());


// education
export const findEducationWithdrawalByReferenceNoAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO,
    props<{ referenceNo: string }>());


export const findEducationWithdrawalByReferenceNoSuccessAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_SUCCESS,
    props<EducationWithdrawal>());

export const findEducationWithdrawalByReferenceNoErrorAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_BY_REFERENCE_NO_ERROR,
    props<ApplicationError>());

export const findAssignedEducationWithdrawalsAction = createAction(
    FIND_ASSIGNED_EDUCATION_WITHDRAWALS,
    props<{ filter?: string, limit: number, page: number }>());

export const findAssignedEducationWithdrawalsSuccessAction = createAction(
    FIND_ASSIGNED_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalTaskSummaryResult>());

export const findAssignedEducationWithdrawalsErrorAction = createAction(
    FIND_ASSIGNED_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPooledEducationWithdrawalsAction = createAction(
    FIND_POOLED_EDUCATION_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPooledEducationWithdrawalsSuccessAction = createAction(
    FIND_POOLED_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalTaskSummaryResult>());

export const findPooledEducationWithdrawalsErrorAction = createAction(
    FIND_POOLED_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findPagedEducationWithdrawalsAction = createAction(
    FIND_PAGED_EDUCATION_WITHDRAWALS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedEducationWithdrawalsSuccessAction = createAction(
    FIND_PAGED_EDUCATION_WITHDRAWALS_SUCCESS,
    props<EducationWithdrawalResult>());

export const findPagedEducationWithdrawalsErrorAction = createAction(
    FIND_PAGED_EDUCATION_WITHDRAWALS_ERROR,
    props<ApplicationError>());

export const findEducationWithdrawalTaskByTaskIdAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID,
    props<{ taskId: string }>());

export const findEducationWithdrawalTaskByTaskIdSuccessAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_SUCCESS,
    props<EducationWithdrawalTaskSummary>());

export const findEducationWithdrawalTaskByTaskIdErrorAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_TASK_BY_TASK_ID_ERROR,
    props<ApplicationError>());

export const completeEducationWithdrawalTaskAction = createAction(
    COMPLETE_EDUCATION_WITHDRAWAL_TASK,
    props<{ taskId: string }>());

export const completeEducationWithdrawalTaskSuccessAction = createAction(
    COMPLETE_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const completeEducationWithdrawalTaskErrorAction = createAction(
    COMPLETE_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const cancelEducationWithdrawalTaskAction = createAction(
    CANCEL_EDUCATION_WITHDRAWAL_TASK,
    props<EducationWithdrawalTaskSummary>());

export const cancelEducationWithdrawalTaskSuccessAction = createAction(
    CANCEL_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const cancelEducationWithdrawalTaskErrorAction = createAction(
    CANCEL_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const checkEducationWithdrawalEligibilityAction = createAction(
    CHECK_EDUCATION_WITHDRAWAL_ELIGIBILITY,
    props<EducationWithdrawalEligibilityChecker
    >());

export const checkEducationWithdrawalEligibilitySuccessAction = createAction(
    CHECK_EDUCATION_WITHDRAWAL_ELIGIBILITY_SUCCESS,
    props<WithdrawalEligibilityResult>());

export const checkEducationWithdrawalEligibilityErrorAction = createAction(
    CHECK_EDUCATION_WITHDRAWAL_ELIGIBILITY_ERROR,
    props<ApplicationError>());

export const startEducationWithdrawalTaskAction = createAction(
    START_EDUCATION_WITHDRAWAL_TASK,
    props<EducationWithdrawalTaskStarter>());

export const startEducationWithdrawalTaskSuccessAction = createAction(
    START_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const startEducationWithdrawalTaskErrorAction = createAction(
    START_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

export const updateEducationWithdrawalAction = createAction(
    UPDATE_EDUCATION_WITHDRAWAL,
    props<EducationWithdrawal>());

export const updateEducationWithdrawalSuccessAction = createAction(
    UPDATE_EDUCATION_WITHDRAWAL_SUCCESS,
    props<EducationWithdrawal>());

export const updateEducationWithdrawalErrorAction = createAction(
    UPDATE_EDUCATION_WITHDRAWAL_ERROR,
    props<ApplicationError>());

export const removeEducationWithdrawalTaskAction = createAction(
    REMOVE_EDUCATION_WITHDRAWAL_TASK,
    props<{ taskId: string, body: TaskRemover }>());

export const removeEducationWithdrawalTaskSuccessAction = createAction(
    REMOVE_EDUCATION_WITHDRAWAL_TASK_SUCCESS,
    props<ApplicationSuccess>());

export const removeEducationWithdrawalTaskErrorAction = createAction(
    REMOVE_EDUCATION_WITHDRAWAL_TASK_ERROR,
    props<ApplicationError>());

//  document
export const findEducationWithdrawalDocumentsAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_DOCUMENTS,
    props<EducationWithdrawal>());

export const findEducationWithdrawalDocumentsSuccessAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_DOCUMENTS_SUCCESS,
    props<{ documents: WithdrawalDocument[] }>());

export const findEducationWithdrawalDocumentsErrorAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_DOCUMENTS_ERROR,
    props<ApplicationError>());

export const pickupEducationWithdrawalDocumentAction = createAction(
    PICKUP_EDUCATION_WITHDRAWAL_DOCUMENT,
    props<EducationWithdrawal>());

export const pickupEducationWithdrawalDocumentSuccessAction = createAction(
    PICKUP_EDUCATION_WITHDRAWAL_DOCUMENT_SUCCESS,
    props<ApplicationSuccess>());

export const pickupEducationWithdrawalDocumentErrorAction = createAction(
    PICKUP_EDUCATION_WITHDRAWAL_DOCUMENT_ERROR,
    props<ApplicationError>());

// document checklist
export const findEducationWithdrawalDocumentChecklistsAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_DOCUMENT_CHECKLISTS,
    props<EducationWithdrawal>());

export const findEducationWithdrawalDocumentChecklistsSuccessAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_DOCUMENT_CHECKLISTS_SUCCESS,
    props<{ checklists: WithdrawalDocumentChecklist[] }>());

export const findEducationWithdrawalDocumentChecklistsErrorAction = createAction(
    FIND_EDUCATION_WITHDRAWAL_DOCUMENT_CHECKLISTS_ERROR,
    props<ApplicationError>());
