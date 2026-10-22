var e=`#include <cstdlib>
#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int n) {
        a = n;
    }
    ~myclass() {
        cout << "デストラクタ！" << endl;
    }
    int get_a() {
        return a;
    }
};

int main() {
    // テキストの内容を転記しよう．
    return 0;
}`;export{e as default};