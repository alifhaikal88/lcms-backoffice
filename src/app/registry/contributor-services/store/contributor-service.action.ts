import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ContributorService, ContributorServiceResult} from '@app/shared/models/contributor-service.model';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {ContributorServiceStatus} from "@app/shared/models/contributor-service-status.enum";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ContributorServiceServiceDeclarationReviser} from "@app/shared/models/contributor-service-service-declaration-reviser.model";
import {ContributorServiceHealthDeclarationReviser} from "@app/shared/models/contributor-service-health-declaration-reviser.model";
import {ContributorServiceAuditResult} from "@app/shared/models/contributor-service-audit.model";
import {
    ContributorServiceHealthDeclarationEditorDialog
} from "@app/registry/contributor-services/components/contributor-service-health-declaration-editor.dialog";

export const FIND_PAGED_CONTRIBUTOR_SERVICES = '[ContributorService] Find Paged Contributor Accounts';
export const FIND_PAGED_CONTRIBUTOR_SERVICES_SUCCESS = '[ContributorService] Find Paged Contributor Accounts Success';
export const FIND_PAGED_CONTRIBUTOR_SERVICES_ERROR = '[ContributorService] Find Paged Contributor Accounts Error';

export const LOOKUP_CONTRIBUTOR_SERVICES = '[ContributorService] Lookup Contributor Accounts';
export const LOOKUP_CONTRIBUTOR_SERVICES_SUCCESS = '[ContributorService] Lookup Contributor Accounts Success';
export const LOOKUP_CONTRIBUTOR_SERVICES_ERROR = '[ContributorService] Lookup Contributor Accounts Error';
export const FIND_CONTRIBUTOR_SERVICE_BY_UUID = '[ContributorService] Find Contributor Account By Code';
export const FIND_CONTRIBUTOR_SERVICE_BY_UUID_SUCCESS = '[ContributorService] Find Contributor Account By Code Success';
export const FIND_CONTRIBUTOR_SERVICE_BY_UUID_ERROR = '[ContributorService] Find Contributor Account By Code Error';

// current entries
export const FIND_CONTRIBUTOR_ACCOUNTS = '[ContributorService] Find  Contributor Accounts';
export const FIND_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[ContributorService] Find  Contributor Accounts Success';
export const FIND_CONTRIBUTOR_ACCOUNTS_ERROR = '[ContributorService] Find  Contributor Accounts Error';

// audit
export const FIND_PAGED_CONTRIBUTOR_SERVICE_AUDITS = '[ContributorService] Find Contributor Service Audit';
export const FIND_PAGED_CONTRIBUTOR_SERVICE_AUDITS_SUCCESS = '[ContributorService] Find Contributor Service Audit  Success';
export const FIND_PAGED_CONTRIBUTOR_SERVICE_AUDITS_ERROR = '[ContributorService] Find Contributor Service Audit  Error';

// ServiceDeclaration HealthDeclaration
export const REVISE_CONTRIBUTOR_SERVICE_SERVICE_DECLARATION = '[ContributorService] Revise Contributor Service ServiceDeclaration';
export const REVISE_CONTRIBUTOR_SERVICE_SERVICE_DECLARATION_SUCCESS = '[ContributorService] Revise Contributor Service ServiceDeclaration Success';
export const REVISE_CONTRIBUTOR_SERVICE_SERVICE_DECLARATION_ERROR = '[ContributorService] Revise Contributor Service ServiceDeclaration Error';
export const REVISE_CONTRIBUTOR_SERVICE_HEALTH_DECLARATION = '[ContributorService] Revise Contributor Service HealthDeclaration';
export const REVISE_CONTRIBUTOR_SERVICE_HEALTH_DECLARATION_SUCCESS = '[ContributorService] Revise Contributor Service HealthDeclaration Success';
export const REVISE_CONTRIBUTOR_SERVICE_HEALTH_DECLARATION_ERROR = '[ContributorService] Revise Contributor Service HealthDeclaration Error';


export const findPagedContributorServicesAction = createAction(
    FIND_PAGED_CONTRIBUTOR_SERVICES,
    props<{ filter: string, serviceStatus: ContributorServiceStatus, limit: number, page: number }>());

export const findPagedContributorServicesSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_SERVICES_SUCCESS,
    props<ContributorServiceResult>());

export const findPagedContributorServicesErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_SERVICES_ERROR,
    props<ApplicationError>());

export const lookupContributorServicesAction = createAction(
    LOOKUP_CONTRIBUTOR_SERVICES,
    props<{ filter: string }>());

export const lookupContributorServicesSuccessAction = createAction(
    LOOKUP_CONTRIBUTOR_SERVICES_SUCCESS,
    props<{ choices: ContributorService[] }>());

export const lookupContributorServicesErrorAction = createAction(
    LOOKUP_CONTRIBUTOR_SERVICES_ERROR,
    props<ApplicationError>());

export const findContributorServiceByUuidAction = createAction(
    FIND_CONTRIBUTOR_SERVICE_BY_UUID,
    props<{ uuid: string }>());

export const findContributorServiceByUuidSuccessAction = createAction(
    FIND_CONTRIBUTOR_SERVICE_BY_UUID_SUCCESS,
    props<ContributorService>());

export const findContributorServiceByUuidErrorAction = createAction(
    FIND_CONTRIBUTOR_SERVICE_BY_UUID_ERROR,
    props<ApplicationError>());


// contributor account
export const findContributorAccountsAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS,
    props<ContributorService>());

export const findContributorAccountsSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<{ accounts: ContributorAccount[] }>());

export const findContributorAccountsErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());

// audits

export const findPagedContributorServiceAuditsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_SERVICE_AUDITS,
    props<{ fromDate: Date, toDate: Date, service: ContributorService, limit: number, page: number }>());

export const findPagedContributorServiceAuditsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_SERVICE_AUDITS_SUCCESS,
    props<ContributorServiceAuditResult>());

export const findPagedContributorServiceAuditsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_SERVICE_AUDITS_ERROR,
    props<ApplicationError>());


// business
export const reviseContributorServiceServiceDeclarationAction = createAction(
    REVISE_CONTRIBUTOR_SERVICE_SERVICE_DECLARATION,
    props<{ service: ContributorService, reviser: ContributorServiceServiceDeclarationReviser }>());

export const reviseContributorServiceServiceDeclarationSuccessAction = createAction(
    REVISE_CONTRIBUTOR_SERVICE_SERVICE_DECLARATION_SUCCESS,
    props<ApplicationSuccess>());

export const reviseContributorServiceServiceDeclarationErrorAction = createAction(
    REVISE_CONTRIBUTOR_SERVICE_HEALTH_DECLARATION_ERROR,
    props<ApplicationError>());

export const reviseContributorServiceHealthDeclarationAction = createAction(
    REVISE_CONTRIBUTOR_SERVICE_HEALTH_DECLARATION,
    props<{ service: ContributorService, reviser: ContributorServiceHealthDeclarationReviser }>());

export const reviseContributorServiceHealthDeclarationSuccessAction = createAction(
    REVISE_CONTRIBUTOR_SERVICE_HEALTH_DECLARATION_SUCCESS,
    props<ApplicationSuccess>());

export const reviseContributorServiceHealthDeclarationErrorAction = createAction(
    REVISE_CONTRIBUTOR_SERVICE_HEALTH_DECLARATION_ERROR,
    props<ApplicationError>());
