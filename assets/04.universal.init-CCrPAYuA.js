var e=`#include <iostream>
using namespace std;
class myclass {
  public:
    myclass(int n, int m) {
        cout << n << ", " << m << endl;
    }
    // return 文 でも使える．
    myclass get4() {
        return {4, -4};
    }
};

int main() {
    // 従来のコンストラクタ呼び出し
    myclass obj1(1, -1);

    // 一様初期化によるコンストラクタ呼び出し
    myclass obj2{2, -2};
    myclass obj3 = {3, -3};

    myclass obj4 = obj3.get4();
    return 0;
}`;export{e as default};