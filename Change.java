public class Change{
    long[][]dp;
    public long solvee(int[]arr, int n, int s){
        if(s==0){
            return 1;
        }
        if(dp[n-1][s]!=-1){
            return dp[n-1][s];
        }
        Long la = 0;
        Long ra = 0;
        if(arr[n-1]<=s){
            la = solvee(arr, n, s - arr[n-1]);
        }
        ra = solvee(arr, n - 1, s);
        dp[n-1][s] = la + ra;
        return dp[n-1][s];
    }
    public static void main(String[]args){
        for(int i = 0; i<dp.length; i++){
            Arrays.fill(dp[i], -1);
        }
        
    }
}