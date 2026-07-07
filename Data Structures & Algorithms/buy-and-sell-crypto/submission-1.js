class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
    // we are saving max profit
    // left pointer right pointer for sure
    let leftPointer  = 0;
    let rightPointer = leftPointer + 1
    let maxProfit = 0;
    while(rightPointer  <  prices.length){
        if(prices[leftPointer] < prices[rightPointer]){
            let currentProfit = prices[rightPointer]- prices[leftPointer];
            maxProfit = Math.max(maxProfit,currentProfit);
        }else{
            leftPointer = rightPointer
        }
        rightPointer++;
    }
    return maxProfit;
    
    }
}
