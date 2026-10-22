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

    derived d1;
    d1.set_a(10);
    d1.set_b(42);

    derived d2 = d1;

    cout << d1.get_a() << ", " << d1.get_b() << endl;
    cout << d2.get_a() << ", " << d2.get_b() << endl;

    return 0;
}
`;export{e as default};