var e=`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// 0 は空席，1 は予約済み．
// 空席のときに true を返す述語 bool is_available(int seat) を定義しよう．

void reserve_one(vector<int>& seats) {
    // find_if と is_available を使って最初の空席を探そう．
    // その1席だけを予約済みにし，空席がなければ「満席」と表示しよう．
}

void show(const vector<int>& seats) {
    for (int seat : seats) {
        cout << seat << " ";
    }
    cout << endl;
}

int main() {
    vector<int> seats{1, 0, 0, 1};
    for (int i = 0; i < 3; ++i) {
        reserve_one(seats);
        show(seats);
    }
    return 0;
}
`;export{e as default};