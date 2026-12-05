#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// Cuenta cuántos subarreglos contiguos de elementos positivos suman exactamente `target`
ll countSubarraysWithSum(const vector<ll>& a, ll target) {
    int n = static_cast<int>(a.size());
    ll currentSum = 0;
    ll count = 0;
    int l = 0;

    for (int r = 0; r < n; r++) {
        currentSum += a[r];
        while (l <= r && currentSum > target) {
            currentSum -= a[l];
            l++;
        }
        if (currentSum == target) {
            count++;
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    ll target;
    if (!(cin >> n >> target)) return 0;

    vector<ll> a(n);
    vector<ll> pref(n + 1, 0);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        pref[i + 1] = pref[i] + a[i];
    }

    cout << countSubarraysWithSum(a, target) << '\n';
    return 0;
}
