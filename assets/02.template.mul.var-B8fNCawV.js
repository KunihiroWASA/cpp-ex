var e=`#include <iostream>
using namespace std;

template <class X, class Y>
void show(X x, Y y) {
    cout << x << ", " << y << endl;
}

int main() {
    show(1, "Hello");
    show('c', 42);
    return 0;
}`;export{e as default};