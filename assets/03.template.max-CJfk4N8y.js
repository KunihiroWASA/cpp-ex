var e=`
#include <iostream>
using namespace std;

template <class X>
X mymax(X x, X y) {
    if (x > y) {
        return x;
    }
    return y;
}

int main() {
    cout << mymax(10.0, 1.1) << endl;
    return 0;
}`;export{e as default};