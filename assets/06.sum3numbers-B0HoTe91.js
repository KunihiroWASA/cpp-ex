var e=`
#include <iostream>

using namespace std;

class sum3numbers {
    int a;

  public:
    sum3numbers(int x, int y, int z);

    int get_a() {
        return a;
    }
};

// これより上は編集しない．
// 以下にコンストラクタ関数を追加すること．
sum3numbers::sum3numbers(int x, int y, int z) {
    a = x + y + z;
}

// これより下は編集しない．
int main() {
    sum3numbers s3n(1, 2, 3);
    cout << s3n.get_a() << endl;
}
`;export{e as default};