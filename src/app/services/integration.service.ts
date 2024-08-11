import {HttpClient} from "@angular/common/http";
import {environment} from "@app/environments/environment";
import {Injectable} from "@angular/core";
import {Observable} from "rxjs";
import {
    JournalTransactionQueue,
    JournalTransactionQueueResult
} from "@app/shared/models/journal-transaction-queue.model";
import {
    ReceiptTransactionQueue,
    ReceiptTransactionQueueResult
} from "@app/shared/models/receipt-transaction-queue.model";

@Injectable()
export class IntegrationService {

    private ENDPOINT_API = `${environment.endpoint}/api/integration`;

    constructor(public http: HttpClient) {
    }

    findPagedJournalTransactionQueues(filter: string, limit: number, page: number): Observable<JournalTransactionQueueResult> {
        const url = `${this.ENDPOINT_API}/journal-transaction-queues?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<JournalTransactionQueueResult>(url);
    }

    findJournalTransactionQueueByUuid(uuid: string): Observable<JournalTransactionQueue> {
        const url = `${this.ENDPOINT_API}/journal-transaction-queues`;
        return this.http.get<JournalTransactionQueue>(url);
    }

    findPagedReceiptTransactionQueues(filter: string, limit: number, page: number): Observable<ReceiptTransactionQueueResult> {
        const url = `${this.ENDPOINT_API}/receipt-transaction-queues?filter=${filter}&limit=${limit}&page=${page}`;
        return this.http.get<ReceiptTransactionQueueResult>(url);
    }

    findReceiptTransactionQueueByUuid(uuid: string): Observable<ReceiptTransactionQueue> {
        const url = `${this.ENDPOINT_API}/receipt-transaction-queues`;
        return this.http.get<ReceiptTransactionQueue>(url);
    }

}

