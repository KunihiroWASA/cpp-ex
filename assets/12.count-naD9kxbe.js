var e=`#include <algorithm>  // アルゴリズムを使うためのヘッダ
#include <iostream>
#include <vector>
using namespace std;

// x が 3の倍数か調べる関数を実装しよう
// 返り値は bool
bool mul3(int x) {
    return (x % 3 == 0);
}

int main() {
    vector<int> v;
    for (size_t i = 1; i <= 10; i++) {
        v.push_back(i);
    }

    cout << "v = ";
    vector<int>::iterator itr;
    itr = v.begin();
    while (itr != v.end()) {
        cout << *itr << " ";
        itr++;
    }
    cout << endl;

    int m = count_if(v.begin(), v.end(), mul3);
    cout << "v 中の3の倍数の個数は ";
    cout << m << endl;

    return 0;
}`;export{e as default};