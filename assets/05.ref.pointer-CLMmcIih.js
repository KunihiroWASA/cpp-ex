var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int n) {
        a = n;
    }
    int get_a() {
        return a;
    }
};

int main() {
    /* 次のようなコードを書きなさい：
        1. myclass のオブジェクト obj を作成する．
        2. myclass のポインタ変数 p を宣言する．
        3. p に obj のアドレスを代入する．
        4. obj のメンバ変数 a の値を
           p のメンバ関数 get_a を用いて出力．
    */
    return 0;
}`;export{e as default};