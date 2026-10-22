var e=`#include <iostream>
using namespace std;

class samp {
    int x, y;

  public:
    void set(int _x, int _y);
    int get_sum();
};

void samp::set(int _x, int _y) {
    x = _x;
    y = _y;
}
int samp::get_sum() {
    return x + y;
}


// 2つの reset 関数を記述しよう．


int main() {
    samp x;
    x.set(1, 2);
    // 値渡しで関数を呼び出そう．
    cout << x.get_sum() << endl;

    // アドレス渡しで関数を呼び出そう．
    cout << x.get_sum() << endl;
    return 0;
}`;export{e as default};