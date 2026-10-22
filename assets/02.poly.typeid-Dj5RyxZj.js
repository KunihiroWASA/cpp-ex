var e=`#include <iostream>
#include <typeinfo>

using namespace std;

class ArithmeticOp {
  public:
    int x, y;
    ArithmeticOp();
    virtual ~ArithmeticOp() = default;
    virtual int calc() const = 0;
};

class Plus : public ArithmeticOp {
  public:
    int calc() const override;
};

class Times : public ArithmeticOp {
  public:
    int calc() const override;
};

int main() {
    ArithmeticOp *aop = nullptr;
    Plus p_obj;
    Times t_obj;
    char mode;

    // 実行するときは，「プログラムへの入力」に P か T を記入しておくこと．
    cout << "6 と 7 の計算．";
    cout << "足し算は P，";
    cout << "掛け算は T：";
    cin >> mode;

    if (mode == 'P') {
        aop = &p_obj;
    } else if (mode == 'T') {
        aop = &t_obj;
    } else {
        cerr << "P または T を入力してください" << endl;
        return 1;
    }

    cout << aop->calc() << endl;
    cout << typeid(*aop).name() << endl;

    return 0;
}
ArithmeticOp::ArithmeticOp() {
    x = 6;
    y = 7;
}

int Plus::calc() const {
    return x + y;
}

int Times::calc() const {
    return x * y;
}
`;export{e as default};