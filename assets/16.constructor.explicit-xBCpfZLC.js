var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    explicit myclass(int n) {
        a = n;
    }
    int get_a() {
        return a;
    }
};

int main() {
    myclass obj = 42;  // コピー初期化はコンパイルエラー
    // 直接初期化なら myclass obj(42); と書ける．

    cout << obj.get_a() << endl;
    return 0;
}
`;export{e as default};