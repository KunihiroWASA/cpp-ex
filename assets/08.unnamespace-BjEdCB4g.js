var e=`#include <iostream>
using namespace std;

// 他のファイルからは
// 参照できない
namespace {
    int i = 42;
}

int main() {
    cout << i << endl;
    return 0;
}`;export{e as default};