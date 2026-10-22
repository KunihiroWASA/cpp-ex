var e=`#include <iostream>
using namespace std;

class B {
    int i;

  public:
    void set_i(int n);
    int get_i();
};

void B::set_i(int n) {
    i = n;
}
int B::get_i() {
    return i;
}
// これより上は編集しない．

class D : public B {
    int j;

  public:
    void set_j(int n);
    int mul();
};

void D::set_j(int n) {
    j = n;
}
int D::mul() {
    return get_i() * j;
    // i * j とはできない．
}

// これより下は編集しない．
int main() {
    D obj;
    obj.set_i(6);
    obj.set_j(7);

    cout << obj.mul();
    return 0;
}`;export{e as default};