var e=`#include <cstdlib>
#include <iostream>
using namespace std;

class coord2D {
    int x, y;

  public:
    coord2D(int i = 0, int j = 0) {
        x = i;
        y = j;
    }
    int &operator[](int index);
};


// []演算子をオーバーロードしよう．

int main() {
    coord2D c1(1, 2);
    cout << c1[0] << ", " << c1[1] << endl;
    c1[0] = 4;  // 返り値が参照なので代入可能．

    cout << c1[0] << endl;
    return 0;
}
`;export{e as default};