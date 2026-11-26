var e=`#include <iostream>
using namespace std;

class B {
  public:
    int b = 0;
};

// まず実行し，C1 側と C2 側の b の値を比べよう．
// 次に main() の2回目の代入を 2 から 7 に変えて，再実行しよう．
// 最後に，どちらの経路からも 7 が読めるよう，virtual を使って継承を変更しよう．
class C1 : public B {};
class C2 : public B {};

class D : public C1, public C2 {
  public:
    void show() {
        cout << "C1::b = " << C1::b << ", C2::b = " << C2::b << endl;
    }
};

int main() {
    D obj;
    obj.C1::b = 1;
    obj.show();
    obj.C2::b = 2;
    obj.show();

    return 0;
}
`;export{e as default};