var e=`#include <algorithm>  // アルゴリズムを使うためのヘッダ
#include <iostream>
#include <vector>
using namespace std;

void show(const char* msg, const vector<int>& v) {
    cout << msg;
    for (int value : v) {
        cout << value << " ";
    }
    cout << endl;
}

// x が 3の倍数か調べる関数を実装しよう
// 返り値は bool
bool mul3(int x) {
    return (x % 3 == 0);
}

int main() {
    vector<int> v{1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    show("v = ", v);

    int m = count_if(v.begin(), v.end(), mul3);
    cout << "v 中の3の倍数の個数は " << m << endl;

    return 0;
}`;export{e as default};