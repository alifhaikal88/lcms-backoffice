import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Contributor, ContributorResult} from "@app/shared/models/contributor.model";
import {ContributorBeneficiary} from "@app/shared/models/contributor-beneficiary.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Contribution} from "@app/shared/models/contribution.model";
import {ContributorAudit, ContributorAuditResult} from "@app/shared/models/contributor-audit.model";
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";
import {MilitaryService} from "@app/shared/models/military-service.enum";

export const FIND_PAGED_CONTRIBUTORS = '[Contributor] Find Paged Contributors';
export const FIND_PAGED_CONTRIBUTORS_SUCCESS = '[Contributor] Find Paged Contributors Success';
export const FIND_PAGED_CONTRIBUTORS_ERROR = '[Contributor] Find Paged Contributors Error';
export const LOOKUP_CONTRIBUTORS = '[Contributor] Lookup Paged Contributors';
export const LOOKUP_CONTRIBUTORS_SUCCESS = '[Contributor] Lookup Paged Contributors Success';
export const LOOKUP_CONTRIBUTORS_ERROR = '[Contributor] Lookup Paged Contributors Error';
export const FIND_CONTRIBUTOR_BY_ID = '[Contributor] Find Contributor By Id ';
export const FIND_CONTRIBUTOR_BY_ID_SUCCESS = '[Contributor] Find Contributor By Id Success';
export const FIND_CONTRIBUTOR_BY_ID_ERROR = '[Contributor] Find Contributor By Id Error';
export const FIND_CONTRIBUTOR_BY_UUID = '[Contributor] Find Contributor By Uuid ';
export const FIND_CONTRIBUTOR_BY_UUID_SUCCESS = '[Contributor] Find Contributor By Uuid Success';
export const FIND_CONTRIBUTOR_BY_UUID_ERROR = '[Contributor] Find Contributor By Uuid Error';
export const UPDATE_CONTRIBUTOR = '[Contributor] Update Contributor';
export const UPDATE_CONTRIBUTOR_SUCCESS = '[Contributor] Update Contributor Success';
export const UPDATE_CONTRIBUTOR_ERROR = '[Contributor] Update Contributor Error';

// accounts
export const FIND_CONTRIBUTOR_ACCOUNTS = '[Contributor] Find Contributor Account';
export const FIND_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[Contributor] Find Contributor Account  Success';
export const FIND_CONTRIBUTOR_ACCOUNTS_ERROR = '[Contributor] Find Contributor Account  Error';

// services
export const FIND_CONTRIBUTOR_SERVICES = '[Contributor] Find Contributor Service';
export const FIND_CONTRIBUTOR_SERVICES_SUCCESS = '[Contributor] Find Contributor Service  Success';
export const FIND_CONTRIBUTOR_SERVICES_ERROR = '[Contributor] Find Contributor Service  Error';

// contributions
export const FIND_CONTRIBUTIONS = '[Contributor] Find Contribution';
export const FIND_CONTRIBUTIONS_SUCCESS = '[Contributor] Find Contribution  Success';
export const FIND_CONTRIBUTIONS_ERROR = '[Contributor] Find Contribution  Error';

// audits
export const FIND_PAGED_CONTRIBUTOR_AUDITS = '[Contributor] Find Contributor Audit';
export const FIND_PAGED_CONTRIBUTOR_AUDITS_SUCCESS = '[Contributor] Find Contributor Audit  Success';
export const FIND_PAGED_CONTRIBUTOR_AUDITS_ERROR = '[Contributor] Find Contributor Audit  Error';

// beneficiaries
export const FIND_CONTRIBUTOR_BENEFICIARIES = '[Contributor] Find Contributor Beneficiary';
export const FIND_CONTRIBUTOR_BENEFICIARIES_SUCCESS = '[Contributor] Find Contributor Beneficiary  Success';
export const FIND_CONTRIBUTOR_BENEFICIARIES_ERROR = '[Contributor] Find Contributor Beneficiary  Error';
export const ADD_CONTRIBUTOR_BENEFICIARY = '[Contributor] Add Contributor Beneficiary';
export const ADD_CONTRIBUTOR_BENEFICIARY_SUCCESS = '[Contributor] Add Contributor Beneficiary  Success';
export const ADD_CONTRIBUTOR_BENEFICIARY_ERROR = '[Contributor] Add Contributor Beneficiary  Error';
export const UPDATE_CONTRIBUTOR_BENEFICIARY = '[Contributor] Update Contributor Beneficiary';
export const UPDATE_CONTRIBUTOR_BENEFICIARY_SUCCESS = '[Contributor] Update Contributor Beneficiary  Success';
export const UPDATE_CONTRIBUTOR_BENEFICIARY_ERROR = '[Contributor] Update Contributor Beneficiary  Error';
export const DELETE_CONTRIBUTOR_BENEFICIARY = '[Contributor] Delete Contributor Beneficiary';
export const DELETE_CONTRIBUTOR_BENEFICIARY_SUCCESS = '[Contributor] Delete Contributor Beneficiary  Success';
export const DELETE_CONTRIBUTOR_BENEFICIARY_ERROR = '[Contributor] Delete Contributor Beneficiary  Error';


// business
export const REVISE_CONTRIBUTOR = '[Contributor] Revise Contributor';
export const REVISE_CONTRIBUTOR_SUCCESS = '[Contributor] Revise Contributor Success';
export const REVISE_CONTRIBUTOR_ERROR = '[Contributor] Revise Contributor Error';


// navigate
export const NAVIGATE_TO_CONTRIBUTOR = '[Contributor] Navigate to Contributor';
export const NAVIGATE_TO_CONTRIBUTORS = '[Contributor] Navigate to Contributor';

export const findPagedContributorsAction = createAction(
    FIND_PAGED_CONTRIBUTORS,
    props<{ filter: string, limit: number, contributorStatus: ContributorStatus, militaryService: MilitaryService, page: number }>());

export const findPagedContributorsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTORS_SUCCESS,
    props<ContributorResult>());

export const findPagedContributorsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTORS_ERROR,
    props<ApplicationError>());
export const lookupContributorsAction = createAction(
    LOOKUP_CONTRIBUTORS,
    props<{ filter: string }>());

export const lookupContributorsSuccessAction = createAction(
    LOOKUP_CONTRIBUTORS_SUCCESS,
    props<{ choices: Contributor[] }>());

export const lookupContributorsErrorAction = createAction(
    LOOKUP_CONTRIBUTORS_ERROR,
    props<ApplicationError>());

export const findContributorByIdAction = createAction(
    FIND_CONTRIBUTOR_BY_ID,
    props<{ id: number }>());

export const findContributorByIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_BY_ID_SUCCESS,
    props<Contributor>());

export const findContributorByIdErrorAction = createAction(
    FIND_CONTRIBUTOR_BY_ID_ERROR,
    props<ApplicationError>());

export const findContributorByUuidAction = createAction(
    FIND_CONTRIBUTOR_BY_UUID,
    props<{ uuid: string }>());

export const findContributorByUuidSuccessAction = createAction(
    FIND_CONTRIBUTOR_BY_UUID_SUCCESS,
    props<Contributor>());

export const findContributorByUuidErrorAction = createAction(
    FIND_CONTRIBUTOR_BY_UUID_ERROR,
    props<ApplicationError>());

export const updateContributorAction = createAction(
    UPDATE_CONTRIBUTOR,
    props<Contributor>());

export const updateContributorSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ERROR,
    props<ApplicationError>());

// accounts

export const findContributorAccountsAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS,
    props<Contributor>());

export const findContributorAccountsSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<{ accounts: ContributorAccount[] }>());

export const findContributorAccountsErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());

// services

export const findContributorServicesAction = createAction(
    FIND_CONTRIBUTOR_SERVICES,
    props<Contributor>());

export const findContributorServicesSuccessAction = createAction(
    FIND_CONTRIBUTOR_SERVICES_SUCCESS,
    props<{ services: ContributorService[] }>());

export const findContributorServicesErrorAction = createAction(
    FIND_CONTRIBUTOR_SERVICES_ERROR,
    props<ApplicationError>());

// audits

export const findPagedContributorAuditsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_AUDITS,
    props<{ fromDate: Date, toDate: Date, contributor: Contributor, limit: number, page: number }>());

export const findPagedContributorAuditsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_AUDITS_SUCCESS,
    props<ContributorAuditResult>());

export const findPagedContributorAuditsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_AUDITS_ERROR,
    props<ApplicationError>());

// contributions

export const findContributionsAction = createAction(
    FIND_CONTRIBUTIONS,
    props<Contributor>());

export const findContributionsSuccessAction = createAction(
    FIND_CONTRIBUTIONS_SUCCESS,
    props<{ contributions: Contribution[] }>());

export const findContributionsErrorAction = createAction(
    FIND_CONTRIBUTIONS_ERROR,
    props<ApplicationError>());


// beneficiaries

export const findContributorBeneficiariesAction = createAction(
    FIND_CONTRIBUTOR_BENEFICIARIES,
    props<Contributor>());

export const findContributorBeneficiariesSuccessAction = createAction(
    FIND_CONTRIBUTOR_BENEFICIARIES_SUCCESS,
    props<{ beneficiaries: ContributorBeneficiary[] }>());

export const findContributorBeneficiariesErrorAction = createAction(
    FIND_CONTRIBUTOR_BENEFICIARIES_ERROR,
    props<ApplicationError>());

export const addContributorBeneficiaryAction = createAction(
    ADD_CONTRIBUTOR_BENEFICIARY,
    props<{ contributor: Contributor, beneficiary: ContributorBeneficiary }>());

export const addContributorBeneficiarySuccessAction = createAction(
    ADD_CONTRIBUTOR_BENEFICIARY_SUCCESS,
    props<ApplicationSuccess>());

export const addContributorBeneficiaryErrorAction = createAction(
    ADD_CONTRIBUTOR_BENEFICIARY_ERROR,
    props<ApplicationError>());

export const updateContributorBeneficiaryAction = createAction(
    UPDATE_CONTRIBUTOR_BENEFICIARY,
    props<{ contributor: Contributor, beneficiary: ContributorBeneficiary }>());

export const updateContributorBeneficiarySuccessAction = createAction(
    UPDATE_CONTRIBUTOR_BENEFICIARY_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorBeneficiaryErrorAction = createAction(
    UPDATE_CONTRIBUTOR_BENEFICIARY_ERROR,
    props<ApplicationError>());

export const deleteContributorBeneficiaryAction = createAction(
    DELETE_CONTRIBUTOR_BENEFICIARY,
    props<{ contributor: Contributor, beneficiary: ContributorBeneficiary }>());

export const deleteContributorBeneficiarySuccessAction = createAction(
    DELETE_CONTRIBUTOR_BENEFICIARY_SUCCESS,
    props<ApplicationSuccess>());

export const deleteContributorBeneficiaryErrorAction = createAction(
    DELETE_CONTRIBUTOR_BENEFICIARY_ERROR,
    props<ApplicationError>());


// dummy revise
export const reviseContributorAction = createAction(
    REVISE_CONTRIBUTOR,
    props<Contributor>());

export const reviseContributorSuccessAction = createAction(
    REVISE_CONTRIBUTOR_SUCCESS,
    props<ApplicationSuccess>());

export const reviseContributorErrorAction = createAction(
    REVISE_CONTRIBUTOR_ERROR,
    props<ApplicationError>());


// navigate
export const navigateToContributorAction = createAction(
    NAVIGATE_TO_CONTRIBUTOR,
    props<{ id: number }>());

export const navigateToContributorsAction = createAction(
    NAVIGATE_TO_CONTRIBUTORS);
