var e=`#include <iostream>
using namespace std;

class GetSquared {
    int x;

  public:
    GetSquared(int i) {
        x = i;
    }
    int get_value() {
        return x * x;
    }
};

int main(int argc, char const *argv[]) {
    // 変数名が snums であるような GetSquared 型を5つ持つ配列を作りなさい．
    // 追加するのは１行だけ
    // 以下は編集しないこと．

    for (size_t i = 0; i < 5; i++) {
        cout << snums[i].get_value() << endl;
    }
    return 0;
}
`;export{e as default};