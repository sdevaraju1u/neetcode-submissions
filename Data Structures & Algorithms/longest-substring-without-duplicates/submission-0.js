class Solution {
    /**
     * @param {string} s
     * @return {number}
     */

    

    lengthOfLongestSubstring(s) {
        let leftPntr = 0;
        let rightPntr = 0;
        let maxLen = 0;
        let currLen = 0;
        let set = new Set();
        while(rightPntr < s.length){
            if(!set.has(s[rightPntr])){
                currLen = rightPntr-leftPntr+1;
                maxLen = Math.max(currLen,maxLen);
                set.add(s[rightPntr]);
            rightPntr ++
            }else{
                set.delete(s[leftPntr]);
                leftPntr++
            }
        }
        return maxLen;
    }
}
