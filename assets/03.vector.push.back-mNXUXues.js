var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;    // 空の vector
    v.push_back(42);  // {42}
    v.push_back(57);  // {42, 57}
    v.push_back(-1);  // {42, 57, -1}
    for (int value : v) {
        cout << value << endl;
    }
    return 0;
}
`;export{e as default};