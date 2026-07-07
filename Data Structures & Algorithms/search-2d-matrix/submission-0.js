class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    flatten(array){
        let result = []
        for(let i = 0; i < array.length; i++){
            if(Array.isArray(array[i])){
                result.push(...this.flatten(array[i]))
            }else if(typeof array[i] === "string" || typeof array[i] === "number"){
                result.push(array[i])
            }
        }
        return result;
    }
    searchMatrix(matrix, target) {
        const flattenArray = this.flatten(matrix);
        let left = 0;
        let right = flattenArray.length -1;
       
        let elementFound = false;
        while(left <= right){
             let mid = Math.floor((left+right)/2);
            if(target === flattenArray[mid]){
                elementFound = true;
                return elementFound;
            }
            else if( target < flattenArray[mid]){
                right = mid -1;
            }
            else if(target > flattenArray[mid]){
                left  = mid + 1;
            }
        }
        return elementFound;
    }
}
