var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
  // デフォルト引数付きのコンストラクタを定義しよう．
    int get() {
        return a;
    }
};

int main() {
    myclass obj1(42);
    myclass obj2;

    cout << "obj1 = " << obj1.get() << endl;
    cout << "obj2 = " << obj2.get() << endl;

    return 0;
}`;export{e as default};