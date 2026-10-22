var e=`#include <iostream>
using namespace std;

class coord2D {
    int x, y;

  public:
    coord2D(int i = 0, int j = 0) : x(i), y(j) {};
    void show();  // show 関数も実装しよう．
    coord2D operator+(coord2D obj) {
        coord2D c;
        c.x = this->x + obj.x;
        c.y = this->y + obj.y;
        return c;
    }

    // * 演算子をオーバーロードしよう．

    // 以下は後で説明...
    friend bool operator==(const coord2D &lhs, const coord2D &rhs);
};

bool operator==(const coord2D &lhs, const coord2D &rhs) {
    return (lhs.x == rhs.x) and (lhs.y == rhs.y);
}

int main() {
    coord2D c1(1, 2), c2, c3(3, 6);
    c2 = c1 * 3;
    if (c2 == c3) {
        cout << "c2 と c3 は一致" << endl;
    }
}`;export{e as default};