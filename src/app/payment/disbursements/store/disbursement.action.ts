// begin:upload
import {createAction, props} from "@ngrx/store";
import {Disbursement, DisbursementResult} from "@app/shared/models/disbursement.model";
import {ApplicationError} from "@app/shared/models/application-error.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {DisbursementItem} from "@app/shared/models/disbursement-item.model";
import {VoucherType} from "@app/shared/models/voucher-type.enum";
import {Voucher} from "@app/shared/models/voucher.model";
import {DisbursementGenerator} from "@app/shared/models/disbursement-generator.model";
import {SequenceGenerator} from "@app/shared/models/sequence-generator.model";

export const FIND_PAGED_DISBURSEMENTS = '[Disbursement] Find Paged Disbursement';
export const FIND_PAGED_DISBURSEMENTS_SUCCESS = '[Disbursement] Find Paged Disbursement Success';
export const FIND_PAGED_DISBURSEMENTS_ERROR = '[Disbursement] Find Paged Disbursement Error';
export const FIND_DISBURSEMENT_BY_UUID = '[Disbursement] Find Channel Contribution Upload by Batch No';
export const FIND_DISBURSEMENT_BY_UUID_SUCCESS = '[Disbursement] Find Channel Contribution Upload by Batch No Success';
export const FIND_DISBURSEMENT_BY_UUID_ERROR = '[Disbursement] Find Channel Contribution Upload by Batch No Error';

// items
export const FIND_DISBURSEMENT_ITEMS = '[Disbursement] Find disbursement items';
export const FIND_DISBURSEMENT_ITEMS_SUCCESS = '[Disbursement] Find disbursement items success';
export const FIND_DISBURSEMENT_ITEMS_ERROR = '[Disbursement] Find Disbursement Item  Error';
export const ADD_DISBURSEMENT_ITEM = '[Disbursement] Add Disbursement Item';
export const ADD_DISBURSEMENT_ITEM_SUCCESS = '[Disbursement] Add Disbursement Item  Success';
export const ADD_DISBURSEMENT_ITEM_ERROR = '[Disbursement] Add Disbursement Item  Error';
export const UPDATE_DISBURSEMENT_ITEM = '[Disbursement] Update Disbursement Item';
export const UPDATE_DISBURSEMENT_ITEM_SUCCESS = '[Disbursement] Update Disbursement Item  Success';
export const UPDATE_DISBURSEMENT_ITEM_ERROR = '[Disbursement] Update Disbursement Item  Error';
export const DELETE_DISBURSEMENT_ITEM = '[Disbursement] Delete Disbursement Item';
export const DELETE_DISBURSEMENT_ITEM_SUCCESS = '[Disbursement] Delete Disbursement Item  Success';
export const DELETE_DISBURSEMENT_ITEM_ERROR = '[Disbursement] Delete Disbursement Item  Error';

// undisbursed vouchers
export const FIND_UNDISBURSED_VOUCHERS = '[Disbursement] Find undisbursed vouchers';
export const FIND_UNDISBURSED_VOUCHERS_SUCCESS = '[Disbursement] Find undisbursed vouchers success';
export const FIND_UNDISBURSED_VOUCHERS_ERROR = '[Disbursement] Find undisbursed vouchers error';

// business
export const GENERATE_DISBURSEMENT = '[Disbursement] Generate Disbursement';
export const GENERATE_DISBURSEMENT_SUCCESS = '[Disbursement] Generate disbursement success';
export const GENERATE_DISBURSEMENT_ERROR = '[Disbursement] Generate disbursement error';

export const PROCESS_DISBURSEMENT = '[Disbursement] Process Disbursement';
export const PROCESS_DISBURSEMENT_SUCCESS = '[Disbursement] Process disbursement success';
export const PROCESS_DISBURSEMENT_ERROR = '[Disbursement] Process disbursement error';

export const DOWNLOAD_EFT_TEXT_FILE = '[Disbursement] Download eft text file';
export const DOWNLOAD_EFT_TEXT_FILE_SUCCESS = '[Disbursement] Download eft text file success';
export const DOWNLOAD_EFT_TEXT_FILE_ERROR = '[Disbursement] Download eft text file success';
export const PROCESS_EFT = '[Disbursement] Process eft';
export const PROCESS_EFT_SUCCESS = '[Disbursement] Process eft success';
export const PROCESS_EFT_ERROR = '[Disbursement] Process eft success';

// sequence generator
// settings
export const FIND_SEQUENCE_GENERATORS = '[Disbursement] Find sequence generators';
export const FIND_SEQUENCE_GENERATORS_SUCCESS = '[Disbursement] Find  sequence generators success';
export const FIND_SEQUENCE_GENERATORS_ERROR = '[Voucher] Find  sequence generators error';
export const UPDATE_SEQUENCE_GENERATORS = '[Disbursement] Update sequence generators';
export const UPDATE_SEQUENCE_GENERATORS_SUCCESS = '[Disbursement] Update sequence generators success';
export const UPDATE_SEQUENCE_GENERATORS_ERROR = '[Disbursement]  Update sequence generators error';

export const findPagedDisbursementsAction = createAction(
    FIND_PAGED_DISBURSEMENTS,
    props<{
        filter: string,
        paymentMethod: PaymentMethod,
        fromDate: Date,
        toDate: Date,
        limit: number,
        page: number
    }>());

export const findPagedDisbursementsSuccessAction = createAction(
    FIND_PAGED_DISBURSEMENTS_SUCCESS,
    props<DisbursementResult>());

export const findPagedDisbursementsErrorAction = createAction(
    FIND_PAGED_DISBURSEMENTS_ERROR,
    props<ApplicationError>());

export const findDisbursementByUuidAction = createAction(
    FIND_DISBURSEMENT_BY_UUID,
    props<{ uuid: string }>());

export const findDisbursementByUuidSuccessAction = createAction(
    FIND_DISBURSEMENT_BY_UUID_SUCCESS,
    props<Disbursement>());

export const findDisbursementByUuidErrorAction = createAction(
    FIND_DISBURSEMENT_BY_UUID_ERROR,
    props<ApplicationError>());


//  item

export const findDisbursementItemsAction = createAction(
    FIND_DISBURSEMENT_ITEMS,
    props<Disbursement>());

export const findDisbursementItemsSuccessAction = createAction(
    FIND_DISBURSEMENT_ITEMS_SUCCESS,
    props<{ items: DisbursementItem[] }>());

export const findDisbursementItemsErrorAction = createAction(
    FIND_DISBURSEMENT_ITEMS_ERROR,
    props<ApplicationError>());

export const addDisbursementItemAction = createAction(
    ADD_DISBURSEMENT_ITEM,
    props<{ disbursement: Disbursement, item: DisbursementItem }>());

export const addDisbursementItemSuccessAction = createAction(
    ADD_DISBURSEMENT_ITEM_SUCCESS,
    props<ApplicationSuccess>());

export const addDisbursementItemErrorAction = createAction(
    ADD_DISBURSEMENT_ITEM_ERROR,
    props<ApplicationError>());

export const updateDisbursementItemAction = createAction(
    UPDATE_DISBURSEMENT_ITEM,
    props<{ disbursement: Disbursement, item: DisbursementItem }>());

export const updateDisbursementItemSuccessAction = createAction(
    UPDATE_DISBURSEMENT_ITEM_SUCCESS,
    props<ApplicationSuccess>());

export const updateDisbursementItemErrorAction = createAction(
    UPDATE_DISBURSEMENT_ITEM_ERROR,
    props<ApplicationError>());

export const deleteDisbursementItemAction = createAction(
    DELETE_DISBURSEMENT_ITEM,
    props<{ disbursement: Disbursement, item: DisbursementItem }>());

export const deleteDisbursementItemSuccessAction = createAction(
    DELETE_DISBURSEMENT_ITEM_SUCCESS,
    props<ApplicationSuccess>());

export const deleteDisbursementItemErrorAction = createAction(
    DELETE_DISBURSEMENT_ITEM_ERROR,
    props<ApplicationError>());


// vouchers
export const findUndisbursedVouchersAction = createAction(
    FIND_UNDISBURSED_VOUCHERS,
    props<{
        cappedAmount: number,
        voucherDate: Date,
        paymentMethod: PaymentMethod,
        voucherType: VoucherType
    }>());

export const findUndisbursedVouchersSuccessAction = createAction(
    FIND_UNDISBURSED_VOUCHERS_SUCCESS,
    props<{ vouchers: Voucher[] }>());

export const findUndisbursedVouchersErrorAction = createAction(
    FIND_UNDISBURSED_VOUCHERS_ERROR,
    props<ApplicationError>());


// business
export const generateDisbursementAction = createAction(
    GENERATE_DISBURSEMENT,
    props<DisbursementGenerator>());

export const generateDisbursementsSuccessAction = createAction(
    GENERATE_DISBURSEMENT_SUCCESS,
    props<ApplicationSuccess>());

export const generateDisbursementsErrorAction = createAction(
    GENERATE_DISBURSEMENT_ERROR,
    props<ApplicationError>());

export const processDisbursementAction = createAction(
    PROCESS_DISBURSEMENT,
    props<Disbursement>());

export const processDisbursementsSuccessAction = createAction(
    PROCESS_DISBURSEMENT_SUCCESS,
    props<ApplicationSuccess>());

export const processDisbursementsErrorAction = createAction(
    PROCESS_DISBURSEMENT_ERROR,
    props<ApplicationError>());


// sequence generators
export const findSequenceGeneratorsAction = createAction(
    FIND_SEQUENCE_GENERATORS);

export const findSequenceGeneratorsSuccessAction = createAction(
    FIND_SEQUENCE_GENERATORS_SUCCESS,
    props<{ generators: SequenceGenerator[] }>());

export const findSequenceGeneratorsErrorAction = createAction(
    FIND_SEQUENCE_GENERATORS_ERROR,
    props<ApplicationError>());

export const updateSequenceGeneratorsAction = createAction(
    UPDATE_SEQUENCE_GENERATORS,
    props<{ generators: SequenceGenerator[] }>());

export const updateSequenceGeneratorsSuccessAction = createAction(
    UPDATE_SEQUENCE_GENERATORS_SUCCESS,
    props<ApplicationSuccess>());

export const updateSequenceGeneratorsErrorAction = createAction(
    UPDATE_SEQUENCE_GENERATORS_ERROR,
    props<ApplicationError>());
