var e=`#include <iostream>
using namespace std;
// 基本クラス
class Number {
  public:
    virtual ~Number() = default;
    virtual void show_zero();
};
// こちらはアラビア数字で出力
void Number::show_zero() {
    cout << 0 << endl;
}

// Number を継承
class NumberString : public Number {
  public:
    void show_zero() override;
};
// こちらはアルファベットで出力
void NumberString::show_zero() {
    cout << "Zero" << endl;
}

void by_pointer(Number* n) {
    n->show_zero();
}
void by_reference(Number& n) {
    n.show_zero();
}
void by_value(Number n) {
    n.show_zero();
}

int main() {
    NumberString numStr;
    by_pointer(&numStr);   // Zero
    by_reference(numStr);  // Zero
    by_value(numStr);      // 0
    return 0;
}
`;export{e as default};