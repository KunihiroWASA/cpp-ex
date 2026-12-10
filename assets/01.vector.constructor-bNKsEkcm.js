var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v{1, 2, 3, 4};
    for (int value : v) {
        cout << value << endl;
    }
    return 0;
}
`;export{e as default};