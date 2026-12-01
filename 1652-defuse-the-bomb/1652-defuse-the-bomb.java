class Solution {
    public int[] decrypt(int[] code, int k) {
        int n = code.length;
        int[] result = new int[n];
        if (k == 0) {
            return result;
        }
        int sum = 0;
        if (k > 0) {
            for (int i = 1; i <= k; i++) {
                sum += code[i];
            }
            result[0] = sum;
            for (int i = 1; i < n; i++) {
                sum -= code[i % n];
                sum += code[(i + k) % n];
                result[i] = sum;
            }
        } else {
            k = -k;
            for (int i = n - k; i < n; i++) {
                sum += code[i];
            }
            result[0] = sum;
            for (int i = 1; i < n; i++) {
                sum -= code[(i - k - 1 + n) % n];
                sum += code[(i - 1 + n) % n];
                result[i] = sum;
            }
        }
        return result;
    }
}