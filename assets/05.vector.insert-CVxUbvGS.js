var e=`#include <iostream>
#include <vector>
using namespace std;

// vector を出力する関数
void show(vector<int> &v) {
    // イテレータを利用して出力する関数を記述しよう．
}

int main() {
    vector<int> v;
    for (int i = 0; i < 5; i++) {
        v.push_back(i);
    }
    show(v);

    vector<int>::iterator itr;
    // まずは insert で挿入
    show(v);

    // 次は erase で削除
    show(v);

    return 0;
}`;export{e as default};