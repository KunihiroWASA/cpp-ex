var e=`#include <iostream>
using namespace std;
class base {
    int a;

  public:
    void set_a(int n) {
        a = n;
    }
    int get_a() {
        return a;
    }
};

class derived : public base {
    int b;

  public:
    void set_b(int m) {
        b = m;
    }
    int get_b() {
        return b;
    }
};


int main() {

// 以下に動作を確認できる関数を追加しなさい．

    return 0;
}
`;export{e as default};