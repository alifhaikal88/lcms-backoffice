import {
    initSequenceGeneratorResult,
    initSequenceGenerators,
    initSequenceGenerator,
    SequenceGenerator,
    SequenceGeneratorResult
} from '@app/shared/models/sequence-generator.model';

export interface SequenceGeneratorState {
    sequenceGeneratorResult: SequenceGeneratorResult;
    sequenceGenerators: SequenceGenerator[];
    sequenceGenerator: SequenceGenerator;
}


export const initState: SequenceGeneratorState = {
    sequenceGenerator: initSequenceGenerator,
    sequenceGenerators: initSequenceGenerators,
    sequenceGeneratorResult: initSequenceGeneratorResult,
};
