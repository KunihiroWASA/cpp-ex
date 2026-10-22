var e=`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(42);
    v.push_back(57);
    v.push_back(-1);
    int x = v.at(1);
    cout << x << endl;
    v.at(2) = 30;
    cout << v.at(2) << endl;
    cout << v.size() << endl;
    return 0;
}`;export{e as default};