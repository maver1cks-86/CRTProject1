import java.util.Arrays;

public class LCS {
    private int[][] dp;

    public int solvee(String a, String b, int n, int m) {
        if (n == 0 || m == 0) {
            return 0;
        }
        if (dp[n][m] != -1) {
            return dp[n][m];
        }
        if (a.charAt(n - 1) == b.charAt(m - 1)) {
            dp[n][m] = 1 + solvee(a, b, n - 1, m - 1);
        } else {
            dp[n][m] = Math.max(solvee(a, b, n, m - 1), solvee(a, b, n - 1, m));
        }
        return dp[n][m];
    }

    public static void main(String[] args) {
        String a = args[0];
        String b = args[1];
        LCS solver = new LCS();
        solver.dp = new int[a.length() + 1][b.length() + 1];
        for (int i = 0; i < solver.dp.length; i++) {
            Arrays.fill(solver.dp[i], -1);
        }
        int result = solver.solvee(a, b, a.length(), b.length());
        System.out.println(result);
    }
}