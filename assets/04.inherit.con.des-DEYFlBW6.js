var e=`#include <iostream>
using namespace std;

class Vehicle {
  public:
    Vehicle() {
        cout << "Constructor! (V)\\n";
    }
    ~Vehicle() {
        cout << "Destructor! (V)\\n";
    }
};
class Car : public Vehicle {
  public:
    Car() {
        cout << "Constructor! (C)\\n";
    }
    ~Car() {
        cout << "Destructor! (C)\\n";
    }
};
int main() {
    Car c;
    return 0;
}`;export{e as default};