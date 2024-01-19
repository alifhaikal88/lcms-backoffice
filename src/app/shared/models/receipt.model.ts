import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {Customer} from '@app/shared/models/customer.model';
import {ReceiptStatus} from '@app/shared/models/receipt-status.enum';
import {Invoice} from '@app/shared/models/invoice.model';
import {PaymentMethod} from '@app/shared/models/payment-method.enum';

export interface Receipt extends MetaObject {
    uuid: string;
    receiptNo: string;
    invoiceNo: string;
    issuedDate: Date;
    totalAmount: number;
    receiptStatus: ReceiptStatus;
    paymentMethod: PaymentMethod;
    invoice: Invoice;
    customer: Customer;
    transactionId: string;
    transactionMessage: string;
    merchantId: string;
    currencyCode: string;
    approvalCode: string;
    issuingBank: string;
    documentSerialNo: string;
}

export interface ReceiptResult {
    data: Receipt[];
    totalSize: number;
    page: number;
}

export const initReceiptsState: Receipt[] = [];

export const initReceiptState: Receipt = {
    id: null,
    uuid: null,
    receiptNo: "",
    invoiceNo: "",
    issuedDate: "",
    totalAmount: 0,
    receiptStatus: ReceiptStatus.PAID,
    paymentMethod: PaymentMethod.FPX,
    invoice: "",
    customer: "",
    transactionid: null,
    transactionMessage: "",
    merchantid: null,
    currencyCode: "",
    approvalCode: "",
    issuingBank: "",
    documentSerialNo: "",
};

export const initReceiptResultState: ReceiptResult = {
    data: [], totalSize: 0, page: 0
};


