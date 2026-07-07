class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = ""
        for (let s of strs){
            res += `${s.toString().length}#${s}`
        }
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let decodedStr = []
        let i = 0;
        while (i < str.length) {
            //find the index of next immediate #
            const sep = str.indexOf("#",i);
            //since we are appending the integer with number we pick up length
            const len = parseInt(str.slice(i,sep),10);
            //start is the next number after #
            const start = sep+1
            // end is start plus the length we stored as num
            const end = start+len;
            // push the sliced result. 
            decodedStr.push(str.slice(start,end))
            i = end;

        }
        return decodedStr;
    }
}
