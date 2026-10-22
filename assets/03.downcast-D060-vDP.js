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
    // dynamic_cast を書いてみよう．
    // ポインタ変数の処理などには気をつけて．
    return 0;
}
`;export{e as default};