class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map()

        for(let i = 0; i < nums.length; i++) {
           let current = nums[i]
           if(map.has(current)) {
             map.get(current).push(current)
           }
           else map.set(current, [current])
        }
        const sortedMap = [...map.values()].toSorted((a, b) => b.length -        a.length)
        const res = []
    
        for(let i = 0; i < k; i++) {
            res.push(sortedMap[i][0])
        }
        return res
    }
}
