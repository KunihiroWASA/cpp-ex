var e=`#include <iostream>
#include <string>
using namespace std;

// クラス num, numbin, numhex を実装しよう．

// 下記の main 関数は編集しなくても良い．
int main() {
    num* n_ptr;
    numbin b(42);
    numhex h(42);

    n_ptr = &b;
    cout << n_ptr->getStr() << endl;
    // 上の出力は 101010

    n_ptr = &h;
    cout << n_ptr->getStr() << endl;
    // 上の出力は 2A
}
`;export{e as default};