export enum WithdrawalTrackerStatus {
    REQUESTED = 'REQUESTED', // 0
    PROCESSING = 'PROCESSING', //1
    APPROVED = 'APPROVED',//2
    SUBMITTED = 'SUBMITTED', //3 to bank
    PAID = 'PAID', //4
    REJECTED = 'REJECTED', //5
}

