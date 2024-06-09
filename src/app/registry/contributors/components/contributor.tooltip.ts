import { Component, Input } from '@angular/core';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Contributor} from "@app/shared/models/contributor.model";

@Component({
    selector: 'lcms-contributor-tooltip',
    templateUrl: './contributor.tooltip.html',
    styleUrls: ['./contributor.tooltip.css']
})
export class ContributorTooltip {
    @Input() contributor: Contributor;
    showCard = false; // Controls the visibility of the card

    constructor() {}
}
