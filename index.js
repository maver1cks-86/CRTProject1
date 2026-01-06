const express = require('express');
const { execFile } = require('child_process');

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;
//const JAVA_CLASS_PATH = __dirname;
let dp =[];
function LCS(a, b, c, d){
    if(c==0 || d==0){
        return 0;
    }
    if(dp[c][d] != -1){
        return dp[c][d];
    }   
    else if(a[c-1] == b[d-1]){
        dp[c][d] = 1 + LCS(a,b,c-1, d-1);
        return dp[c][d];
    }
    else{
        dp[c][d] = Math.max(LCS(a,b,c-1,d), LCS(a,b,c,d-1));
        return dp[c][d];
    }
}
let dp2 = [];
function solve(arr, n, s) {
  if (s === 0) return 1;
  if (n <= 0) return 0;           
    if (dp2[n - 1][s] !== -1) return dp2[n - 1][s];
  let la = 0;
  let ra = 0;
  if (arr[n - 1] <= s) {
    la = solve(arr, n, s - arr[n - 1]);   
  }
  ra = solve(arr, n - 1, s);              
    dp2[n - 1][s] = la + ra;
    return dp2[n - 1][s];
}
let ncr = [];
app.get('/api/ncr', (req, res) => {
    const n = parseInt(req.query.n);
    const r = parseInt(req.query.r);
    ncr = new Array(n + 1); 
    for (let i = 0; i <= n; i++) {
        ncr[i] = new Array(r + 1);      
        for (let j = 0; j <= Math.min(i, r); j++) {
            ncr[i][j] = -1;
        }   
    }
    function NCR(n, r) {
        if (r === 0 || r === n) {
            return 1;
        }   
        if (ncr[n][r] !== -1) {
            return ncr[n][r];
        }
        ncr[n][r] = NCR(n - 1, r - 1) + NCR(n - 1, r);
        return ncr[n][r];
    }
    const result = NCR(n, r);
    res.json({ ncr: result });
});
app.get('/api/subsetsum', (req, res) => {
    const arr = req.query.arr.split(',').map(Number);
    const s = parseInt(req.query.s);
    const n = arr.length;
    dp2 = new Array(n);
    for (let i = 0; i < n; i++) {   
        dp2[i] = new Array(s + 1);
        for (let j = 0; j <= s; j++) {
            dp2[i][j] = -1;
        }
    }
    const count = solve(arr, n, s);
    res.json({ subsetSumCount: count });
});
/*app.get('/api/lcswithjava', (req, res) => {
	const a = req.query.a;
	const b = req.query.b;
	execFile('java', ['-cp', JAVA_CLASS_PATH, 'LCS', a, b], (err, stdout, stderr) => {
		res.json({ lcsLength: stdout.trim() });
	}); 
});*/
app.get('/api/lcs', (req, res) => {
    const m = req.query.a;
    const n = req.query.b;
    dp = new Array(m.length + 1);
    for(let i=0;i<=m.length;i++)
        dp[i] = new Array(n.length + 1);  
    for(let i=0;i<=m.length;i++){     
        for(let j=0;j<=n.length;j++){
            dp[i][j] = -1;
        }
    }
    res.json({lcslength: LCS(m, n, m.length, n.length)})
});

app


app.listen(PORT, () => {
	console.log(`API server listening on port ${PORT}`);
});
