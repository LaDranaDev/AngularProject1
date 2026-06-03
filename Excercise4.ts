interface User{
    id:number;
    name:string;
    email:string;
    accounts: Account[];
}

interface Account{
    id:number;
    accountNumber:string;
    balance:number;
    active:boolean;

}

interface Transfer{
    sourceAccount:Account;
    destinationAccount:Account;
    amount:number;
    createdAt:Date;
}

getTotalBalance(account1);

getTotalBalance(account:Account):number{
    return account.balance;
}

validateTransfer(sourceAccount:Account,monto:number):boolean
{
    var totalBalance = getTotalBalance(sourceAccount);
    if(totalBalance >= monto){
        return true;
    }else{
        return false;
    }
}


filterActiveAccounts(accounts: Account[]):Account|undefined{
    return accounts.find(account => account.active);
}