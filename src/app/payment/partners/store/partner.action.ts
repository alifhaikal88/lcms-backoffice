import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Partner, PartnerResult} from "@app/shared/models/partner.model";
import {PartnerStatementResult} from "@app/shared/models/partner-statement.model";

export const FIND_PAGED_PARTNERS = '[Partner] Find Paged Partners';
export const FIND_PAGED_PARTNERS_SUCCESS = '[Partner] Find Paged Partners Success';
export const FIND_PAGED_PARTNERS_ERROR = '[Partner] Find Paged Partners Error';
export const LOOKUP_PARTNERS = '[Partner] Lookup Paged Partners';
export const LOOKUP_PARTNERS_SUCCESS = '[Partner] Lookup Paged Partners Success';
export const LOOKUP_PARTNERS_ERROR = '[Partner] Lookup Paged Partners Error';
export const FIND_PARTNER_BY_ID = '[Partner] Find Partner By Id ';
export const FIND_PARTNER_BY_ID_SUCCESS = '[Partner] Find Partner By Id Success';
export const FIND_PARTNER_BY_ID_ERROR = '[Partner] Find Partner By Id Error';
export const FIND_PARTNER_BY_UUID = '[Partner] Find Partner By Uuid ';
export const FIND_PARTNER_BY_UUID_SUCCESS = '[Partner] Find Partner By Uuid Success';
export const FIND_PARTNER_BY_UUID_ERROR = '[Partner] Find Partner By Uuid Error';
export const UPDATE_PARTNER = '[Partner] Update Partner';
export const UPDATE_PARTNER_SUCCESS = '[Partner] Update Partner Success';
export const UPDATE_PARTNER_ERROR = '[Partner] Update Partner Error';


export const FIND_PAGED_PARTNER_STATEMENTS = '[Partner] Find Paged Partner Statements';
export const FIND_PAGED_PARTNER_STATEMENTS_SUCCESS = '[Partner] Find Paged Partner Statements Success';
export const FIND_PAGED_PARTNER_STATEMENTS_ERROR = '[Partner] Find Paged Partner Statements Error';

// business


// navigate
export const NAVIGATE_TO_PARTNER = '[Partner] Navigate to Partner';
export const NAVIGATE_TO_PARTNERS = '[Partner] Navigate to Partner';

export const findPagedPartnersAction = createAction(
    FIND_PAGED_PARTNERS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedPartnersSuccessAction = createAction(
    FIND_PAGED_PARTNERS_SUCCESS,
    props<PartnerResult>());

export const findPagedPartnersErrorAction = createAction(
    FIND_PAGED_PARTNERS_ERROR,
    props<ApplicationError>());

export const lookupPartnersAction = createAction(
    LOOKUP_PARTNERS,
    props<{ filter: string }>());

export const lookupPartnersSuccessAction = createAction(
    LOOKUP_PARTNERS_SUCCESS,
    props<{ choices: Partner[] }>());

export const lookupPartnersErrorAction = createAction(
    LOOKUP_PARTNERS_ERROR,
    props<ApplicationError>());

export const findPartnerByIdAction = createAction(
    FIND_PARTNER_BY_ID,
    props<{ id: number }>());

export const findPartnerByIdSuccessAction = createAction(
    FIND_PARTNER_BY_ID_SUCCESS,
    props<Partner>());

export const findPartnerByIdErrorAction = createAction(
    FIND_PARTNER_BY_ID_ERROR,
    props<ApplicationError>());

export const findPartnerByUuidAction = createAction(
    FIND_PARTNER_BY_UUID,
    props<{ uuid: string }>());

export const findPartnerByUuidSuccessAction = createAction(
    FIND_PARTNER_BY_UUID_SUCCESS,
    props<Partner>());

export const findPartnerByUuidErrorAction = createAction(
    FIND_PARTNER_BY_UUID_ERROR,
    props<ApplicationError>());

export const updatePartnerAction = createAction(
    UPDATE_PARTNER,
    props<Partner>());

export const updatePartnerSuccessAction = createAction(
    UPDATE_PARTNER_SUCCESS,
    props<ApplicationSuccess>());

export const updatePartnerErrorAction = createAction(
    UPDATE_PARTNER_ERROR,
    props<ApplicationError>());


// related
export const findPagedPartnerStatementsAction = createAction(
    FIND_PAGED_PARTNER_STATEMENTS,
    props<{ partner: Partner, limit: number, page: number }>());

export const findPagedPartnerStatementsSuccessAction = createAction(
    FIND_PAGED_PARTNER_STATEMENTS_SUCCESS,
    props<PartnerStatementResult>());

export const findPagedPartnerStatementsErrorAction = createAction(
    FIND_PAGED_PARTNER_STATEMENTS_ERROR,
    props<ApplicationError>());
