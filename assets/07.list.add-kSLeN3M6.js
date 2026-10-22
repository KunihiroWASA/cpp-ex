var e=`#include <iostream>
#include <list>  // list を使うため
using namespace std;

int main() {
    list<int> lst;  // 初期化
    // 要素を追加しよう．

    list<int>::iterator itr;
    itr = lst.begin();

    while (itr != lst.end()) {
        cout << *itr << " ";
        itr++;
    }
    cout << endl;

    // 要素を削除しよう．
    cout << "今の要素数：";
    cout << lst.size() << endl;
    return 0;
}`;export{e as default};