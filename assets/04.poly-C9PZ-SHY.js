var e=`#include <iostream>
using namespace std;
class ArithmeticOp {
  public:
    int x, y;
    ArithmeticOp() {
        x = 6;
        y = 7;
    };
    virtual ~ArithmeticOp() = default;
    virtual int calc() const = 0;
};

class Plus : public ArithmeticOp {
  public:
    int calc() const override {
        return x + y;
    }
};

class Times : public ArithmeticOp {
  public:
    int calc() const override {
        return x * y;
    }
};

int main() {
    ArithmeticOp *aop = nullptr;
    Plus p_obj;
    Times t_obj;
    char mode;

    cout << "6 と 7 の計算．";
    cout << "足し算は P, 掛け算は T：";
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

    return 0;
}
`;export{e as default};