import {NgModule} from '@angular/core';
import {SharedModule} from "@app/shared/shared.module";
import {CommonModule} from "@app/common/common.module";
import {StorageRoutingModule} from "@app/storage/storage.route";
import {AttachmentListComponent} from "@app/storage/components/attachment-list.component";
import {AttachmentEffect} from "@app/storage/store/storage.effect";
import {EffectsModule} from "@ngrx/effects";
import {ATTACHMENT_FEATURE_NAME,} from "@app/storage/store";
import {StoreModule} from "@ngrx/store";
import {AttachmentService} from "@app/services/attachment.service";
import {attachmentReducers} from "@app/storage/store/storage.reducer";
import {LfPage} from "@app/storage/pages/storage-page.component";
import {StorageService} from "@app/services/storage.service";
import {EntryViewerDialog} from "@app/storage/components/entry-viewer.dialog";


@NgModule({
    imports: [
        SharedModule,
        StorageRoutingModule,
        StoreModule.forFeature(ATTACHMENT_FEATURE_NAME, attachmentReducers),
        EffectsModule.forFeature([
            AttachmentEffect,
        ]),
        CommonModule,
    ],
    declarations: [
        LfPage,
        EntryViewerDialog,
        AttachmentListComponent

    ],
    exports: [
        AttachmentListComponent
    ],
    providers: [
        StorageService,
        AttachmentService,
    ]
})
export class StorageModule {
}
