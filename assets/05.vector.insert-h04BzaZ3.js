var e=`#include <iostream>
#include <vector>
using namespace std;

// vector を出力する関数
void show(vector<int> &v) {
    for (int value : v) {
        cout << value << " ";
    }
    cout << endl;
}

int main() {
    vector<int> v{0, 1, 2, 3, 4};
    show(v);

    v.insert(v.begin() + 2, -1);
    show(v);

    v.erase(v.begin() + 2);
    show(v);

    return 0;
}
`;export{e as default};