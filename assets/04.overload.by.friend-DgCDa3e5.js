var e=`#include <iostream>
using namespace std;

class coord2D {
    int x, y;

  public:
    coord2D(int i = 0, int j = 0) : x(i), y(j) {};
    void show() {
        cout << "(" << x << ", " << y << ")" << endl;
    };
    // フレンド関数を宣言しよう
};

coord2D operator+(const coord2D& lhs, const coord2D& rhs) {
    coord2D c;
    c.x = lhs.x + rhs.x;
    c.y = lhs.y + rhs.y;
    return c;
}

// operator* と operator== を定義しよう．
// operator+ を参考にしよう．

int main()
{
    coord2D c1(1, 2), c2(8, 16);
    if(7 * c1 + c1 ==  c2) {
        cout <<  "OK! " << endl;
    };
    return 0;
}
`;export{e as default};