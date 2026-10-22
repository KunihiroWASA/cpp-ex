var e=`#include <iostream>
using namespace std;

class coord3D {
    int x, y, z;

  public:
    coord3D(int i = 0, int j = 0, int k = 0) : x(i), y(j), z(k) {};
    // +, - のオーバーロードと show 関数を実装しよう
};

int main() {
    coord3D c1(1, 2, 3), c2(4, 5, 6), c3;
    c3.show();
    return 0;
}`;export{e as default};