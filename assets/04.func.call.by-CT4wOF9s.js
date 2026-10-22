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


void reset(samp *s) {
    s->set(0, 0);
}

void reset(samp s) {
    s.set(0, 0);
}


int main() {
    samp x;
    x.set(1, 2);
    reset(x);  // x の値は変わらない．
    cout << x.get_sum() << endl;

    reset(&x);  // しかし，アドレス渡しすると変わってしまう．
    cout << x.get_sum() << endl;
    return 0;
}`;export{e as default};