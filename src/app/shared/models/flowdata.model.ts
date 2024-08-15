
export interface Flowdata {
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
    querier?: string;
    queriedDate?: Date;
    querierPosition?: string;
    canceller?: string;
    cancelledDate?: Date;
    cancellerPosition?: string;
}


export const initFlowdata: Flowdata = {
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
    verifiedDate: undefined,
    verifier: "",
    verifierPosition: ""
};
