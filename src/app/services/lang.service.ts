import {Injectable} from '@angular/core';

import en from '../shared/i18n/en';
import {LocalStorageService} from './local-storage.service';
import {environment} from "@app/environments/environment";

@Injectable({
    providedIn: 'root'
})
export class LangService {
    i18n = en;
    currentLocale: LanguageType;
    languageList: LanguageData[] = [
        {
            label: 'English',
            value: 'en'
        }
    ];

    constructor(private localStorageService: LocalStorageService) {
        this.init();
    }

    async init(): Promise<void> {
        await this.setLanguage(
            <LanguageType>(
                ((await this.localStorageService.getItem('lang')) ||
                    environment.lang)
            )
        );
    }

    async setLanguage(language: LanguageType): Promise<void> {
        this.currentLocale = language;
        await this.localStorageService.setItem('lang', language);

        switch (language) {
            case 'en':
            default:
                this.i18n = en;
        }
    }
}

export type LanguageType = 'en';

export interface LanguageData {
    label: string;
    value: LanguageType;
}
