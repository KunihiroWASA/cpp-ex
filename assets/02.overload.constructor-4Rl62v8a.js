var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    myclass() {
        a = 0;
    }
    myclass(int n) {
        a = n;
    }
    int get_a() {
        return a;
    }
};

int main() {
    myclass obj1(42);
    myclass obj2;

    cout << "obj1.a = " << obj1.get_a() << "\\n";
    cout << "obj2.a = " << obj2.get_a() << "\\n";

    myclass obj3[5];
    myclass obj4[5] = {1, 2, 3, 4, 5};

    myclass *p, *q;
    p = new myclass[5];
    q = new myclass[5]{1, 2, 3, 4, 5};
    delete[] p;
    delete[] q;
    return 0;
}`;export{e as default};