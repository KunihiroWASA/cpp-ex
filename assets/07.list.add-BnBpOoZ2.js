var e=`#include <iostream>
#include <list>  // list を使うため
using namespace std;

int main() {
    list<int> lst;  // 初期化
    // 要素を追加しよう．

    for (int value : lst) {
        cout << value << " ";
    }
    cout << endl;

    // 要素を削除しよう．
    cout << "今の要素数：";
    cout << lst.size() << endl;
    return 0;
}`;export{e as default};