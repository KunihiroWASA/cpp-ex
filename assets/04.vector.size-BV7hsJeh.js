var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v{42, 57, -1};
    cout << v.size() << endl;

    v.push_back(30);
    cout << v.size() << endl;
    return 0;
}
`;export{e as default};