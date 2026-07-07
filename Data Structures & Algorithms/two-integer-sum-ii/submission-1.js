class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let leftPointer = 0;
        let rightPointer = numbers.length-1;
        let resultArr = [];
        while(leftPointer < rightPointer){
            if((numbers[leftPointer]+numbers[rightPointer]) > target){
                rightPointer -= 1;
            }
            else if((numbers[leftPointer]+numbers[rightPointer]) < target){
                leftPointer += 1;
            }
            else if((numbers[leftPointer]+numbers[rightPointer]) === target){
                resultArr = [leftPointer + 1, rightPointer + 1]
                return resultArr
            }
        }
        
    }
}
