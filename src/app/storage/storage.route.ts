import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {LfPage} from "@app/storage/pages/storage-page.component";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'storage',
            data: {breadcrumb: 'LaserFiche/Filesystem Storage'},
            component: LfPage,
        },
    ])],
    exports: [RouterModule]
})
export class StorageRoutingModule {
    constructor() {
    }
}
