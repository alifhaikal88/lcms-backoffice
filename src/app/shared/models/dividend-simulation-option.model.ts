import {MetaObject} from '@app/shared/models/meta-object.model';

export interface DividendSimulationOption extends MetaObject {
    dividendRate: number;
    totalAmount: number;
}

export interface DividendSimulationOptionResult {
    data: DividendSimulationOption[];
    totalSize: number;
    page: number;
}

export const initDividendSimulationOption: DividendSimulationOption = {
    dividendRate: 0, totalAmount: 0
};

export const initDividendSimulationOptions: DividendSimulationOption[] = [];

export const initDividendSimulationOptionResult: DividendSimulationOptionResult = {
    data: [], totalSize: 0, page: 0
};
