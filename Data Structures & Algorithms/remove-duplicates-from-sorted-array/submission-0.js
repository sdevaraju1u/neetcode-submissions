class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {
        if(nums.length == 0) return 0;
        let leftPointer = 0;
        let rightPointer = leftPointer+1;
        let uniqueIndexesArray = []
        while(rightPointer < nums.length){
           if(nums[rightPointer] !== nums[leftPointer]){
            leftPointer++;
            nums[leftPointer] = nums[rightPointer];
           }
            rightPointer++            
        }
       return leftPointer+1; 
    }
}
