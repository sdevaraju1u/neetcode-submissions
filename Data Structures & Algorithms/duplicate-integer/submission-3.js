class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        if (!nums) return ;
        let result = {};
        result = nums.reduce((acc,curr) => {
            if(!acc[curr]){
                 acc[curr] = 1;
            }else {
                 acc[curr] += 1;
            }
            return acc;
        },{});
        console.log(result,"result")
        return !Object.values(result).every(number => number === 1)
    }
}
