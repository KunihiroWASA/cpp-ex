var e=`#include <cstdlib>
#include <iostream>
#include <list>
using namespace std;

// 以下の関数を作成しなさい．
// 関数名は，list_unique とする．
// 引数は，list<int> を参照渡しで受け取る．その変数名を lst とする．
// この関数は，lst 中の重複を除去するような関数である．
void list_unique(list<int>& lst) {
    lst.sort();
    lst.unique();
}

int main() {
    list<int> lst1 = {1, 3, 3, 2, 3, 3, 0, 0};
    list_unique(lst1);
    for (auto itr = lst1.begin(); itr != lst1.end(); itr++) {
        cout << *itr << " ";
    }
    cout << endl;

    return 0;
}`;export{e as default};