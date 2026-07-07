class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        let mergedArray = [...nums1, ...nums2].sort((a,b) => a-b) ;
        let mergedArrayLen = mergedArray.length;
        let median;
        if(mergedArrayLen % 2  === 0){ 
            let mid = mergedArrayLen/2
            let mid2 = mid -1
            median = (mergedArray[mid]+ mergedArray[mid2])/2
        }else{
            let startIndex = 0;
            let lastIndex = mergedArray.length-1
            let mid = (startIndex+ lastIndex)/2
            median = mergedArray[mid]
        } 
        return median;
        }
}
