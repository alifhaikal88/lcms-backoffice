import { Component, Input } from '@angular/core';
import {Contributor} from "@app/shared/models/contributor.model";

@Component({
    selector: 'lcms-contributor-tooltip',
    templateUrl: './contributor.tooltip.html',
})
export class ContributorTooltip {
    @Input() contributor: Contributor;
    showCard = false; // Controls the visibility of the card

    constructor() {}
}

