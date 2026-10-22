var e=`#include <iostream>
using namespace std;

template <class X>
class myclass {
    X a;

  public:
    // 宣言内で関数を定義するときは，
    // template キーワードは不要．
    myclass(X i) { a = i; }
    void show();
};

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