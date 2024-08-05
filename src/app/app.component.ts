import {Component, OnInit} from '@angular/core';
import {PrimeNGConfig} from 'primeng/api';
import {TranslateService} from "@ngx-translate/core";

@Component({
    selector: 'lcms-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
    constructor(private primengConfig: PrimeNGConfig,
                private translateService: TranslateService) {
        // this language will be used axs a fallback when
        // a translation isn't found in the current language
        translateService.setDefaultLang('ms');
        // the lang to use, if the lang isn't available,
        // it will use the current loader to get them
        translateService.use('ms');
    }

    ngOnInit(): void {
        this.primengConfig.ripple = true;
    }

    switchLanguage(language: string) {
        this.translateService.use(language);
    }
}
