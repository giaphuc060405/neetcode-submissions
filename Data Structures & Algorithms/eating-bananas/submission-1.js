class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let minEatingSpeed = 1
        let maxEatingSpeed = piles.reduce((a, b) => (a > b ? a : b))
        let currentEatingSpeed = Infinity

        while (minEatingSpeed <= maxEatingSpeed) {
            let eatingTime = 0
            let middle = Math.floor((minEatingSpeed + maxEatingSpeed) / 2)
            for (let pile of piles) {
                eatingTime += Math.ceil(pile / middle) 
            }
            if (eatingTime <= h) {
                if (middle < currentEatingSpeed) {
                    currentEatingSpeed = middle
                }
                maxEatingSpeed = middle - 1
            } else {
                minEatingSpeed = middle + 1
            }
        }

        return currentEatingSpeed
    }
}
