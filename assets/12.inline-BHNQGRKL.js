var e=`#include <iostream>
using namespace std;

class myclass {
    int a, b;

  public:
    myclass(int i, int j);
    int add();
};

myclass::myclass(int i, int j) {
    a = i;
    b = j;
}

int myclass::add() {
    return a + b;
}

// 以下は編集しないこと

int main() {
    myclass c(2, 3);
    cout << c.add() << endl;

    return 0;
}`;export{e as default};