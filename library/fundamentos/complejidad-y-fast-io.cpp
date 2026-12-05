#include <bits/stdc++.h>
using namespace std;

using ll = long long;

int main() {
    // Fast I/O obligatorio para entradas grandes (10^5+ elementos)
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Ejemplo: Simulación de Collatz (CSES - Weird Algorithm)
    // Se usa long long porque los valores intermedios superan 2^31 - 1
    ll n;
    if (!(cin >> n)) return 0;

    while (true) {
        cout << n;
        if (n == 1) break;
        cout << ' ';
        if (n % 2 == 0) {
            n /= 2;
        } else {
            n = 3 * n + 1;
        }
    }
    cout << '\n';

    return 0;
}
