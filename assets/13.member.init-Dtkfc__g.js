var e=`#include <iostream>
using namespace std;

class myclass {
  private:
    const char c;
    const int x;
    const double pi;

  public:
    // コンストラクタ関数で c, x, pi を初期化しなさい．
    // コンストラクタ関数以外は書き換えないこと．
    myclass(double _pp, int _xx, char _cc) : pi(_pp), x(_xx), c(_cc) {}
    void output();
};

void myclass::output() {
    cout << pi << ", " << x << ", " << c << endl;
}

int main() {
    myclass C(3.14, 42, 'A');
    C.output();
}`;export{e as default};