/**
 * @param {number[]} code
 * @param {number} k
 * @return {number[]}
 */
var decrypt = function (code, k) {
    let n = code.length;
    let result = new Array(n).fill(0);

    if (k === 0) {
        return result;
    }

    let sum = 0;

    if (k > 0) {
        for (let i = 1; i <= k; i++) {
            sum += code[i % n];
        }

        result[0] = sum;

        for (let i = 1; i < n; i++) {
            sum -= code[i % n];
            sum += code[(i + k) % n];

            result[i] = sum;
        }
    } else {
        k = -k;

        for (let i = n - k; i < n; i++) {
            sum += code[i % n];
        }

        result[0] = sum;

        for (let i = 1; i < n; i++) {
            sum -= code[(i - k - 1 + n) % n];
            sum += code[(i - 1 + n) % n];

            result[i] = sum;
        }
    }

    return result;
};