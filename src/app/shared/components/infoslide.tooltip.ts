import {Component, Input} from '@angular/core';
import {Router} from "@angular/router";
import {LayoutService} from "@app/layout/service/app.layout.service";
import {MetaObject} from "@app/shared/models/meta-object.model";

@Component({
    selector: 'lcms-infoslide-tooltip',
    templateUrl: './infoslide.tooltip.html',
    styleUrls: ['./infoslide.tooltip.css']
})
export class InfoslideTooltip {

    @Input() label: string;
    @Input() data: any;
    clicked = false; // Add this line

    constructor(private router: Router, private layoutService: LayoutService) {
    }

    showInfoSlide() {
        this.clicked = true;
        setTimeout(() => this.clicked = false, 1000)
        this.layoutService.showInfoSlide(this.data);
    }

    hideInfoSlide() {
        this.layoutService.showInfoSlide(this.data);
    }
}
