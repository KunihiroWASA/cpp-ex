var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(42);
    v.push_back(57);
    v.push_back(-1);
    int x = v.at(1);
    // int x = v[1] でもアクセス可能
    cout << x << " = 57 " << endl;
    // 参照を返すので，中身を書き換えられる
    v.at(2) = 30;
    cout << v.at(2) << endl;
    return 0;
}`;export{e as default};