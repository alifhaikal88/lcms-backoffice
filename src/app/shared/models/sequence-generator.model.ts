import {MetaObject} from "@app/shared/models/meta-object.model";
import {Configuration} from "@app/shared/models/configuration.model";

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
}
