var e=`#include <iostream>
using namespace std;

void f(int* n) {
    *n = 100;
}

// main 関数は編集しないこと
int main() {
    int p = 10;
    f(&p);
    cout << p << endl;
    return 0;
}`;export{e as default};