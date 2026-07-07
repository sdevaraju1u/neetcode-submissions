class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        if (!nums) return ;
        let result = {};
        result = nums.reduce((accumilator,currentNumber) => {
            if(!accumilator[currentNumber]){
                 accumilator[currentNumber] = 1;
            }else {
                 accumilator[currentNumber] += 1;
            }
            return accumilator;
        },{});
        console.log(result,"result")
        return !Object.values(result).every(number => number === 1)
    }
}
