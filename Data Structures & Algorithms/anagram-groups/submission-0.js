class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    //use frequency array
    groupAnagrams(strs) {
     if(!strs) return;
        let freqMap = new Map(); 
        for( let word of strs){
            const freqArr = new Array(26).fill(0)
            for(let letter of word){
                const letterId = letter.charCodeAt(0)-"a".charCodeAt(0);
                freqArr[letterId]++;
            }
            const key = freqArr.join('#');
            if(freqMap.has(key)){
                freqMap.get(key).push(word)
            }else{
                 freqMap.set(key, [word]);
            }
     }
     return Array.from(freqMap.values())
    }
}
