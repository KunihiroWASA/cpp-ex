var e=`#include <iostream>
using namespace std;

class Vehicle {
  public:
    Vehicle() {
        cout << "Constructor! (V)\\n";
    }
    Vehicle(int n) {
        cout << n << "!\\n";
    }
};
class Car : public Vehicle {
  public:
  // Vechile の仮引数付きコンストラクタを呼び出せる Car のコンストラクタを書こう．
};

int main() {
    Car c(10);
    return 0;
}`;export{e as default};