var e=`#include <iostream>
using namespace std;

void zeroTest(int x) {
    try {
        if (x == 0) throw 1;
    } catch (int i) {
        cout << "ゼロはだめ！ \\n";
        throw;  // 処理中の例外をそのまま再送出
    }
}

int main() {
    int n = 0;
    try {
        zeroTest(n);
    } catch (int i) {
        cout << "エラー：" << i << "\\n";
    }

    return 0;
}
`;export{e as default};