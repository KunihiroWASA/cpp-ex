var e=`#include <iostream>
using namespace std;

int test1() { return 42; }
int test2() { return 57; }

int main() {
    // 画面の「プログラムへの入力」に数値を入れてから実行しよう．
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