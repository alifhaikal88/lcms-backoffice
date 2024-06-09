import { Component, Input } from '@angular/core';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

@Component({
    selector: 'lcms-contributor-account-tooltip',
    templateUrl: './contributor-account.tooltip.html',
    styleUrls: ['./contributor-account.tooltip.css']
})
export class ContributorAccountTooltip {
    @Input() account: ContributorAccount;
    showCard = false; // Controls the visibility of the card

    constructor() {}
}
