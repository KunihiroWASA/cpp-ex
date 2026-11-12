var e=`#include <iostream>
using namespace std;

int test1() { return 42; }
int test2() { return 57; }

int main() {
    int n;
    cin >> n;

    int (*func)();
    if (n == 1) {
        func = test1;
    } else {
        func = test2;
    }
    cout << func() << endl;
    return 0;
}`;export{e as default};