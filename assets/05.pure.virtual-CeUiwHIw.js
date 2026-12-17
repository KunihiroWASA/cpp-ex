var e=`#include <iostream>
using namespace std;

class Vehicle {
  public:
    virtual ~Vehicle() = default;
    // show_wheels() を純粋仮想関数として宣言しよう．
};
class Car : public Vehicle {
  public:
    // 派生クラスで処理を決める
    void show_wheels() override {
        cout << 4 << endl;
    }
};

int main() {
    Car c;
    Vehicle* v_ptr = &c;
    v_ptr->show_wheels();  // 4
    return 0;
}
`;export{e as default};