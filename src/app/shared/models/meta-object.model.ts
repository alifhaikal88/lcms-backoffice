import {MetaState} from 'src/app/shared/models/meta-state.enum';

export interface MetaObject {
    id?: number | null;
    metaState?: MetaState;
    createdDate?: Date;
    modifiedDate?: Date;
    label?: string;
    className?: string;
}
