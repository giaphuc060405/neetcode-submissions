class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let firstRow = 0;
        let lastRow = matrix.length - 1;
        let correctRow = undefined;

        while (firstRow <= lastRow) {
            let middleRow = Math.floor((firstRow + lastRow) / 2);
            let firstColumn = 0;
            let lastColumn = matrix[middleRow].length - 1;
            let smallestElement = matrix[middleRow][firstColumn];
            let largestElement = matrix[middleRow][lastColumn];
            if (smallestElement === target || largestElement === target) {
                return true;
            } else if (smallestElement < target && target < largestElement) {
                correctRow = middleRow;
                break;
            } else if (smallestElement > target) {
                lastRow = middleRow - 1
            } else if (largestElement < target) {
                firstRow = middleRow + 1;
            }
        }


        if (correctRow === undefined) {
            return false;
        } else {
            let left = 0
            let right = matrix[correctRow].length - 1;
            while (left <= right) {
                let middle = Math.floor((left + right) / 2);
                if (matrix[correctRow][middle] === target) {
                    return true;
                } else if (matrix[correctRow][middle] < target) {
                    left = middle + 1;
                } else {
                    right = middle - 1;
                }
            }
            return false;
        }
    }
}
