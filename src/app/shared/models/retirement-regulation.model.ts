import {MetaObject} from '@app/shared/models/meta-object.model';

export interface RetirementRegulation extends MetaObject {
    code: string;
    description: string;
}

export interface RetirementRegulationResult {
    data: RetirementRegulation[];
    totalSize: number;
    page: number;
}

export const initRetirementRegulation: RetirementRegulation = {
    id: null,
    code: "",
    description: "",
};

export const initRetirementRegulations: RetirementRegulation[] = [];

export const initRetirementRegulationResult: RetirementRegulationResult = {
    data: [], totalSize: 0, page: 0
};
