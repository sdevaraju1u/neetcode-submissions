class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(!s || !t) return false;
        const sStringArray = s.split("");
        const tStringArray = t.split("");
        if(sStringArray.length !== tStringArray.length) return false;
        const sFreqMap = sStringArray.reduce((accumilator,currentNumber) => {
            if(!accumilator[currentNumber]){
                accumilator[currentNumber] =1;
            }else{
                 accumilator[currentNumber] += 1;
            }
            return accumilator;
        },{})
           const tFreqMap = tStringArray.reduce((accumilator,currentNumber) => {
            if(!accumilator[currentNumber]){
                accumilator[currentNumber] =1;
            }else{
                 accumilator[currentNumber] += 1;
            }
            return accumilator;
        },{})

       return  Object.keys(sFreqMap).map(skey => sFreqMap[skey] === tFreqMap[skey] ).every(value  => value === true)
        
    }
}
