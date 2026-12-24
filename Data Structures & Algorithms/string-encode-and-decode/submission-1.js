class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let joined = ""

        for(let i = 0; i < strs.length; i++) {
            const current = strs[i].length + "#" + strs[i]
            joined += current
        }
        return joined
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
decode(str) {
    const res = []
    let i = 0

    while(i < str.length) {
        let j = i

        while(str[j] !== "#") {
            j++
        }

        const length = Number(str.slice(i, j))

        i = j + 1

        const word = str.slice(i, i + length)

        res.push(word)

        i += length
    }

    return res
}
}
