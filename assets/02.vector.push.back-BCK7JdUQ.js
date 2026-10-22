var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;    // 初期化
    v.push_back(42);  // 42 を末尾に追加．
    cout << v.back() << endl;
    return 0;
}`;export{e as default};