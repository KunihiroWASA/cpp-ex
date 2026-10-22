var e=`#include <iostream>
#include <vector>
using namespace std;

// vector を出力する関数
void show(vector<int> &v) {
    vector<int>::iterator itr;
    itr = v.begin();
    while (itr != v.end()) {
        cout << *itr << " ";
        itr++;
    }
    cout << endl;
}

int main() {
    vector<int> v;
    for (int i = 0; i < 5; i++) {
        v.push_back(i);
    }
    show(v);

    vector<int>::iterator itr;
    itr = v.begin();
    itr += 2;
    v.insert(itr, -1);
    show(v);

    itr = v.begin();
    itr += 2;
    v.erase(itr);
    show(v);

    return 0;
}`;export{e as default};