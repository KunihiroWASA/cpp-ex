var e=`#include <iostream>
using namespace std;

class myclass {
    int a, b;

  public:
    myclass(int n, int m) {
        a = n;
        b = m;
    }
    void show() const {
        cout << a << ", " << b << "\\n";
    }
};

int main() {

    myclass obj[4] = {{1, 2}, {3, 4}, {5, 6}, {7, 8}};
    for (int i = 0; i < 4; i++) {
        obj[i].show();
    }
}
`;export{e as default};