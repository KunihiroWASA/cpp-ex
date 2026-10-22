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

class NumberString : public Number {
  public:
    // val もメンバ変数として持つ
    void show_zero();
};
// こちらはアルファベットで出力
void NumberString::show_zero() {
    cout << "Zero" << endl;
}

int main(int argc, char const* argv[]) {
    Number* n_ptr;
    NumberString nums;

    n_ptr = &nums;
    n_ptr->show_zero();

    return 0;
}
`;export{e as default};