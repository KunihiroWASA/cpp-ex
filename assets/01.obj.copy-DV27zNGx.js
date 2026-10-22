var e=`#include <iostream>
using namespace std;

class myclass {
    int a, b;

  public:
    void set(int i, int j) {
        a = i;
        b = j;
    }
    void show() {
        cout << a << " " << b << endl;
    }
};

int main() {
    myclass obj1, obj2;
    obj1.set(10, 2);
    obj2 = obj1;

    obj1.show();
    obj2.show();

    obj1.set(4, 1);
    obj1.show();
    obj2.show();
    return 0;
}`;export{e as default};