class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */

    timeTakenToReachTarget(position,speed, target){

    }

    carFleet(target, position, speed) {
        //target = 10, position = [1,4], speed = [3,2] output is just one number result
        // car 1 is 3 miles per hour is at 1 and 9 more to reach 10
            //1,4,7,10
        // car 2 is 2 miles per hour is at 4 and 6 more to reach 10 
            //4,6,8,10
        // maintain a hashmap for all cars and we calculate number of steps to reach target
        // equal number of steps would become one fleet. 
        // different would be considered individual fleet. 
        // Looks like there is some issue with the solution that i proposed. 
        // Looks like i cannot overtake cars.. some cars might take 3.5 hours and some cars m
        
        const n = position.length;
        if(n == 0) return 0;
        let cars = position.map((p,i) =>[p,speed[i]]);
        cars.sort((a,b) => b[0] - a[0]);

        let fleets = 0;
        let maxTime = 0;

        for(let i = 0; i < n; i++){
            let time = (target - cars[i][0])/cars[i][1];
            if(time > maxTime){
                fleets++;
                maxTime = time;
            }
        }
        return fleets;
    }
}
