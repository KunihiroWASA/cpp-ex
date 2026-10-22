var e=`#include <iostream>
using namespace std;

inline int even(int x) {
    return !(x % 2);
}

int main() {
    if (even(10)) cout << "10 is even. \\n";
    // コンパイラが
    // if (!(10 % 2)) cout << ...
    // と展開する場合もある．
    if (even(11)) cout << "11 is even. \\n";
    return 0;
}
`;export{e as default};