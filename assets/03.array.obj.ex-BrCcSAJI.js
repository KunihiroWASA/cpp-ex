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
    GetSquared snums[5] = {1, 2, 0, 12, 3};
    // 以下は編集しないこと．

    for (size_t i = 0; i < 5; i++) {
        cout << snums[i].get_value() << endl;
    }
    return 0;
}
`;export{e as default};