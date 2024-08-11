import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/integration/integration.state';
import {RegistryModule} from "@app/registry/registry.module";
import {
    JournalTransactionQueueEffects
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.effect";
import {
    JournalTransactionQueueListPage
} from "@app/integration/journal-transaction-queues/pages/journal-transaction-queue-list.page";
import {
    JournalTransactionQueueEditorDialog
} from "@app/integration/journal-transaction-queues/components/journal-transaction-queue-editor.dialog";
import {IntegrationService} from "@app/services/integration.service";
import {IdentityModule} from "@app/identity/identity.module";
import {IntegrationRoutingModule} from "@app/integration/integration.route";
import {
    ReceiptTransactionQueueEditorDialog
} from "@app/integration/receipt-transaction-queues/components/receipt-transaction-queue-editor.dialog";
import {
    ReceiptTransactionQueueListPage
} from "@app/integration/receipt-transaction-queues/pages/receipt-transaction-queue-list.page";
import {
    ReceiptTransactionQueueEffects
} from "@app/integration/receipt-transaction-queues/store/receipt-transaction-queue.effect";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        IdentityModule,
        IntegrationRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            JournalTransactionQueueEffects,
            ReceiptTransactionQueueEffects,
        ]),
        RegistryModule,
    ],
    declarations: [
        JournalTransactionQueueListPage,
        JournalTransactionQueueEditorDialog,
        ReceiptTransactionQueueListPage,
        ReceiptTransactionQueueEditorDialog,
    ],
    exports: [],
    providers: [
        IntegrationService
    ]
})
export class IntegrationModule {
    constructor() {
    }
}
