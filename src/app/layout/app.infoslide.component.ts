import {Component, Input, ViewChild} from '@angular/core';
import {LayoutService} from './service/app.layout.service';
import {MetaObject} from "@app/shared/models/meta-object.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorService} from "@app/shared/models/contributor-service.model";

@Component({
    selector: 'lcms-infoslide',
    templateUrl: './app.infoslide.component.html'
})
export class AppInfoSlideComponent {
    infoType: string;
    infoData: any;
    contributor: Contributor;
    service: ContributorService;
    account: ContributorAccount;

    constructor(public layoutService: LayoutService) {
    }

    get visible(): boolean {
        this.infoData = this.layoutService.state.infoSlideData;
        this.determineInfoDataType();
        return this.layoutService.state.infoSlideVisible;
    }

    set visible(_val: boolean) {
        this.layoutService.state.infoSlideVisible = _val;
    }

    determineInfoDataType() {
        if (this.isContributor(this.infoData)) {
            console.log('contributor')
            this.infoType = 'Contributor';
            this.contributor = this.infoData;
        } else if (this.isContributorService(this.infoData)) {
            console.log('contributor service')
            this.infoType = 'ContributorService';
            this.service = this.infoData;
        } else if (this.isContributorAccount(this.infoData)) {
            console.log('contributor account')
            this.infoType = 'ContributorAccount';
            this.account = this.infoData;
        } else {
            this.infoType = 'Unknown';
        }
    }

    isContributor(data: any): data is Contributor {
        return data && typeof data.name === 'string' && typeof data.nricNo === 'string';
    }

    isContributorService(data: any): data is ContributorService {
        return data && typeof data.militaryNo === 'string';
    }

    isContributorAccount(data: any): data is ContributorAccount {
        return data && typeof data.accountNo === 'string' && typeof data.accountStatus === 'string';
    }

}
