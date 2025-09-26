#include<iostream>
#include <bits/stdc++.h>
using namespace std;
bool sameint(vector<int>nums){
    vector<bool> ans;
}
int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    long long g = a[0];
    for (int i = 1; i < n; ++i)
        g = gcd(g, a[i]);

    cout << "YES\n";
    return 0;
}