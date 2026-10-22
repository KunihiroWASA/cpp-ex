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

// B を継承した D を準備しよう．

int main() {
    D obj;
    obj.set_i(6);
    obj.set_j(7);

    cout << obj.mul();
    return 0;
}`;export{e as default};