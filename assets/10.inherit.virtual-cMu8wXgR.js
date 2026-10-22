var e=`#include <iostream>
using namespace std;

class B {
  public:
    int b;
};

// Virtual を利用して C1, C2 を宣言しよう．

class D : public C1, public C2 {
  public:
    void show() {
        cout << "b   = " << b << endl;
        cout << "c1  = " << c1 << endl;
        cout << "c2  = " << c2 << endl;
    }
};

int main() {
    D obj;
    obj.b = 1;
    obj.c1 = 2;
    obj.c2 = 3;
    obj.show();

    return 0;
}`;export{e as default};