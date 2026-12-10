var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;    // 空の vector
    // push_back を使って 42，57，-1 をこの順に v の末尾に追加しよう．
    for (int value : v) {
        cout << value << endl;
    }
    return 0;
}
`;export{e as default};