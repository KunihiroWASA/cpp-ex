var e=`#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

// 以下の関数を作成しなさい．
// 関数名は，mysortとする．
// 引数は，vector<int> を参照渡しで受け取る．その変数名を vec とする．
// この関数は，vec を昇順に並べるものである．
// 例； 3 2 1 を 1 2 3 とする．

void mysort(vector<int>& vec) {
    // mysort を実装しよう．
}

int main() {
    vector<int> lst1 = {1, 3, 3, 2, 3, 3, 0, 0};
    mysort(lst1);
    for (auto itr = lst1.begin(); itr != lst1.end(); itr++) {
        cout << *itr << " ";
    }
    cout << endl;
    return 0;
}`;export{e as default};