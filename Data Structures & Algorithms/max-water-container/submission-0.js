class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxArea = 0;
        let leftPointer = 0;
        let rightPointer = heights.length-1;
        while(leftPointer < rightPointer){
            const width = rightPointer-leftPointer;
            const height = Math.min(heights[leftPointer],heights[rightPointer]);
            const area = width * height
            if(area > maxArea){
                maxArea=area
            }
            if(heights[leftPointer]< heights[rightPointer]){
                leftPointer++
            }else{
                rightPointer--
            }
        }
        return maxArea
    }
}
