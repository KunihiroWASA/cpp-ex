var e=`#include <iostream>
using namespace std;
// 基本クラス
class Number {
  public:
    int val;
    virtual ~Number() = default;
    virtual void show_zero();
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
    Number* n_ptr;
    Number num;
    NumberString numStr;

    n_ptr = &num;
    n_ptr->show_zero();  // 0

    n_ptr = &numStr;
    n_ptr->show_zero();  // Zero


    return 0;
}
`;export{e as default};