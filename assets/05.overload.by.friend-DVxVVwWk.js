var e=`#include <iostream>
using namespace std;

class coord2D {
    int x, y;

  public:
    coord2D(int i = 0, int j = 0) : x(i), y(j) {};
    void show() {
        cout << "(" << x << ", " << y << ")" << endl;
    };
    friend coord2D operator+(const coord2D&, const coord2D&);
    friend coord2D operator*(int, const coord2D&);
    friend bool operator==(const coord2D &lhs, const coord2D &rhs);
};

coord2D operator+(const coord2D& lhs, const coord2D& rhs) {
    coord2D c;
    c.x = lhs.x + rhs.x;
    c.y = lhs.y + rhs.y;
    return c;
}

coord2D operator*(int lhs, const coord2D& rhs) {
    coord2D c;
    c.x = lhs * rhs.x;
    c.y = lhs * rhs.y;
    return c;
}
bool operator==(const coord2D &lhs, const coord2D &rhs) {
    return (lhs.x == rhs.x) and (lhs.y == rhs.y);
}

int main()
{
    coord2D c1(1, 2), c2(8, 16);
    if(7 * c1 + c1 ==  c2) {
        cout <<  "OK! " << endl;
    };
    return 0;
}
`;export{e as default};