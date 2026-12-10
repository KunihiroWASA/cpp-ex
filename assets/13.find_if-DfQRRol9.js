var e=`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// 0 は空席，1 は予約済み．
bool is_available(int seat) {
    return seat == 0;
}

void reserve_one(vector<int>& seats) {
    vector<int>::iterator itr = find_if(seats.begin(), seats.end(), is_available);
    if (itr == seats.end()) {
        cout << "満席" << endl;
    } else {
        *itr = 1;
    }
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