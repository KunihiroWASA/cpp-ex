var e=`#include <iostream>
#include <vector>
using namespace std;

// vector を出力する関数
void show(vector<int> &v) {
    // 範囲 for 文で v の各要素を順に出力しよう．
}

int main() {
    vector<int> v{0, 1, 2, 3, 4};
    show(v);

    // insert で3番目の位置に -1 を挿入しよう．
    show(v);

    // erase で3番目の要素を削除しよう．
    show(v);

    return 0;
}
`;export{e as default};