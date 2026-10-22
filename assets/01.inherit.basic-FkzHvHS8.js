var e=`#include <iostream>
using namespace std;
// 基本クラス
class Number {
  public:
    int val;
    void show_zero();
};
// こちらはアラビア数字で出力
void Number::show_zero() {
    cout << 0 << endl;
}

// Number を継承した NumberString を定義しよう．

int main(int argc, char const* argv[]) {
    // 11.6 ページのプログラムを転記しよう．

    return 0;
}
`;export{e as default};