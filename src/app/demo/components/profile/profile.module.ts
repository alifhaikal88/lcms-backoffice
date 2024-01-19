import {NgModule} from '@angular/core';
import {ProfileRoutingModule} from './profile-routing.module';
import {SharedModule} from "@app/shared/shared.module";

@NgModule({
    imports: [
        SharedModule,
        ProfileRoutingModule
    ],
    declarations: []
})
export class ProfileModule {
}
