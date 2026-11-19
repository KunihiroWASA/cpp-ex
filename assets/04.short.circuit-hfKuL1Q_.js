var e=`#include <iostream>
using namespace std;

bool rhs() {
    cout << "右辺を評価" << endl;
    return true;
}

int main() {
    // false && rhs() では右辺を評価せず、結果は false。
    // true  && rhs() では右辺を評価し、結果は true。
    // true  || rhs() では右辺を評価せず、結果は true。
    // false || rhs() では右辺を評価し、結果は true。
    cout << boolalpha;

    cout << "false && rhs()" << endl;
    bool result = false && rhs();
    cout << "結果 = " << result << endl;

    cout << "true && rhs()" << endl;
    result = true && rhs();
    cout << "結果 = " << result << endl;

    cout << "true || rhs()" << endl;
    result = true || rhs();
    cout << "結果 = " << result << endl;

    cout << "false || rhs()" << endl;
    result = false || rhs();
    cout << "結果 = " << result << endl;
    return 0;
}
`;export{e as default};