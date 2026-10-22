var e=`#include <iostream>
using namespace std;

class myclass {
    int n;

  public:
    myclass() {
        n = 41;
    }
    void show() const {
        int m = n;
        // m はメンバ変数ではないので書き換え OK
        m++;
        // func() は呼べない
        cout << m << endl;
    }
    void inc() const {
        n++;  // ここはコンパイルエラー！
    }
    void func() {
        cout << 123 << endl;
    }
};

int main() {
    myclass obj;
    obj.inc();
    obj.show();
    return 0;
}`;export{e as default};