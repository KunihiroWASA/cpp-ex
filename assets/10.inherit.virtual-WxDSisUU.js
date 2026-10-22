var e=`#include <iostream>
using namespace std;

class B {
  public:
    int b;
};

class C1 : virtual public B {
  public:
    int c1;
};

class C2 : virtual public B {
  public:
    int c2;
};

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