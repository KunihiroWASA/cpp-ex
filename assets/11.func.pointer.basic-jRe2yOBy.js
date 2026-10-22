var e=`#include <iostream>
using namespace std;

int test() {
    return 42;
};

int main() {

    // 次の行を実行できるように関数ポインタを準備しよう．
    cout << func() << endl;
    return 0;
}`;export{e as default};