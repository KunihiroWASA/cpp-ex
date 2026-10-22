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
    myclass obj[4] = {-1, -2, -3, -4};
    // obj は配列の先頭アドレスを返す．
    myclass* p = obj;
    for (int i = 0; i < 4; i++) {
        // p のメンバ関数 get_a() の返り値を出力しよう．
        p++;
    }

    return 0;
}`;export{e as default};