class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = [];
        let i = 0;
        let topValue = s.length-1
        while(i < s.length){
            if(s[i] === "{"||s[i] === "(" || s[i] === "["){
                stack.push(s[i]);
            }
            else if(s[i] === "}"){
                let top = stack[stack.length -1];
                if (top === "{"){
                    stack.pop();
                } else { return false; }
            }
              else if(s[i] === "]"){
                let top = stack[stack.length -1];
                if (top === "["){
                    stack.pop();
                } else { return false; }
            }
              else if(s[i] === ")"){
                let top = stack[stack.length -1];
                if (top === "("){
                    stack.pop();
                } else { return false; }
            }
            i++;
            
        }
        return stack.length === 0;
    }
}