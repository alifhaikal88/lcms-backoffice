import {MetaObject} from "@app/shared/models/meta-object.model";

export interface SequenceGenerator extends MetaObject {
    code: string;
    description: string
    prefix: string
    incrementValue: number;
    currentValue: number;
    sequenceFormat: string;
    referenceFormat: string;
}

export interface SequenceGeneratorResult {
    totalSize: number;
    data: SequenceGenerator[];
    page: number;
}

export const initSequenceGenerator: SequenceGenerator = {
    code: "",
    createdDate: undefined,
    currentValue: 0,
    description: "",
    id: undefined,
    incrementValue: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    prefix: "",
    referenceFormat: "",
    sequenceFormat: ""

};

export const initSequenceGenerators: SequenceGenerator[] = [];

export const initSequenceGeneratorResult: SequenceGeneratorResult = {
    data: [], totalSize: 0, page: 0
};

