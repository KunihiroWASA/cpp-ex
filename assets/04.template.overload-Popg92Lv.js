var e=`#include <iostream>
using namespace std;

template <class T>
void show(T x) {
    cout << "template: " << x << '\\n';
}

// int 型の値を受け取り、先頭に "int: " を付けて表示する show を定義する。

int main() {
    show(42);
    show(3.5);
    show('A');
}
`;export{e as default};