var e=`#include <iostream>
using namespace std;

class coord2D {
    int x, y;

  public:
    coord2D(int i = 0, int j = 0) : x(i), y(j) {};

    // show 関数を実装しよう．
    // + のオーバーロードもしよう．
};

int main() {
    coord2D c1(1, 2), c2(4, 5), c3;
    c3 = c1 + c2;
    c3.show();
    return 0;
}`;export{e as default};