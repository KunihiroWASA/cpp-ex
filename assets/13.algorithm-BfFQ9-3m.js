var e=`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void main() {
    vector<int> vec{1, 2, 3, 4, 5, 6};
    vec.erase(remove_if(vec.begin(), vec.end(),
                        [](unsigned char x) { return (x % 2 == 1); }),
              vec.end());
    for (size_t i = 0; i < vec.size(); i++) {
        cout << vec.at(i) << " ";
    }
    cout << endl;
}
`;export{e as default};