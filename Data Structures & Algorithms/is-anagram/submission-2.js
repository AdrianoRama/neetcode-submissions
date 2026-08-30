class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
    if(s.length !== t.length) return false

    let result = {}
        
    for(let i = 0; i < s.length; i++) {
        if(result[s[i]]) result[s[i]] = result[s[i]] + 1
        else result[s[i]] = 1
    }
    
    for(let i = 0; i < s.length; i++) {
        if(result[t[i]] && result[t[i]] > 0) {
        result[t[i]] = result[t[i]] - 1
        }
        else return false
    }

    return true
}
}