var e=`#include <iostream>
using namespace std;

class Base {
  public:
    virtual ~Base() = default;
    virtual void func() {
        cout << "B" << endl;
    }
};
class Derived : public Base {
  public:
    void func() override {
        cout << "S" << endl;
    }
};

int main() {
    Derived obj;
    Base* bp = &obj;
    Derived* dp = dynamic_cast<Derived*>(bp);
    if (dp != nullptr) {
        dp->func();
    }
    return 0;
}
`;export{e as default};