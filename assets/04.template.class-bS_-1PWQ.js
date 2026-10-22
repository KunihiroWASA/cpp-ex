var e=`#include <iostream>
using namespace std;

// 汎用クラスの実装をしてみよう．

template <class X>
void myclass<X>::show() {
    cout << a << endl;
}

int main() {
    myclass<int> c1(10);
    c1.show();

    myclass<char> c2('A');
    c2.show();
    return 0;
}`;export{e as default};