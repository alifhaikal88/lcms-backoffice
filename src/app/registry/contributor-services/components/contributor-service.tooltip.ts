import {Component, Input} from '@angular/core';
import {ContributorService} from "@app/shared/models/contributor-service.model";

@Component({
    selector: 'lcms-contributor-service-tooltip',
    templateUrl: './contributor-service.tooltip.html',
    styleUrls: ['./contributor-service.tooltip.css']
})
export class ContributorServiceTooltip {
    @Input() service: ContributorService;
    showCard = false; // Controls the visibility of the card

    constructor() {
    }
}
