import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {
    JournalTransactionQueueListPage
} from "@app/integration/journal-transaction-queues/pages/journal-transaction-queue-list.page";
import {
    ReceiptTransactionQueueListPage
} from "@app/integration/receipt-transaction-queues/pages/receipt-transaction-queue-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'journal-transaction-queues',
            data: {breadcrumb: 'Journal Transaction Queues'},
            component: JournalTransactionQueueListPage
        },
        {
            path: 'receipt-transaction-queues',
            data: {breadcrumb: 'Receipt Transaction Queues'},
            component: ReceiptTransactionQueueListPage
        }
    ])],
    exports: [RouterModule]
})
export class IntegrationRoutingModule {
}
