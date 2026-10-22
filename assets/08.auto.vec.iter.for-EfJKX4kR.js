var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> p = {3, 1, 4, 1, 5};
    for (const auto& e : p) {
        cout << e << " ";
    }
    return 0;
}
`;export{e as default};