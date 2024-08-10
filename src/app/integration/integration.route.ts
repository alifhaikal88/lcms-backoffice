import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {
    JournalTransactionQueueListPage
} from "@app/integration/journal-transaction-queues/pages/journal-transaction-queue-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'journal-transaction-queues',
            data: {breadcrumb: 'Journal Transaction Queues'},
            component: JournalTransactionQueueListPage
        }
    ])],
    exports: [RouterModule]
})
export class IntegrationRoutingModule {
}
