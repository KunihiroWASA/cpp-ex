var e=`#include <iostream>
using namespace std;

class myclass {
    int a, b;

  public:
    myclass(int n, int m) {
        a = n;
        b = m;
    }
    void show() const {
        cout << a << ", " << b << "\\n";
    }
};

int main() {

    // 2引数のコンストラクタを持つオブジェクトを配列で宣言してみよう．
    for (int i = 0; i < 4; i++) {
        obj[i].show();
    }
}
`;export{e as default};