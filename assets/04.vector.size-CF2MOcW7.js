var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v{42, 57, -1};
    // size() で初期化直後の要素数を出力しよう．

    v.push_back(30);
    // 同じ vector の要素数をもう一度出力しよう．
    return 0;
}
`;export{e as default};