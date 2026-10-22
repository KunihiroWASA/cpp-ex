var e=`#include <iostream>
using namespace std;

template <class X>
void myswap(X& x, X& y) {
    X tmp;
    tmp = x;
    x = y;
    y = tmp;
}

int main() {
    int i = 42, j = 53;
    double a = 1.1, b = -10;

    myswap(i, j);
    cout << i << ", " << j << endl;

    myswap(a, b);
    cout << a << ", " << b << endl;

    // X は同じ型である必要がある．
    // よって，下記はコンパイルエラー．
    // myswap(a, j);
    return 0;
}`;export{e as default};