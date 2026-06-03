interface Transactions{
    id: number;
    senderAccount: Account;
    receiverAccount: Account;
    amount: number;
    transactionDate: Date;
}

interface Card{
    id:number;
    numberCard: number;
    cvc: number;
    expirationDate: Date;
    accountOwner: Account;
}

interface Loan{
    id:number;
    loanAmount: number;
    interestRate: number;
    accountIssuer: Account;
    loanTerm: number;
    loanDate: Date;
}