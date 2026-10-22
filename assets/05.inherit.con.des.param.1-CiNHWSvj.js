var e=`#include <iostream>
using namespace std;

class Vehicle {
  public:
    Vehicle() {
        cout << "Constructor! (V)\\n";
    }
    // こちらは実行されない
    Vehicle(int n) {
        cout << n << "\\n";
    }
};
class Car : public Vehicle {
  public:
    Car(int m) {
        cout << "Constructor! (C)\\n";
    }
};

int main() {
    Car c(10);
    return 0;
}`;export{e as default};