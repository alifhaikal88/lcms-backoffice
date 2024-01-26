import {MetaObject} from './meta-object.model';

export interface FlowData extends MetaObject {
    drafter?: string;
    draftedDate?: Date;
    drafterPosition?: string;
    verifier?: string;
    verifiedDate?: Date;
    verifierPosition?: string;
    requester?: string;
    requestedDate?: Date;
    requesterPosition?: string;
    registerer?: string;
    registeredDate?: Date;
    registererPosition?: string;
    checker?: string;
    checkedDate?: Date;
    checkerPosition?: string;
    approver?: string;
    approvedDate?: Date;
    approverPosition?: string;
    preparer?: string;
    preparedDate?: Date;
    preparerPosition?: string;
    remover?: string;
    removedDate?: Date;
    removerPosition?: string;
    lowerQuerier?: string;
    lowerQueriedDate?: Date;
    lowerQuerierPosition?: string;
    querier?: string;
    queriedDate?: Date;
    querierPosition?: string;
    upperQuerier?: string;
    upperQueriedDate?: Date;
    upperQuerierPosition?: string;
    canceller?: string;
    cancelledDate?: Date;
    cancellerPosition?: string;
}


export const initFlowData: FlowData = {
    approvedDate: undefined,
    approver: "",
    approverPosition: "",
    cancelledDate: undefined,
    canceller: "",
    cancellerPosition: "",
    checkedDate: undefined,
    checker: "",
    checkerPosition: "",
    draftedDate: undefined,
    drafter: "",
    drafterPosition: "",
    lowerQueriedDate: undefined,
    lowerQuerier: "",
    lowerQuerierPosition: "",
    preparedDate: undefined,
    preparer: "",
    preparerPosition: "",
    queriedDate: undefined,
    querier: "",
    querierPosition: "",
    registeredDate: undefined,
    registerer: "",
    registererPosition: "",
    removedDate: undefined,
    remover: "",
    removerPosition: "",
    requestedDate: undefined,
    requester: "",
    requesterPosition: "",
    upperQueriedDate: undefined,
    upperQuerier: "",
    upperQuerierPosition: "",
    verifiedDate: undefined,
    verifier: "",
    verifierPosition: ""
};
