var e=`#include <iostream>
using namespace std;

// ここに report 関数の定義を書きなさい。
// int 型のエラー番号を1つ受け取り、戻り値は void とし、noexcept を付けること。
// 「エラー番号: 」に続けて受け取った値を表示し、改行すること。
// 定義を書いたら、n が -1 の場合と 1 の場合の出力を予想し、実行して確かめよう。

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