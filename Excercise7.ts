interface Account{
    id:number;
    accountNumber:string;
    balance:number;
    active:boolean;

}
getTotalActiveBalance(accounts: Account[]): number {
	var totalBalance = 0;
	totalBalance += accounts.filter(account => account.balance);
	return totalBalance;
}