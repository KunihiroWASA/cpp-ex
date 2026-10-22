var e=`#include <iostream>
using namespace std;

class B1 {
    int b1;

  public:
    B1(int n) {
        cout << "Cons (B1)\\n";
        b1 = n;
    }
    int get_b1() {
        return b1;
    }
};
class B2 {
    int b2;

  public:
    B2(int n) {
        cout << "Cons (B2)\\n";
        b2 = n;
    }
    int get_b2() {
        return b2;
    }
};

class D : public B1, public B2 {
    int d;

  public:
    D(int n, int m, int l) : B1(m), B2(n) {
        d = l;
    }
    void show() {
        cout << get_b1() << ", " << get_b2() << ", " << d << endl;
    }
};

int main() {
    D obj(1, 2, 3);
    obj.show();
    return 0;
}`;export{e as default};