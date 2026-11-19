var e=`#include <iostream>
using namespace std;

int test1() { return 42; }
int test2() { return 57; }

int main() {
    // 画面の「プログラムへの入力」に数値を入れてから実行しよう．
    int n;
    cin >> n;

    // n が 1 なら test1，それ以外なら
    // test2 を呼び出せるように関数ポインタを準備しよう．
    cout << func() << endl;
    return 0;
}`;export{e as default};