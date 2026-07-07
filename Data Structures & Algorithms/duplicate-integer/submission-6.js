class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        if(nums.length === 0)return false;
        let numsMap = {}
        numsMap = nums.reduce((acc,currValue)=>{
            if(acc[currValue]){
                acc[currValue] += 1
            }else{
                acc[currValue] = 1
            }
            return acc;
        },{})
        return Object.values(numsMap).some(count => count >1)
    }
}
