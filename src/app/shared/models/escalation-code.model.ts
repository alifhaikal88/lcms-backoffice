import {MetaObject} from '@app/shared/models/meta-object.model';

export interface EscalationCode extends MetaObject {
    code: string;
    description: string;
}

export interface EscalationCodeResult {
    data: EscalationCode[];
    totalSize: number;
    page: number;
}

export const initEscalationCode: EscalationCode = {
    id: null,
    code: "",
    description: ""
};

export const initEscalationCodes: EscalationCode[] = [];

export const initEscalationCodeResult: EscalationCodeResult = {
    data: [], totalSize: 0, page: 0
};
