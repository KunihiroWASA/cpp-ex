var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int n) {
        a = n;
    }
    int get_a() {
        return a;
    }
};

int main() {
    myclass obj{42};
    myclass* p;
    p = &obj;
    cout << p->get_a() << endl;
    return 0;
}`;export{e as default};