#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// Verifica si es posible dividir el arreglo en <= k subarreglos
// tales que la suma de cada subarreglo no supere `maxSum`.
bool canSplit(const vector<ll>& a, int k, ll maxSum) {
    int groups = 1;
    ll currentSum = 0;

    for (ll x : a) {
        if (x > maxSum) return false;
        if (currentSum + x <= maxSum) {
            currentSum += x;
        } else {
            groups++;
            currentSum = x;
        }
    }
    return groups <= k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    if (!(cin >> n >> k)) return 0;

    vector<ll> a(n);
    ll lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        lo = max(lo, a[i]);
        hi += a[i];
    }

    // Binary Search sobre la respuesta mínima válida
    ll ans = hi;
    while (lo <= hi) {
        ll mid = lo + (hi - lo) / 2;
        if (canSplit(a, k, mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }

    cout << ans << '\n';
    return 0;
}
