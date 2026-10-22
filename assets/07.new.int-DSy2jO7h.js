var e=`#include <cstdlib>
#include <iostream>
using namespace std;

int main() {
    int *p;
    // メモリの確保
    p = new int;

    *p = 42;
    cout << *p << endl;

    // メモリの解放
    delete p;
    return 0;
}`;export{e as default};