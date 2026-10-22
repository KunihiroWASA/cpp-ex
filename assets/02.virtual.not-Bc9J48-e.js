var e=`#include <iostream>
using namespace std;
// 基本クラス
class Number {
  public:
    int val;
    virtual ~Number() = default;
    void show_zero();
};
// こちらはアラビア数字で出力
void Number::show_zero() {
    cout << 0 << endl;
}

class NumberString : public Number {
  public:
    // val もメンバ変数として持つ
    void show_zero() override;
};
// こちらはアルファベットで出力
void NumberString::show_zero() {
    cout << "Zero" << endl;
}
int main() {
    // 11.10 ページを書いてみよう
    // また，クラスも訂正しよう．

    return 0;
}
`;export{e as default};