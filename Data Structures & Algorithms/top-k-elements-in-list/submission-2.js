class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // create frequency array for 0-9
        if(!nums) return;
        const freqMap = new Map();
        for (let num of nums){
            if(!freqMap.has(num)){
                freqMap.set(num,0)
            }else{
                freqMap.set(num, freqMap.get(num)+1)
            }
        }
        const entries = Array.from(freqMap.entries());
        const sortedEntries = entries.sort((a,b)=> b[1]-a[1]);
        return sortedEntries.splice(0,k).map(val => val[0])
        
    }
}
