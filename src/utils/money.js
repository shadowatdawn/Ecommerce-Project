export function formatMoney(amountincents){
     return(
        `$${(amountincents / 100).toFixed(2)}`
    );
}
