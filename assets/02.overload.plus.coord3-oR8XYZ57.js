var e=`#include <iostream>
using namespace std;

class coord3D {
    int x, y, z;

  public:
    coord3D(int i = 0, int j = 0, int k = 0) : x(i), y(j), z(k) {};
    void show() {
        cout << "(" << x << ", " << y << ", " << z << ")" << endl;
    };
    coord3D operator+(coord3D obj) {
        coord3D c;
        c.x = this->x + obj.x;
        c.y = this->y + obj.y;
        c.z = this->z + obj.z;
        return c;
    }
    coord3D operator-(coord3D obj) {
        coord3D c;
        c.x = this->x - obj.x;
        c.y = this->y - obj.y;
        c.z = this->z - obj.z;
        return c;
    }
};

int main() {
    coord3D c1(1, 2, 3), c2(4, 5, 6), c3;
    c3 = c1 + c2;
    c3.show();
    return 0;
}`;export{e as default};