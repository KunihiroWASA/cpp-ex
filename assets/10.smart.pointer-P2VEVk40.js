var e=`#include <iostream>
#include <memory>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int n) {
        a = n;
    }
    ~myclass() {
        cout << "デストラクタ！" << endl;
    }
    int get_a() {
        return a;
    }
};

int main() {
    // 下記をスマートポインタを利用したプログラムに書き換えなさい．
    myclass* p = new myclass(42);
    cout << p->get_a() << endl;
    delete p;

    return 0;
}
`;export{e as default};