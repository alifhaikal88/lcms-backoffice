import {
    initRetirementRegulation,
    initRetirementRegulationResult,
    initRetirementRegulations,
    RetirementRegulation, RetirementRegulationResult
} from '@app/shared/models/retirement-regulation.model';

export interface RetirementRegulationState {
    retirementRegulationResult: RetirementRegulationResult;
    retirementRegulationChoices: RetirementRegulation[];
    retirementRegulation: RetirementRegulation;
}

export const initState: RetirementRegulationState = {
    retirementRegulation: initRetirementRegulation,
    retirementRegulationChoices: initRetirementRegulations,
    retirementRegulationResult: initRetirementRegulationResult,
};
