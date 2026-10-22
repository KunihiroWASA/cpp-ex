var e=`#include <algorithm>  // アルゴリズムを使うためのヘッダ
#include <iostream>
#include <vector>
using namespace std;

// x が 3の倍数か調べる関数を実装しよう
// 返り値は bool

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

    // count_if を使ったプログラムを書こう．
    cout << "v 中の3の倍数の個数は ";
    cout << m << endl;

    return 0;
}`;export{e as default};