var e=`#include <iostream>
using namespace std;
namespace NS {
    int i, k;
}

int main() {
    using NS::k;  // k のみ可視化
    k = 42;
    //  i = 100; はNG
    cout << k << endl;
}`;export{e as default};