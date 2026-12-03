var e=`#include <iostream>
using namespace std;

void report(int code) noexcept {
    cout << "エラー番号: " << code << endl;
}

void mayFail(int i) {
    if (i < 0) throw i;
}

int main() {
    int n = -1;  // 1 に変えて結果を比べる
    try {
        mayFail(n);
        cout << "値は0以上です" << endl;
    } catch (int x) {
        report(x);
    }
    cout << "チェック終了" << endl;
}
`;export{e as default};