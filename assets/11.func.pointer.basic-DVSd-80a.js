var e=`#include <iostream>
using namespace std;

int test() {
    return 42;
};

int main() {
    int (*func)();
    func = test;
    cout << func() << endl;
    return 0;
}`;export{e as default};