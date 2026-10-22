var e=`#include <iostream>
#include <tuple>
#include <vector>
using namespace std;

int main() {
    vector<tuple<int, int>> values = {{3, 1}, {4, 1}, {5, 9}, {4, 16}};
    for (auto [a, b] : values) {
        cout << a << " " << b << endl;
    }

    return 0;
}`;export{e as default};