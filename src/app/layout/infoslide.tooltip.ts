import {Component, Input} from '@angular/core';
import {Router} from "@angular/router";
import {LayoutService} from "@app/layout/service/app.layout.service";

@Component({
    selector: 'lcms-infoslide-tooltip',
    templateUrl: './infoslide.tooltip.html',
})
export class InfoslideTooltip {

    @Input() label: string;
    @Input() data: any;
    showCard = false; // Controls the visibility of the card

    constructor(private router: Router, private layoutService: LayoutService) {
    }

    showInfoSlide() {

        this.layoutService.showInfoSlide();
    }
}
