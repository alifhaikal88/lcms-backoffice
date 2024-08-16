import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {LfPage} from "@app/storage/pages/lf-page.component";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'lf',
            data: {breadcrumb: 'LaserFiche Storage'},
            component: LfPage,
        },
    ])],
    exports: [RouterModule]
})
export class StorageRoutingModule {
    constructor() {
    }
}
