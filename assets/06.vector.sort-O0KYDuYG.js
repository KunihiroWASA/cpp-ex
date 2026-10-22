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
    size_t n = vec.size();
    for (size_t i = 0; i < n; i++) {
        for (size_t j = 0; j < n - i - 1; j++) {
            if (vec.at(j) > vec.at(j + 1)) {
                swap(vec.at(j), vec.at(j + 1));
            }
        }
    }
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