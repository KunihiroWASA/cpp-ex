var e=`#include <iostream>
using namespace std;

bool rhs() {
    cout << "右辺を評価" << endl;
    return true;
}

int main() {
    // 各式で「右辺を評価」が表示されるか、式の結果は何かを予想してから実行しよう。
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