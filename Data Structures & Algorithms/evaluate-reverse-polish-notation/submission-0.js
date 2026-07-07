class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
 isOperator(operation)  {
    return operation === "+" || operation === "-" || operation === "*" || operation === "/";
}
    evalRPN(tokens) {
        const stack = [];
        for (const token of tokens){
            if(!this.isOperator(token)){
                stack.push(Number(token));
            }
            else if(this.isOperator(token)){
                let b = stack.pop()
                let a = stack.pop()
                let result = 0
                if(token === "+") result = a+b;
                else if(token === "-") result = a-b;
                else if(token === "*") result = a*b;
                else if(token === "/") result = Math.trunc(a/b);
                stack.push(result)
            }
        }
        return stack.pop();
    }
}