class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        let maxArea = 0;
        const stack = []; // This will store indices to maintain the monotonic property
        
        // Step 1: Add a '0' height at the end to force the eviction of all bars 
        // that remain in the stack at the end of the loop.
        const augmentedHeights = [...heights, 0];

        for (let i = 0; i < augmentedHeights.length; i++) {
            // Step 2: The "Eviction" Rule
            // While the current bar is SHORTER than the bar at the stack top,
            // we've found a Right Wall for the stack top.
            while (stack.length > 0 && augmentedHeights[i] < augmentedHeights[stack[stack.length - 1]]) {
                const heightIndex = stack.pop();
                const height = augmentedHeights[heightIndex];
                
                // If stack is empty, it means this height was the shortest seen so far.
                // It spans from index 0 to i.
                const rightWall = i;
                const leftWall = stack.length === 0 ? -1 : stack[stack.length - 1];
                
                const width = rightWall - leftWall - 1;
                maxArea = Math.max(maxArea, height * width);
            }
            
            // Step 3: The "Welcome" Rule
            // Push the current index because it's taller than the new stack top.
            stack.push(i);
        }

        return maxArea;
    }
}