class Solution {
    public String longestNiceSubstring(String s) {
        int n = s.length();
        String ans = "";
        for (int left = 0; left < s.length(); left++) {
            int freq[] = new int[123];
            for (int right = left; right < n; right++) {
                char ch = s.charAt(right);
                freq[ch]++;
                if (isNice(freq)) {
                    int length = right - left + 1;
                    if (ans.length() < length) {
                        ans = s.substring(left, right + 1);
                    }
                }
            }
        }
        return ans;
    }

    public boolean isNice(int[] freq) {
        for (int i = 0; i < 123; i++) {
            if (freq[i] > 0) {
                char ch = (char) i;
                char opposite;
                if (ch >= 'a' && ch <= 'z') {
                    opposite = (char) (ch - 32);
                } else if (ch >= 'A' && ch <= 'Z') {
                    opposite = (char) (ch + 32);
                } else {
                    continue;
                }
                if (freq[opposite] == 0) {
                    return false;
                }
            }
        }
        return true;
    }
}