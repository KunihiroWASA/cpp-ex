var e=`#include <iostream>
using namespace std;

class myclass {
    int a, b;

  public:
    myclass(int i, int j);
    int add() {
        return a + b;
    }
};

myclass::myclass(int i, int j) {
    a = i;
    b = j;
}


// 以下は編集しないこと

int main() {
    myclass c(2, 3);
    cout << c.add() << endl;

    return 0;
}`;export{e as default};