import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {EffectsModule} from '@ngrx/effects';
import {StoreModule} from '@ngrx/store';
import {SharedModule} from "@app/shared/shared.module";
import {AttachmentService} from "@app/services/attachment.service";
import {FEATURE_NAME, reducers} from "@app/storage/store";
import {AttachmentEffect} from "@app/storage/store/storage.effect";
import {CommonModule} from "@app/common/common.module";
import {AttachmentListComponent} from "@app/storage/components/attachment-list.component";


// @NgModule({
//     imports: [
//         // SharedModule,
//         // StoreModule.forFeature(FEATURE_NAME, reducers),
//         // EffectsModule.forFeature([
//         //     AttachmentEffect,
//         // ]),
//         // CommonModule,
//     ],
//     declarations: [
//         // AttachmentListComponent
//     ],
//     exports: [
//         // AttachmentListComponent
//     ],
//     entryComponents: [],
//     providers: [
//         // AttachmentService
//     ]
// })

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            AttachmentEffect
        ]),
    ],
    declarations: [
        AttachmentListComponent
    ],
    exports: [
        AttachmentListComponent
    ],
    providers: [
        AttachmentService
    ]
})
export class StorageModule {
}
