var e=`#include <cstdlib>
#include <iostream>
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
    myclass *p;
    p = new myclass(42);

    cout << p->get_a() << endl;
    delete p;

    cout << "デストラクタは実行済み" << endl;
    return 0;
}`;export{e as default};