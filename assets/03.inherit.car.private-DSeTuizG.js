var e=`#include <iostream>
using namespace std;

// 乗り物クラス．
class Vehicle {
protected: 
    int speed;

  public:
    void set_speed(int s) {
        speed = s;
    }
    void show_speed() {
        cout << "Speed:" << speed << endl;
    }
};

// Vehicle を継承する．
class Car : protected Vehicle {
    int fuel;

  public:
    void set_fuel(int f) {
        fuel = f;
    }
    void show_info() {
        show_speed();
        cout << "Fuel: " << fuel << endl;
        // 下記はエラー
        cout << speed << endl;
    }
};

int main() {
    Car c;
    // 下記は現在非公開なのでエラー！
    // 理由を考えてみよう．
    // c.set_speed(100);
    
    // 以下は呼び出せる．
    c.set_fuel(30);
    c.show_info();
    return 0;
}
`;export{e as default};