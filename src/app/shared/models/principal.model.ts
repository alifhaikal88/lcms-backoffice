import {PrincipalType} from './principal-type.enum';
import {MetaObject} from "@app/shared/models/meta-object.model";

export interface Principal extends MetaObject {
    name: string;
    enabled: boolean;
    locked: boolean;
    principalType: PrincipalType;
}
