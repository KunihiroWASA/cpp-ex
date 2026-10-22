var e=`#include <iostream>
using namespace std;

class B {
    int b;

  public:
    B(int n) {
        b = n;
    }
    int get_b() {
        return b;
    }
};

// B を public で継承した C を定義しよう．
    int c;

  public:
    C(int n, int m) : B(n) {
        c = m;
    }
    int get_c() {
        return c;
    }
};

// C を public で継承した D を定義しよう．
    int d;

  public:
    D(int n, int m, int l) : C(n, m) {
        d = l;
    }
    void show() {
        cout << get_b() << ", " << get_c() << ", " << d << endl;
    }
};

int main() {
    D obj(1, 2, 3);
    obj.show();
    return 0;
}`;export{e as default};