var e=`#include <iostream>
using namespace std;

class myclass {
    // mutable にしてみよう．
    int n;

  public:
    myclass() {
        n = 41;
    }
    // 今度はエラーにならない
    void inc() const {
        n++;
    }
    void show() const {
        cout << n << endl;
    }
};

int main() {
    myclass obj;
    obj.inc();
    obj.show();
    return 0;
}`;export{e as default};