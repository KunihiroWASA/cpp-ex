var e=`#include <iostream>
#include <vector>
using namespace std;

template <typename T>
ostream& operator<<(ostream& s, const vector<T>& v) {
    s << '[';
    char comma[3] = {'\\0', ' ', '\\0'};
    for (const auto& e : v) {
        s << comma << e;
        comma[0] = ',';
    }
    return s << ']';
}

int main() {
    // 長さ 0 の vector を作り， 後ろに追加
    // 引数なしで初期化しよう
    v1.push_back(3);
    v1.push_back(14);
    v1.push_back(15);
    v1.push_back(926);
    cout << "v1: " << v1 << endl;

    // v1 を利用して初期化
    // v2 と v1 は等しい

    // v1 を引数として初期化しよう．
    cout << "v2: " << v2 << endl;

    // v3 は '3' が 5 個
    // また異なる方法で v3 を初期化しよう
    cout << "v3: " << v3 << endl;
    return 0;
}
`;export{e as default};