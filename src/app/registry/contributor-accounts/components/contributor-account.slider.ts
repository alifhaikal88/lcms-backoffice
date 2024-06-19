import {Component, Input} from '@angular/core';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Router} from "@angular/router";

@Component({
    selector: 'lcms-contributor-account-slider',
    templateUrl: './contributor-account.slider.html',
})
export class ContributorAccountSlider {


    @Input() account: ContributorAccount;
    showCard = false; // Controls the visibility of the card

    constructor(private router: Router) {
    }

    goToAccount(account: ContributorAccount) {
        this.router.navigate(['/registry/contributor-accounts', account.uuid]);
    }
}
