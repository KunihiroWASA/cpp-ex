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
    vector<int> v1;
    v1.push_back(3);
    v1.push_back(14);
    v1.push_back(15);
    v1.push_back(926);
    cout << "v1: " << v1 << endl;

    // v1 を利用して初期化
    // v2 と v1 は等しい

    vector<int> v2(v1);
    cout << "v2: " << v2 << endl;

    // v3 は '3' が 5 個
    vector<int> v3(5, 3);
    cout << "v3: " << v3 << endl;
    return 0;
}
`;export{e as default};