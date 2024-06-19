import {Component, Input, ViewChild} from '@angular/core';
import {SelectItem} from 'primeng/api';
import {LayoutService} from './service/app.layout.service';
import {DynamicHostDirective} from "@app/shared/directives/dynamic-host.directive";

@Component({
    selector: 'lcms-infoslide',
    templateUrl: './app.infoslide.component.html'
})
export class AppInfoSlideComponent {
    @ViewChild(DynamicHostDirective, { static: true }) dynamicHost: DynamicHostDirective;
    @Input() infoType: string;
    @Input() infoData: any;

    constructor(public layoutService: LayoutService) { }

    get visible(): boolean {
        return this.layoutService.state.infoSlideVisible;
    }

    set visible(_val: boolean) {
        this.layoutService.state.infoSlideVisible = _val;
    }

    loadComponent() {
        const viewContainerRef = this.dynamicHost.viewContainerRef;
        viewContainerRef.clear();
    }
}
