class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        if(temperatures.length === 0) return []
        // initiate the stack with zero
        let stack = [0];
        //
        let results = new Array(temperatures.length).fill(0);
        for(let i = 0; i < temperatures.length; i++){
            while(stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]){
                let prevIndex = stack.pop();
                results[prevIndex] = i - prevIndex;


            }
            stack.push(i)
        }
        return results;
    }
}
