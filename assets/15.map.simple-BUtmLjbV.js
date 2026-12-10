var e=`#include <iostream>
#include <map>
using namespace std;

int main() {
    map<char, int> m;
    m.insert(make_pair('L', 9));
    m.insert(make_pair('A', 10));
    m.insert(make_pair('B', 5));
    m.insert(make_pair('M', 8));

    map<char, int>::iterator itr;
    cout << "探すキーは：";
    char x;
    cin >> x;
    itr = m.find(x);
    if (itr != m.end()) {
        cout << itr->second << endl;
    } else {
        cout << "ないよ！" << endl;
    }
    return 0;
}`;export{e as default};