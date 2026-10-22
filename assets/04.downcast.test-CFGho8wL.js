var e=`#include <iostream>
using namespace std;

class Base {
    char b = 'B';
  public:
    virtual ~Base() = default;
    virtual void func() {
        cout << b << endl;
    }
};
class Derived : public Base {
    char d = 'D';
  public:
    void func() override {
        cout << d << endl;
    }
};
void cast_test(Base *p, int i) {
    if (p == nullptr) {
        cout << i << ": 型変換失敗" << endl;
    } else {
        cout << i << ": "; p->func(); 
    }
}

int main() {
    Base *bp, bobj;
    Derived *dp, dobj;

    cast_test(dynamic_cast<Base    *>(&dobj), 1);
    cast_test(dynamic_cast<Derived *>(&dobj), 2);
    cast_test(dynamic_cast<Base    *>(&bobj), 3);
    cast_test(dynamic_cast<Derived *>(&bobj), 4);
    bp = &dobj;
    cast_test(dynamic_cast<Derived *>(bp), 5); 
    bp = &bobj;
    cast_test(dynamic_cast<Derived *>(bp), 6); 
    dp = &dobj;
    cast_test(dynamic_cast<Base    *>(dp), 7); 
    return 0;
}
`;export{e as default};