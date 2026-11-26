var e=`#include <iostream>
using namespace std;

class B {
  public:
    int b = 0;
};

class C1 : virtual public B {};
class C2 : virtual public B {};

class D : public C1, public C2 {
  public:
    void show() {
        cout << "C1::b = " << C1::b << ", C2::b = " << C2::b << endl;
    }
};

int main() {
    D obj;
    obj.C1::b = 1;
    obj.show();
    obj.C2::b = 7;
    obj.show();

    return 0;
}
`;export{e as default};